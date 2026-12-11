import { EventEmitter } from 'events';
import { describe, expect, it, vi } from 'vitest';
import {
  discoverMCPHttpTools,
  MCP_HTTP_ENDPOINT_INVALID_MESSAGE,
  parseMCPHttpEndpoint,
} from '../mcp-http';

const requestMocks = vi.hoisted(() => ({
  httpRequest: vi.fn(),
  httpsRequest: vi.fn(),
}));

vi.mock('http', async (importOriginal) => ({
  ...(await importOriginal<typeof import('http')>()),
  request: requestMocks.httpRequest,
}));

vi.mock('https', async (importOriginal) => ({
  ...(await importOriginal<typeof import('https')>()),
  request: requestMocks.httpsRequest,
}));

function createFailingRequest(): import('http').ClientRequest {
  const request = new EventEmitter() as EventEmitter & {
    destroy: ReturnType<typeof vi.fn>;
    end: ReturnType<typeof vi.fn>;
  };
  request.destroy = vi.fn();
  request.end = vi.fn(() => {
    queueMicrotask(() => {
      request.emit('error', Object.assign(new Error('Synthetic request failure'), { code: 'ECONNREFUSED' }));
    });
  });
  return request as unknown as import('http').ClientRequest;
}

describe('MCP HTTP endpoint security policy', () => {
  it.each([
    'https://mcp.example.test/mcp',
    'http://localhost/mcp',
    'http://127.0.0.1/mcp',
    'http://127.255.0.1/mcp',
    'http://[::1]/mcp',
  ])('accepts HTTPS or loopback endpoint %s', (endpoint) => {
    expect(parseMCPHttpEndpoint(endpoint).href).toBe(new URL(endpoint).href);
  });

  it.each([
    'http://mcp.example.test/mcp',
    'http://192.0.2.10/mcp',
    'http://[2001:db8::10]/mcp',
  ])('rejects remote cleartext endpoint %s', (endpoint) => {
    expect(() => parseMCPHttpEndpoint(endpoint)).toThrow(MCP_HTTP_ENDPOINT_INVALID_MESSAGE);
  });

  it('does not open an HTTP request for a rejected remote cleartext endpoint', async () => {
    requestMocks.httpRequest.mockImplementation(() => createFailingRequest());

    try {
      await expect(discoverMCPHttpTools('http://mcp.example.test/mcp'))
        .rejects.toThrow(MCP_HTTP_ENDPOINT_INVALID_MESSAGE);
      expect(requestMocks.httpRequest).not.toHaveBeenCalled();
    } finally {
      requestMocks.httpRequest.mockReset();
    }
  });

  it('keeps HTTPS certificate validation enabled', async () => {
    requestMocks.httpsRequest.mockImplementation(() => createFailingRequest());

    try {
      await expect(discoverMCPHttpTools('https://mcp.example.test/mcp'))
        .rejects.toThrow('MCP HTTP request failed (ECONNREFUSED).');
      expect(requestMocks.httpsRequest).toHaveBeenCalledOnce();
      expect(requestMocks.httpsRequest.mock.calls[0][0]).toMatchObject({
        protocol: 'https:',
        rejectUnauthorized: true,
      });
    } finally {
      requestMocks.httpsRequest.mockReset();
    }
  });
});
