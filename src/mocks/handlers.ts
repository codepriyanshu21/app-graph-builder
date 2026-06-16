import { http, HttpResponse, delay } from 'msw';
import { getApps, getAppGraph } from './data';

export const handlers = [
  http.get('/api/apps', async () => {
    await delay(400);
    return HttpResponse.json({ data: getApps() });
  }),

  http.get('/api/apps/:appId/graph', async ({ params }) => {
    await delay(600);
    const appId = params.appId as string;
    // Simulate occasional error for specific app
    if (appId === 'supertokens-python' && Math.random() < 0.3) {
      return HttpResponse.json({ error: 'Service temporarily unavailable' }, { status: 503 });
    }
    const graph = getAppGraph(appId);
    return HttpResponse.json({ data: graph });
  }),
];
