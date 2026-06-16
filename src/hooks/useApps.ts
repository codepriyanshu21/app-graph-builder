import { useQuery } from '@tanstack/react-query';
import type { AppItem } from '@/types';

async function fetchApps(): Promise<AppItem[]> {
  const res = await fetch('/api/apps');
  if (!res.ok) throw new Error('Failed to fetch apps');
  const json = await res.json() as { data: AppItem[] };
  return json.data;
}

export function useApps() {
  return useQuery({
    queryKey: ['apps'],
    queryFn: fetchApps,
    staleTime: 5 * 60 * 1000,
  });
}
