import { useQuery } from '@tanstack/react-query';
import type { AppGraph } from '@/types';

async function fetchAppGraph(appId: string): Promise<AppGraph> {
  const res = await fetch(`/api/apps/${appId}/graph`);
  if (!res.ok) {
    const json = await res.json() as { error?: string };
    throw new Error(json.error ?? 'Failed to fetch graph');
  }
  const json = await res.json() as { data: AppGraph };
  return json.data;
}

export function useAppGraph(appId: string) {
  return useQuery({
    queryKey: ['appGraph', appId],
    queryFn: () => fetchAppGraph(appId),
    enabled: Boolean(appId),
    staleTime: 30 * 1000,
    retry: 1,
  });
}
