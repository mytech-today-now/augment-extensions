export const DEFAULT_MCP_URL = 'https://mcp.example.invalid/mcp';
export const REQUEST_TIMEOUT_MS = 8000;
export const MAX_RESPONSE_BYTES = 64 * 1024;
const MAX_URL_CHARS = 2048;
const MAX_TOKEN_CHARS = 4096;

function isLoopbackHost(hostname) {
  return hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '[::1]' ||
    hostname === '::1';
}

export function readRemoteConfig(env = process.env) {
  const rawUrl = env.MCP_URL === undefined ? DEFAULT_MCP_URL : env.MCP_URL;
  if (
    typeof rawUrl !== 'string' ||
    rawUrl.length === 0 ||
    rawUrl.length > MAX_URL_CHARS ||
    rawUrl !== rawUrl.trim() ||
    rawUrl.includes('?') ||
    rawUrl.includes('#')
  ) {
    throw new Error('MCP_URL must be a bounded HTTPS URL or a loopback HTTP URL.');
  }

  let endpoint;
  try {
    endpoint = new URL(rawUrl);
  } catch {
    throw new Error('MCP_URL must be a bounded HTTPS URL or a loopback HTTP URL.');
  }

  const loopbackHttp = endpoint.protocol === 'http:' && isLoopbackHost(endpoint.hostname);
  if (
    (endpoint.protocol !== 'https:' && !loopbackHttp) ||
    endpoint.username ||
    endpoint.password ||
    endpoint.search ||
    endpoint.hash
  ) {
    throw new Error('MCP_URL must be HTTPS, or loopback HTTP, without credentials or query values.');
  }

  const token = env.MCP_BEARER_TOKEN;
  if (
    token !== undefined &&
    (typeof token !== 'string' || token.length > MAX_TOKEN_CHARS || (token.length > 0 && !/^[\x21-\x7E]+$/.test(token)))
  ) {
    throw new Error('MCP_BEARER_TOKEN must be a bounded printable ASCII value.');
  }

  return { endpoint, token: token || undefined };
}

export function displayText(value, maxChars = 512) {
  if (!Number.isInteger(maxChars) || maxChars < 1 || maxChars > 4096) {
    throw new RangeError('The display text limit must be between 1 and 4096 characters.');
  }
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ').slice(0, maxChars);
}

export function createBoundedFetch({
  baseFetch = globalThis.fetch,
  timeoutMs = REQUEST_TIMEOUT_MS,
  maxResponseBytes = MAX_RESPONSE_BYTES
} = {}) {
  if (typeof baseFetch !== 'function') {
    throw new TypeError('A fetch implementation is required.');
  }
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 60_000) {
    throw new RangeError('The request timeout must be between 1 and 60000 milliseconds.');
  }
  if (!Number.isInteger(maxResponseBytes) || maxResponseBytes < 1 || maxResponseBytes > 1_048_576) {
    throw new RangeError('The response limit must be between 1 byte and 1 MiB.');
  }

  return async (input, init = {}) => {
    const controller = new AbortController();
    const callerSignal = init.signal;
    let timer;
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      clearTimeout(timer);
      callerSignal?.removeEventListener('abort', relayAbort);
    };
    const relayAbort = () => controller.abort(callerSignal?.reason);

    if (callerSignal?.aborted) {
      relayAbort();
    } else {
      callerSignal?.addEventListener('abort', relayAbort, { once: true });
    }

    timer = setTimeout(() => controller.abort(new Error('Request deadline exceeded.')), timeoutMs);
    timer.unref?.();

    let response;
    try {
      response = await baseFetch(input, { ...init, signal: controller.signal });
    } catch {
      cleanup();
      throw new Error('MCP request failed, timed out, or was cancelled.');
    }

    const contentLength = response.headers.get('content-length');
    if (/^\d+$/.test(contentLength || '') && Number(contentLength) > maxResponseBytes) {
      await response.body?.cancel().catch(() => {});
      cleanup();
      throw new Error('MCP response exceeded its configured size limit.');
    }

    if (!response.body || [204, 205, 304].includes(response.status)) {
      cleanup();
      return response;
    }

    const reader = response.body.getReader();
    let receivedBytes = 0;
    const boundedBody = new ReadableStream({
      async pull(streamController) {
        try {
          const next = await reader.read();
          if (next.done) {
            cleanup();
            streamController.close();
            return;
          }

          receivedBytes += next.value.byteLength;
          if (receivedBytes > maxResponseBytes) {
            await reader.cancel().catch(() => {});
            cleanup();
            streamController.error(new Error('MCP response exceeded its configured size limit.'));
            return;
          }

          streamController.enqueue(next.value);
        } catch {
          cleanup();
          streamController.error(new Error('MCP response failed, timed out, or was cancelled.'));
        }
      },
      async cancel(reason) {
        cleanup();
        await reader.cancel(reason).catch(() => {});
      }
    });

    const boundedResponse = new Response(boundedBody, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers
    });
    for (const property of ['url', 'redirected', 'type']) {
      Object.defineProperty(boundedResponse, property, { value: response[property] });
    }
    return boundedResponse;
  };
}
