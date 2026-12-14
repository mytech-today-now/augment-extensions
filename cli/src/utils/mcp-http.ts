import * as http from 'http';
import * as https from 'https';
import { isIP } from 'net';
import { StringDecoder } from 'string_decoder';
import { augxVersion } from './version';

export const MCP_HTTP_ENDPOINT_INVALID_MESSAGE =
  'MCP HTTP endpoint must be an absolute HTTPS URL, or an HTTP URL to localhost or a loopback IP, without credentials, credential query parameters, or a fragment.';
export const MCP_HTTP_PROCESS_OPTIONS_MESSAGE =
  'HTTP transport does not accept a process command, --args, --env, or --inherit-env.';

const MCP_JSONRPC_VERSION = '2.0';
const MCP_CURRENT_PROTOCOL_VERSION = '2026-07-28';
const MCP_DEFAULT_LEGACY_PROTOCOL_VERSION = '2025-11-25';
const MCP_LEGACY_PROTOCOL_VERSIONS = [
  '2025-11-25',
  '2025-06-18',
  '2025-03-26',
];
const MCP_PROTOCOL_VERSION_META_KEY = 'io.modelcontextprotocol/protocolVersion';
const MCP_CLIENT_INFO_META_KEY = 'io.modelcontextprotocol/clientInfo';
const MCP_CLIENT_CAPABILITIES_META_KEY = 'io.modelcontextprotocol/clientCapabilities';
const MCP_HTTP_ACCEPT = 'application/json, text/event-stream';
const MCP_HTTP_RESPONSE_LIMIT = 64 * 1024;
const MCP_HTTP_TIMEOUT_MS = 10_000;
const MCP_HTTP_MAX_TOOL_LIST_PAGES = 100;
const MCP_CREDENTIAL_QUERY_KEY_PATTERN = /^(?:access[-_]?token|api[-_]?key|apikey|auth|authorization|bearer|client[-_]?secret|credential|id[-_]?token|key|oauth[-_]?token|password|passwd|refresh[-_]?token|secret|sig|signature|token|x-amz-signature)$/i;
const MCP_CREDENTIAL_QUERY_WORD_PATTERN = /^(?:apikey|auth|authorization|bearer|cookie|credential|jwt|key|oauth|password|passwd|saml|secret|session|sessionid|sig|signature|token)$/i;
const MCP_MCP_PARAM_NAME_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
const MCP_BASE64_SENTINEL_PATTERN = /^=\?base64\?.*\?=$/s;

export interface MCPHttpOptions {
  timeoutMs?: number;
  outputLimitChars?: number;
  signal?: AbortSignal;
}

export interface MCPHttpTool {
  name: string;
  description: string;
  inputSchema: unknown;
}

interface MCPHttpToolDefinition {
  name: string;
  description?: string;
  inputSchema?: unknown;
}

interface MCPJSONRPCError {
  code: number;
}

interface MCPJSONRPCResponse {
  id: number | string;
  result?: unknown;
  error?: MCPJSONRPCError;
}

interface MCPHttpExchange {
  statusCode: number;
  headers: http.IncomingHttpHeaders;
  contentType: string;
  body: string;
  response?: MCPJSONRPCResponse;
}

interface MCPHttpErrorOptions {
  statusCode?: number;
  rpcErrorCode?: number;
  supportedVersions?: string[];
}

class MCPHttpError extends Error {
  public readonly statusCode?: number;
  public readonly rpcErrorCode?: number;
  public readonly supportedVersions?: string[];

  constructor(message: string, options: MCPHttpErrorOptions = {}) {
    super(message);
    this.name = 'MCPHttpError';
    this.statusCode = options.statusCode;
    this.rpcErrorCode = options.rpcErrorCode;
    this.supportedVersions = options.supportedVersions;
  }
}

interface MCPHeaderMapping {
  path: string[];
  name: string;
  type: 'string' | 'integer' | 'boolean';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasCredentialQueryParameter(key: string): boolean {
  if (MCP_CREDENTIAL_QUERY_KEY_PATTERN.test(key)) {
    return true;
  }

  const normalizedKey = key.replace(/([a-z0-9])([A-Z])/g, '$1-$2');
  return normalizedKey
    .split(/[^a-z0-9]+/i)
    .filter(Boolean)
    .some((word) => MCP_CREDENTIAL_QUERY_WORD_PATTERN.test(word));
}

function isLoopbackHostname(hostname: string): boolean {
  if (hostname.toLowerCase() === 'localhost') {
    return true;
  }

  const address = hostname.startsWith('[') && hostname.endsWith(']')
    ? hostname.slice(1, -1)
    : hostname;
  const addressType = isIP(address);

  if (addressType === 4) {
    return Number(address.split('.', 1)[0]) === 127;
  }

  return addressType === 6 && address.toLowerCase() === '::1';
}

export function parseMCPHttpEndpoint(value: unknown): URL {
  if (typeof value !== 'string' || value.length === 0 || value !== value.trim() || value.includes('#')) {
    throw new Error(MCP_HTTP_ENDPOINT_INVALID_MESSAGE);
  }

  let endpoint: URL;
  try {
    endpoint = new URL(value);
  } catch {
    throw new Error(MCP_HTTP_ENDPOINT_INVALID_MESSAGE);
  }

  if (
    (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:')
    || (endpoint.protocol === 'http:' && !isLoopbackHostname(endpoint.hostname))
    || endpoint.hostname.length === 0
    || endpoint.username.length > 0
    || endpoint.password.length > 0
    || Array.from(endpoint.searchParams.keys()).some(hasCredentialQueryParameter)
  ) {
    throw new Error(MCP_HTTP_ENDPOINT_INVALID_MESSAGE);
  }

  return endpoint;
}

export function formatMCPHttpEndpoint(value: string): string {
  const endpoint = parseMCPHttpEndpoint(value);
  endpoint.search = '';
  endpoint.hash = '';
  return `${endpoint.origin}${endpoint.pathname}`;
}

function safeNetworkError(error: unknown): MCPHttpError {
  const code = isRecord(error) && typeof error.code === 'string' && /^[A-Z0-9_]+$/.test(error.code)
    ? error.code
    : undefined;
  return new MCPHttpError(code
    ? `MCP HTTP request failed (${code}).`
    : 'MCP HTTP request failed.');
}

function getHeaderValue(headers: http.IncomingHttpHeaders, name: string): string | undefined {
  const value = headers[name.toLowerCase()];
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

function getContentType(headers: http.IncomingHttpHeaders): string {
  return (getHeaderValue(headers, 'content-type') || '').split(';', 1)[0].trim().toLowerCase();
}

function parseSupportedVersions(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) {
    return undefined;
  }
  return value.filter((version): version is string => typeof version === 'string');
}

function parseJSONRPCResponse(value: unknown, expectedId: number): MCPJSONRPCResponse {
  if (!isRecord(value) || value.jsonrpc !== MCP_JSONRPC_VERSION) {
    throw new MCPHttpError('MCP HTTP server returned a malformed JSON-RPC response.');
  }

  if (value.id !== expectedId) {
    throw new MCPHttpError('MCP HTTP server returned a mismatched JSON-RPC response ID.');
  }

  if (isRecord(value.error)) {
    if (
      typeof value.error.code !== 'number'
      || !Number.isInteger(value.error.code)
      || typeof value.error.message !== 'string'
      || Object.prototype.hasOwnProperty.call(value, 'result')
    ) {
      throw new MCPHttpError('MCP HTTP server returned a malformed JSON-RPC error.');
    }
    return { id: expectedId, error: { code: value.error.code } };
  }

  if (!Object.prototype.hasOwnProperty.call(value, 'result')) {
    throw new MCPHttpError('MCP HTTP server returned a malformed JSON-RPC response.');
  }

  return { id: expectedId, result: value.result };
}

function parseResponseBody(body: string, expectedId: number): MCPJSONRPCResponse {
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    throw new MCPHttpError('MCP HTTP server returned invalid JSON.');
  }
  return parseJSONRPCResponse(parsed, expectedId);
}

function parseErrorResponse(body: string, expectedId: number): MCPHttpError | undefined {
  if (body.length === 0) {
    return undefined;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return undefined;
  }

  if (!isRecord(parsed) || parsed.jsonrpc !== MCP_JSONRPC_VERSION || !isRecord(parsed.error)) {
    return undefined;
  }

  if (parsed.id !== expectedId) {
    throw new MCPHttpError('MCP HTTP server returned a mismatched JSON-RPC response ID.');
  }
  if (
    typeof parsed.error.code !== 'number'
    || !Number.isInteger(parsed.error.code)
    || typeof parsed.error.message !== 'string'
  ) {
    return undefined;
  }

  const data = parsed.error.data;
  const supportedVersions = isRecord(data) ? parseSupportedVersions(data.supported) : undefined;
  return new MCPHttpError(
    `MCP HTTP server returned a JSON-RPC error response with code ${parsed.error.code}.`,
    {
      rpcErrorCode: parsed.error.code,
      supportedVersions,
    }
  );
}

function jsonRPCErrorFromExchange(exchange: MCPHttpExchange, method: string, expectedId: number): MCPHttpError {
  let parsedError: MCPHttpError | undefined;
  try {
    parsedError = parseErrorResponse(exchange.body, expectedId);
  } catch (error) {
    if (error instanceof MCPHttpError) {
      throw error;
    }
    throw new MCPHttpError(`MCP HTTP request failed during ${method}.`, { statusCode: exchange.statusCode });
  }

  const rpcErrorCode = parsedError?.rpcErrorCode;
  const supportedVersions = parsedError?.supportedVersions;
  const protocolDetails = rpcErrorCode === undefined ? '' : ` with protocol error ${rpcErrorCode}`;
  return new MCPHttpError(
    `MCP HTTP server returned status ${exchange.statusCode}${protocolDetails} during ${method}.`,
    { statusCode: exchange.statusCode, rpcErrorCode, supportedVersions }
  );
}

function parseSSEData(data: string, expectedId: number): MCPJSONRPCResponse | undefined {
  let parsed: unknown;
  try {
    parsed = JSON.parse(data);
  } catch {
    throw new MCPHttpError('MCP HTTP server returned invalid JSON in an SSE event.');
  }

  if (!isRecord(parsed) || parsed.jsonrpc !== MCP_JSONRPC_VERSION) {
    throw new MCPHttpError('MCP HTTP server returned a malformed JSON-RPC SSE event.');
  }

  if (parsed.id === undefined && typeof parsed.method === 'string') {
    return undefined;
  }

  return parseJSONRPCResponse(parsed, expectedId);
}

class MCPServerSentEventParser {
  private buffer = '';
  private dataLines: string[] = [];

  public feed(text: string, final = false): string[] {
    this.buffer += text;
    const events: string[] = [];

    while (this.buffer.length > 0) {
      const lineFeed = this.buffer.indexOf('\n');
      const carriageReturn = this.buffer.indexOf('\r');
      let index: number;
      if (lineFeed === -1) {
        index = carriageReturn;
      } else if (carriageReturn === -1) {
        index = lineFeed;
      } else {
        index = Math.min(lineFeed, carriageReturn);
      }

      if (index === -1) {
        break;
      }

      if (
        this.buffer[index] === '\r'
        && index === this.buffer.length - 1
        && !final
      ) {
        break;
      }

      const separator = this.buffer[index] === '\r' && this.buffer[index + 1] === '\n' ? 2 : 1;
      const line = this.buffer.slice(0, index);
      this.buffer = this.buffer.slice(index + separator);
      const event = this.consumeLine(line);
      if (event !== undefined) {
        events.push(event);
      }
    }

    if (final) {
      if (this.buffer.length > 0) {
        const event = this.consumeLine(this.buffer);
        this.buffer = '';
        if (event !== undefined) {
          events.push(event);
        }
      }
      const event = this.dispatch();
      if (event !== undefined) {
        events.push(event);
      }
    }

    return events;
  }

  private consumeLine(line: string): string | undefined {
    if (line.length === 0) {
      return this.dispatch();
    }
    if (line.startsWith(':')) {
      return undefined;
    }

    const separator = line.indexOf(':');
    const field = separator === -1 ? line : line.slice(0, separator);
    let value = separator === -1 ? '' : line.slice(separator + 1);
    if (value.startsWith(' ')) {
      value = value.slice(1);
    }
    if (field === 'data') {
      this.dataLines.push(value);
    }
    return undefined;
  }

  private dispatch(): string | undefined {
    if (this.dataLines.length === 0) {
      return undefined;
    }
    const data = this.dataLines.join('\n');
    this.dataLines = [];
    return data.length > 0 ? data : undefined;
  }
}

function performHttpRequest(
  endpoint: URL,
  method: string,
  headers: Record<string, string>,
  body: string | undefined,
  expectedId: number | undefined,
  options: MCPHttpOptions
): Promise<MCPHttpExchange> {
  const timeoutMs = Math.max(1, options.timeoutMs ?? MCP_HTTP_TIMEOUT_MS);
  const responseLimit = Math.max(1, options.outputLimitChars ?? MCP_HTTP_RESPONSE_LIMIT);
  if (options.signal?.aborted) {
    return Promise.reject(new MCPHttpError('MCP HTTP request was cancelled.'));
  }

  return new Promise((resolve, reject) => {
    let settled = false;
    let response: http.IncomingMessage | undefined;
    let responseBytes = 0;
    let bodyText = '';
    let timeout: NodeJS.Timeout | undefined;
    let decoder: StringDecoder | undefined;
    let sseParser: MCPServerSentEventParser | undefined;

    const requestOptions: http.RequestOptions = {
      protocol: endpoint.protocol,
      hostname: endpoint.hostname,
      port: endpoint.port || undefined,
      path: `${endpoint.pathname}${endpoint.search}`,
      method,
      headers,
    };

    const onResponse = (incoming: http.IncomingMessage): void => {
      response = incoming;
      const statusCode = incoming.statusCode ?? 0;
      const contentType = getContentType(incoming.headers);

      if (statusCode >= 300 && statusCode < 400) {
        fail(new MCPHttpError('MCP HTTP endpoint redirected the request; redirects are not followed.', {
          statusCode,
        }));
        return;
      }

      if (
        expectedId !== undefined
        && statusCode >= 200
        && statusCode < 300
      ) {
        if (contentType !== 'application/json' && contentType !== 'text/event-stream') {
          fail(new MCPHttpError('MCP HTTP server returned an unsupported content type.', { statusCode }));
          return;
        }
        if (contentType === 'text/event-stream') {
          decoder = new StringDecoder('utf8');
          sseParser = new MCPServerSentEventParser();
        }
      }

      incoming.on('data', (chunk: Buffer | string) => {
        const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        responseBytes += buffer.length;
        if (responseBytes > responseLimit) {
          fail(new MCPHttpError(`MCP HTTP response exceeded the ${responseLimit} byte limit.`, { statusCode }));
          return;
        }

        const text = decoder ? decoder.write(buffer) : buffer.toString('utf8');
        if (sseParser && expectedId !== undefined) {
          try {
            const events = sseParser.feed(text);
            for (const event of events) {
              const parsed = parseSSEData(event, expectedId);
              if (parsed) {
                finish({
                  statusCode,
                  headers: incoming.headers,
                  contentType,
                  body: '',
                  response: parsed,
                }, true);
                return;
              }
            }
          } catch (error) {
            fail(error instanceof MCPHttpError ? error : new MCPHttpError('MCP HTTP SSE response was invalid.'));
          }
          return;
        }

        bodyText += text;
      });

      incoming.on('end', () => {
        if (settled) {
          return;
        }

        try {
          if (decoder && sseParser && expectedId !== undefined) {
            const finalText = decoder.end();
            const events = sseParser.feed(finalText, true);
            for (const event of events) {
              const parsed = parseSSEData(event, expectedId);
              if (parsed) {
                finish({ statusCode, headers: incoming.headers, contentType, body: '', response: parsed });
                return;
              }
            }
            fail(new MCPHttpError('MCP HTTP SSE stream closed before a matching response was received.', {
              statusCode,
            }));
            return;
          }

          let rpcResponse: MCPJSONRPCResponse | undefined;
          if (expectedId !== undefined && statusCode >= 200 && statusCode < 300) {
            rpcResponse = parseResponseBody(bodyText, expectedId);
          }

          finish({
            statusCode,
            headers: incoming.headers,
            contentType,
            body: bodyText,
            response: rpcResponse,
          });
        } catch (error) {
          fail(error instanceof MCPHttpError ? error : new MCPHttpError('MCP HTTP response was invalid.'));
        }
      });

      incoming.on('aborted', () => {
        fail(new MCPHttpError('MCP HTTP response was interrupted before completion.', { statusCode }));
      });
      incoming.on('error', () => {
        fail(new MCPHttpError('MCP HTTP response failed before completion.', { statusCode }));
      });
      incoming.on('close', () => {
        if (!settled && !incoming.complete) {
          fail(new MCPHttpError('MCP HTTP response closed before completion.', { statusCode }));
        }
      });
    };

    const request = endpoint.protocol === 'https:'
      ? https.request({ ...requestOptions, rejectUnauthorized: true }, onResponse)
      : http.request(requestOptions, onResponse);

    const cleanup = (): void => {
      if (timeout) {
        clearTimeout(timeout);
        timeout = undefined;
      }
      options.signal?.removeEventListener('abort', onAbort);
    };

    const finish = (exchange: MCPHttpExchange, closeResponse = false): void => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      resolve(exchange);
      if (closeResponse && response && !response.destroyed) {
        response.destroy();
      }
    };

    const fail = (error: MCPHttpError): void => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      reject(error);
      request.destroy();
    };

    const onAbort = (): void => {
      fail(new MCPHttpError('MCP HTTP request was cancelled.'));
    };

    request.on('error', (error: Error) => {
      if (!settled) {
        fail(safeNetworkError(error));
      }
    });
    options.signal?.addEventListener('abort', onAbort, { once: true });
    timeout = setTimeout(() => {
      fail(new MCPHttpError(`MCP HTTP request timed out after ${timeoutMs}ms.`));
    }, timeoutMs);
    request.end(body);
  });
}

function encodeHeaderValue(value: string): string {
  const safeAscii = /^[\x20-\x7e]*$/.test(value)
    && !/^[\t ]|[\t ]$/.test(value)
    && !MCP_BASE64_SENTINEL_PATTERN.test(value);
  if (safeAscii) {
    return value;
  }
  return `=?base64?${Buffer.from(value, 'utf8').toString('base64')}?=`;
}

function getMCPHeaderMappings(inputSchema: unknown): MCPHeaderMapping[] | null {
  if (!isRecord(inputSchema)) {
    return [];
  }

  const reachablePropertySchemas = new WeakSet<object>();
  const mappings: MCPHeaderMapping[] = [];
  const names = new Set<string>();
  let invalid = false;

  const visitProperties = (schema: Record<string, unknown>, propertyPath: string[]): void => {
    if (!isRecord(schema.properties)) {
      return;
    }

    for (const [propertyName, childValue] of Object.entries(schema.properties)) {
      if (!isRecord(childValue)) {
        continue;
      }
      reachablePropertySchemas.add(childValue);
      const childPath = [...propertyPath, propertyName];
      if (Object.prototype.hasOwnProperty.call(childValue, 'x-mcp-header')) {
        const headerName = childValue['x-mcp-header'];
        const type = childValue.type;
        if (
          typeof headerName !== 'string'
          || headerName.length === 0
          || !MCP_MCP_PARAM_NAME_PATTERN.test(headerName)
          || typeof type !== 'string'
          || (type !== 'string' && type !== 'integer' && type !== 'boolean')
          || names.has(headerName.toLowerCase())
        ) {
          invalid = true;
        } else {
          names.add(headerName.toLowerCase());
          mappings.push({
            path: childPath,
            name: headerName,
            type,
          });
        }
      }
      visitProperties(childValue, childPath);
    }
  };

  visitProperties(inputSchema, []);

  const findAnnotationsOutsideProperties = (value: unknown): void => {
    if (Array.isArray(value)) {
      value.forEach(findAnnotationsOutsideProperties);
      return;
    }
    if (!isRecord(value)) {
      return;
    }
    if (
      Object.prototype.hasOwnProperty.call(value, 'x-mcp-header')
      && !reachablePropertySchemas.has(value)
    ) {
      invalid = true;
    }
    Object.values(value).forEach(findAnnotationsOutsideProperties);
  };

  findAnnotationsOutsideProperties(inputSchema);
  return invalid ? null : mappings;
}

function readMappedValue(argumentsValue: unknown, mapping: MCPHeaderMapping): unknown {
  let current: unknown = argumentsValue;
  for (const segment of mapping.path) {
    if (!isRecord(current) || !Object.prototype.hasOwnProperty.call(current, segment)) {
      return undefined;
    }
    current = current[segment];
  }
  return current;
}

function getToolParameterHeaders(tool: MCPHttpToolDefinition, args: unknown): Record<string, string> {
  const mappings = getMCPHeaderMappings(tool.inputSchema);
  if (!mappings) {
    throw new MCPHttpError('MCP HTTP tool schema contains an invalid header annotation.');
  }

  const headers: Record<string, string> = {};
  for (const mapping of mappings) {
    const value = readMappedValue(args, mapping);
    if (value === undefined || value === null) {
      continue;
    }

    let stringValue: string;
    if (mapping.type === 'string' && typeof value === 'string') {
      stringValue = value;
    } else if (mapping.type === 'integer' && typeof value === 'number' && Number.isSafeInteger(value)) {
      stringValue = String(value);
    } else if (mapping.type === 'boolean' && typeof value === 'boolean') {
      stringValue = value ? 'true' : 'false';
    } else {
      throw new MCPHttpError('MCP HTTP tool arguments do not match the annotated parameter schema.');
    }

    headers[`Mcp-Param-${mapping.name}`] = encodeHeaderValue(stringValue);
  }
  return headers;
}

function createRequestParams(
  methodParams: Record<string, unknown>,
  protocolVersion: string
): Record<string, unknown> {
  return {
    ...methodParams,
    _meta: {
      [MCP_PROTOCOL_VERSION_META_KEY]: protocolVersion,
      [MCP_CLIENT_INFO_META_KEY]: {
        name: 'Augx',
        version: augxVersion,
      },
      [MCP_CLIENT_CAPABILITIES_META_KEY]: {},
    },
  };
}

function isValidToolName(value: unknown): value is string {
  return typeof value === 'string'
    && value.length > 0
    && Array.from(value).every((character) => {
      const codePoint = character.codePointAt(0) as number;
      return !(
        codePoint <= 0x1f
        || (codePoint >= 0x7f && codePoint <= 0x9f)
        || codePoint === 0x2028
        || codePoint === 0x2029
      );
    });
}

function normalizeTools(value: unknown): MCPHttpToolDefinition[] {
  if (!Array.isArray(value)) {
    throw new MCPHttpError('MCP HTTP tools/list returned a malformed tools array.');
  }

  const tools: MCPHttpToolDefinition[] = [];
  for (const item of value) {
    if (!isRecord(item) || !isValidToolName(item.name)) {
      continue;
    }
    if (getMCPHeaderMappings(item.inputSchema) === null) {
      continue;
    }
    tools.push({
      name: item.name,
      description: typeof item.description === 'string' ? item.description : '',
      inputSchema: item.inputSchema,
    });
  }
  return tools;
}

function chooseLegacyProtocolVersion(supported?: string[]): string {
  if (supported) {
    const supportedLegacy = MCP_LEGACY_PROTOCOL_VERSIONS.find((version) => supported.includes(version));
    if (supportedLegacy) {
      return supportedLegacy;
    }
  }
  return MCP_DEFAULT_LEGACY_PROTOCOL_VERSION;
}

function isRecognizedModernProtocolError(error: MCPHttpError): boolean {
  return error.rpcErrorCode === -32022
    || error.rpcErrorCode === -32021
    || error.rpcErrorCode === -32020;
}

class MCPStreamableHTTPClient {
  private readonly endpoint: URL;
  private readonly options: MCPHttpOptions;
  private nextRequestId = 1;
  private protocol: 'unknown' | 'modern' | 'legacy' = 'unknown';
  private legacyProtocolVersion = MCP_DEFAULT_LEGACY_PROTOCOL_VERSION;
  private sessionId?: string;
  private readonly operationDeadline: number;

  constructor(endpoint: string, options: MCPHttpOptions = {}) {
    this.endpoint = parseMCPHttpEndpoint(endpoint);
    this.options = options;
    this.operationDeadline = Date.now() + Math.max(1, options.timeoutMs ?? MCP_HTTP_TIMEOUT_MS);
  }

  public async listTools(): Promise<MCPHttpTool[]> {
    const tools: MCPHttpToolDefinition[] = [];
    const seenCursors = new Set<string>();
    let cursor: string | undefined;

    for (let page = 0; page < MCP_HTTP_MAX_TOOL_LIST_PAGES; page += 1) {
      const response = await this.requestWithNegotiation('tools/list', cursor === undefined ? {} : { cursor });
      const result = response.result;
      if (!isRecord(result)) {
        throw new MCPHttpError('MCP HTTP tools/list returned a malformed result.');
      }

      tools.push(...normalizeTools(result.tools));
      if (result.nextCursor === undefined) {
        return tools.map((tool) => ({
          name: tool.name,
          description: tool.description || '',
          inputSchema: tool.inputSchema ?? {},
        }));
      }
      if (typeof result.nextCursor !== 'string' || seenCursors.has(result.nextCursor)) {
        throw new MCPHttpError('MCP HTTP tools/list returned an invalid pagination cursor.');
      }
      seenCursors.add(result.nextCursor);
      cursor = result.nextCursor;
    }

    throw new MCPHttpError(`MCP HTTP tools/list exceeded the ${MCP_HTTP_MAX_TOOL_LIST_PAGES} page limit.`);
  }

  private requestOptions(): MCPHttpOptions {
    const remainingMs = this.operationDeadline - Date.now();
    if (remainingMs <= 0) {
      throw new MCPHttpError('MCP HTTP request timed out.');
    }
    return {
      ...this.options,
      timeoutMs: remainingMs,
    };
  }

  public async callTool(name: string, args: unknown): Promise<unknown> {
    const argumentsValue = args === undefined ? {} : args;
    if (!isRecord(argumentsValue)) {
      throw new MCPHttpError('MCP HTTP tool arguments must be a JSON object.');
    }

    const tools = await this.listTools();
    const tool = tools.find((candidate) => candidate.name === name);
    if (!tool) {
      throw new MCPHttpError('MCP HTTP tool is not available or has an invalid schema.');
    }

    const headers = getToolParameterHeaders(tool, argumentsValue);
    const response = await this.requestWithNegotiation('tools/call', {
      name,
      arguments: argumentsValue,
    }, name, headers);
    return response.result;
  }

  public async close(): Promise<void> {
    if (this.protocol !== 'legacy' || !this.sessionId || this.options.signal?.aborted) {
      return;
    }

    const headers: Record<string, string> = {
      accept: MCP_HTTP_ACCEPT,
      'MCP-Protocol-Version': this.legacyProtocolVersion,
      'Mcp-Session-Id': this.sessionId,
    };

    try {
      await performHttpRequest(
        this.endpoint,
        'DELETE',
        headers,
        undefined,
        undefined,
        {
          timeoutMs: Math.min(this.options.timeoutMs ?? MCP_HTTP_TIMEOUT_MS, 1_000),
          outputLimitChars: this.options.outputLimitChars,
        }
      );
    } catch {
      // Session deletion is best effort and must not replace the operation result.
    }
    this.sessionId = undefined;
  }

  private async requestWithNegotiation(
    method: 'tools/list' | 'tools/call',
    methodParams: Record<string, unknown>,
    toolName?: string,
    toolHeaders: Record<string, string> = {}
  ): Promise<MCPJSONRPCResponse> {
    if (this.protocol === 'legacy') {
      return this.requestLegacy(method, methodParams, toolName, toolHeaders);
    }

    if (this.protocol === 'modern') {
      return this.requestModern(method, methodParams, toolName, toolHeaders);
    }

    try {
      const response = await this.requestModern(method, methodParams, toolName, toolHeaders);
      this.protocol = 'modern';
      return response;
    } catch (error) {
      if (!(error instanceof MCPHttpError) || !this.shouldFallbackToLegacy(error)) {
        throw error;
      }

      const version = chooseLegacyProtocolVersion(error.supportedVersions);
      await this.startLegacySession(version);
      return this.requestLegacy(method, methodParams, toolName, toolHeaders);
    }
  }

  private shouldFallbackToLegacy(error: MCPHttpError): boolean {
    if (error.statusCode !== 400) {
      return false;
    }
    if (isRecognizedModernProtocolError(error)) {
      return error.rpcErrorCode === -32022
        && !!error.supportedVersions?.some((version) => MCP_LEGACY_PROTOCOL_VERSIONS.includes(version));
    }
    return true;
  }

  private async requestModern(
    method: 'tools/list' | 'tools/call',
    methodParams: Record<string, unknown>,
    toolName?: string,
    toolHeaders: Record<string, string> = {}
  ): Promise<MCPJSONRPCResponse> {
    const id = this.nextRequestId++;
    const request = {
      jsonrpc: MCP_JSONRPC_VERSION,
      id,
      method,
      params: createRequestParams(methodParams, MCP_CURRENT_PROTOCOL_VERSION),
    };
    const headers: Record<string, string> = {
      accept: MCP_HTTP_ACCEPT,
      'content-type': 'application/json',
      'MCP-Protocol-Version': MCP_CURRENT_PROTOCOL_VERSION,
      'Mcp-Method': encodeHeaderValue(method),
      ...toolHeaders,
    };
    if (toolName !== undefined) {
      headers['Mcp-Name'] = encodeHeaderValue(toolName);
    }

    const exchange = await performHttpRequest(
      this.endpoint,
      'POST',
      headers,
      JSON.stringify(request),
      id,
      this.requestOptions()
    );
    if (exchange.statusCode < 200 || exchange.statusCode >= 300) {
      throw jsonRPCErrorFromExchange(exchange, method, id);
    }

    if (!exchange.response) {
      throw new MCPHttpError(`MCP HTTP server returned no response to ${method}.`);
    }
    if (exchange.response.error) {
      throw new MCPHttpError(
        `MCP HTTP server returned JSON-RPC error ${exchange.response.error.code} during ${method}.`,
        { statusCode: exchange.statusCode, rpcErrorCode: exchange.response.error.code }
      );
    }
    return exchange.response;
  }

  private async startLegacySession(protocolVersion: string): Promise<void> {
    this.protocol = 'legacy';
    this.legacyProtocolVersion = protocolVersion;
    this.sessionId = undefined;

    const id = this.nextRequestId++;
    const request = {
      jsonrpc: MCP_JSONRPC_VERSION,
      id,
      method: 'initialize',
      params: {
        protocolVersion,
        capabilities: {},
        clientInfo: {
          name: 'Augx',
          version: augxVersion,
        },
      },
    };
    const exchange = await performHttpRequest(
      this.endpoint,
      'POST',
      {
        accept: MCP_HTTP_ACCEPT,
        'content-type': 'application/json',
      },
      JSON.stringify(request),
      id,
      this.requestOptions()
    );
    if (exchange.statusCode < 200 || exchange.statusCode >= 300) {
      throw jsonRPCErrorFromExchange(exchange, 'initialize', id);
    }
    if (!exchange.response || !isRecord(exchange.response.result)) {
      throw new MCPHttpError('MCP HTTP server returned a malformed initialize result.');
    }

    const negotiatedVersion = exchange.response.result.protocolVersion;
    if (
      typeof negotiatedVersion !== 'string'
      || !MCP_LEGACY_PROTOCOL_VERSIONS.includes(negotiatedVersion)
    ) {
      throw new MCPHttpError('MCP HTTP server negotiated an unsupported Streamable HTTP protocol version.');
    }
    this.legacyProtocolVersion = negotiatedVersion;

    const sessionId = getHeaderValue(exchange.headers, 'mcp-session-id');
    if (sessionId !== undefined) {
      if (!/^[\x21-\x7e]+$/.test(sessionId)) {
        throw new MCPHttpError('MCP HTTP server returned an invalid session identifier.');
      }
      this.sessionId = sessionId;
    }

    await this.sendLegacyInitializedNotification();
  }

  private async sendLegacyInitializedNotification(): Promise<void> {
    const headers: Record<string, string> = {
      accept: MCP_HTTP_ACCEPT,
      'content-type': 'application/json',
      'MCP-Protocol-Version': this.legacyProtocolVersion,
    };
    if (this.sessionId) {
      headers['Mcp-Session-Id'] = this.sessionId;
    }
    const body = JSON.stringify({
      jsonrpc: MCP_JSONRPC_VERSION,
      method: 'notifications/initialized',
    });
    const exchange = await performHttpRequest(this.endpoint, 'POST', headers, body, undefined, this.requestOptions());
    if (exchange.statusCode !== 202 || exchange.body.length > 0) {
      throw new MCPHttpError('MCP HTTP server rejected the initialized notification.', {
        statusCode: exchange.statusCode,
      });
    }
  }

  private async requestLegacy(
    method: 'tools/list' | 'tools/call',
    methodParams: Record<string, unknown>,
    toolName?: string,
    toolHeaders: Record<string, string> = {},
    retryExpiredSession = true
  ): Promise<MCPJSONRPCResponse> {
    const id = this.nextRequestId++;
    const request = {
      jsonrpc: MCP_JSONRPC_VERSION,
      id,
      method,
      params: methodParams,
    };
    const headers: Record<string, string> = {
      accept: MCP_HTTP_ACCEPT,
      'content-type': 'application/json',
      'MCP-Protocol-Version': this.legacyProtocolVersion,
      ...toolHeaders,
    };
    if (toolName !== undefined) {
      headers['Mcp-Name'] = encodeHeaderValue(toolName);
    }
    if (this.sessionId) {
      headers['Mcp-Session-Id'] = this.sessionId;
    }

    const exchange = await performHttpRequest(
      this.endpoint,
      'POST',
      headers,
      JSON.stringify(request),
      id,
      this.requestOptions()
    );
    if (exchange.statusCode < 200 || exchange.statusCode >= 300) {
      const error = jsonRPCErrorFromExchange(exchange, method, id);
      if (
        retryExpiredSession
        && this.sessionId !== undefined
        && error.statusCode === 404
      ) {
        const protocolVersion = this.legacyProtocolVersion;
        await this.startLegacySession(protocolVersion);
        return this.requestLegacy(method, methodParams, toolName, toolHeaders, false);
      }
      throw error;
    }

    if (!exchange.response) {
      throw new MCPHttpError(`MCP HTTP server returned no response to ${method}.`);
    }
    if (exchange.response.error) {
      throw new MCPHttpError(
        `MCP HTTP server returned JSON-RPC error ${exchange.response.error.code} during ${method}.`,
        { statusCode: exchange.statusCode, rpcErrorCode: exchange.response.error.code }
      );
    }
    return exchange.response;
  }
}

export async function discoverMCPHttpTools(
  endpoint: string,
  options: MCPHttpOptions = {}
): Promise<MCPHttpTool[]> {
  const client = new MCPStreamableHTTPClient(endpoint, options);
  try {
    return await client.listTools();
  } finally {
    await client.close();
  }
}

export async function executeMCPHttpTool(
  endpoint: string,
  toolName: string,
  args: unknown,
  options: MCPHttpOptions = {}
): Promise<unknown> {
  const client = new MCPStreamableHTTPClient(endpoint, options);
  try {
    return await client.callTool(toolName, args);
  } finally {
    await client.close();
  }
}
