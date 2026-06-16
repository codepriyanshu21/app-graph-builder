import type { AppItem, AppGraph, ServiceNodeData } from '@/types';
import type { Node } from '@xyflow/react';

export const mockApps: AppItem[] = [
  { id: 'supertokens-golang', name: 'supertokens-golang', icon: 'Zap', color: '#6366f1' },
  { id: 'supertokens-java', name: 'supertokens-java', icon: 'Settings', color: '#a855f7' },
  { id: 'supertokens-python', name: 'supertokens-python', icon: 'Rocket', color: '#ef4444' },
  { id: 'supertokens-ruby', name: 'supertokens-ruby', icon: 'Box', color: '#ec4899' },
  { id: 'supertokens-go', name: 'supertokens-go', icon: 'Globe', color: '#3b82f6' },
];

const makeNode = (
  id: string,
  label: string,
  serviceType: ServiceNodeData['serviceType'],
  status: ServiceNodeData['status'],
  x: number,
  y: number,
  overrides: Partial<ServiceNodeData> = {}
): Node<ServiceNodeData> => ({
  id,
  type: 'serviceNode',
  position: { x, y },
  data: {
    label,
    status,
    pricePerHr: '$0.03/HR',
    cpu: 0.02,
    memoryGb: 0.05,
    diskGb: 10.0,
    regions: 1,
    sliderValue: 42,
    activeMetricTab: 'CPU',
    serviceType,
    description: `${label} service instance`,
    ...overrides,
  },
});

const graphsById: Record<string, AppGraph> = {
  'supertokens-golang': {
    nodes: [
      makeNode('pg-1', 'Postgres', 'postgres', 'Success', 550, 80),
      makeNode('redis-1', 'Redis', 'redis', 'Error', 200, 320, { sliderValue: 67 }),
      makeNode('mongo-1', 'Mongodb', 'mongodb', 'Error', 680, 380, { sliderValue: 81 }),
    ],
    edges: [
      { id: 'e1', source: 'pg-1', target: 'redis-1', animated: true, style: { stroke: '#4f7fff', strokeWidth: 2 } },
      { id: 'e2', source: 'pg-1', target: 'mongo-1', animated: true, style: { stroke: '#4f7fff', strokeWidth: 2 } },
    ],
  },
  'supertokens-java': {
    nodes: [
      makeNode('api-1', 'API Gateway', 'api', 'Healthy', 400, 100),
      makeNode('worker-1', 'Worker', 'worker', 'Degraded', 150, 300, { pricePerHr: '$0.05/HR', sliderValue: 55 }),
      makeNode('pg-2', 'Postgres', 'postgres', 'Success', 650, 300),
    ],
    edges: [
      { id: 'e1', source: 'api-1', target: 'worker-1', animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
      { id: 'e2', source: 'api-1', target: 'pg-2', animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
    ],
  },
  'supertokens-python': {
    nodes: [
      makeNode('redis-2', 'Redis Cache', 'redis', 'Success', 300, 150),
      makeNode('mongo-2', 'MongoDB', 'mongodb', 'Healthy', 600, 250, { sliderValue: 30 }),
      makeNode('gateway-1', 'Gateway', 'gateway', 'Error', 150, 350, { sliderValue: 90 }),
    ],
    edges: [
      { id: 'e1', source: 'gateway-1', target: 'redis-2', animated: true, style: { stroke: '#f97316', strokeWidth: 2 } },
      { id: 'e2', source: 'redis-2', target: 'mongo-2', animated: true, style: { stroke: '#f97316', strokeWidth: 2 } },
    ],
  },
  'supertokens-ruby': {
    nodes: [
      makeNode('api-2', 'API Server', 'api', 'Healthy', 450, 120),
      makeNode('pg-3', 'PostgreSQL', 'postgres', 'Success', 200, 320, { sliderValue: 20 }),
      makeNode('redis-3', 'Redis', 'redis', 'Degraded', 700, 320, { sliderValue: 75 }),
    ],
    edges: [
      { id: 'e1', source: 'api-2', target: 'pg-3', animated: false, style: { stroke: '#ec4899', strokeWidth: 2 } },
      { id: 'e2', source: 'api-2', target: 'redis-3', animated: false, style: { stroke: '#ec4899', strokeWidth: 2 } },
    ],
  },
  'supertokens-go': {
    nodes: [
      makeNode('worker-2', 'Worker', 'worker', 'Healthy', 350, 100),
      makeNode('mongo-3', 'Mongo Primary', 'mongodb', 'Success', 150, 330, { sliderValue: 15 }),
      makeNode('gateway-2', 'Load Balancer', 'gateway', 'Healthy', 600, 330),
    ],
    edges: [
      { id: 'e1', source: 'worker-2', target: 'mongo-3', animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
      { id: 'e2', source: 'worker-2', target: 'gateway-2', animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
    ],
  },
};

export function getApps(): AppItem[] {
  return mockApps;
}

export function getAppGraph(appId: string): AppGraph {
  return graphsById[appId] ?? graphsById['supertokens-golang'];
}
