import { getApps, getAppGraph } from './data';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const originalFetch = window.fetch.bind(window);

function makeResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export function installFetchInterceptor(): void {
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;

    if (url === '/api/apps') {
      await sleep(350);
      return makeResponse({ data: getApps() });
    }

    const graphMatch = url.match(/^\/api\/apps\/([^/]+)\/graph$/);
    if (graphMatch) {
      await sleep(500);
      const appId = graphMatch[1];
      const graph = getAppGraph(appId);
      return makeResponse({ data: graph });
    }

    return originalFetch(input, init);
  };
}
