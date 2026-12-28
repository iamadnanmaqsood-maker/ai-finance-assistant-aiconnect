import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { FINANCE_TOOLS, GET_FINANCE_DATA, getFinanceData } from './catalog.mjs';
import { prepareMcp } from './cors.mjs';
import { serveDiscovery } from './discovery.mjs';

const PORT = 7107;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? '';

function financeServer() {
  const server = new Server(
    { name: 'ai-finance-assistant', version: '0.1.0' },
    { capabilities: { tools: {} } }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: FINANCE_TOOLS,
  }));

  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    if (params.name !== GET_FINANCE_DATA) {
      return {
        isError: true,
        content: [{ type: 'text', text: `Unknown tool ${params.name}` }],
      };
    }

    const result = getFinanceData(params.arguments ?? {});

    if ('error' in result) {
      return {
        isError: true,
        content: [{ type: 'text', text: result.error }],
      };
    }

    return {
      content: [{ type: 'text', text: JSON.stringify(result) }],
    };
  });

  return server;
}

async function handleMcp(request, response) {
  if (prepareMcp(request, response, ALLOWED_ORIGIN)) {
    return;
  }

  const server = financeServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });

  response.on('close', () => {
    void transport.close();
    void server.close();
  });

  await server.connect(transport);
  await transport.handleRequest(request, response);
}

async function handlePage(response) {
  const page = await readFile(new URL('./index.html', import.meta.url));
  response
    .writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
    })
    .end(page);
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');

  if (serveDiscovery(request, response, pathname, PORT)) {
    return;
  }

  const handled =
    pathname === '/api/mcp'
      ? handleMcp(request, response)
      : handlePage(response);

  handled.catch((error) => {
    console.error(error);
    response.writeHead(500).end();
  });
}).listen(PORT, () =>
  console.log(`AI Finance Assistant on http://localhost:${PORT}`)
);
