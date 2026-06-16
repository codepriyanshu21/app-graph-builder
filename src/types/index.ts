export type NodeStatus = 'Healthy' | 'Degraded' | 'Down' | 'Success' | 'Error';

export type MetricTab = 'CPU' | 'Memory' | 'Disk' | 'Region';

export interface ServiceNodeData {
  label: string;
  description?: string;
  status: NodeStatus;
  pricePerHr: string;
  cpu: number;
  memoryGb: number;
  diskGb: number;
  regions: number;
  sliderValue: number;
  activeMetricTab: MetricTab;
  serviceType: 'postgres' | 'redis' | 'mongodb' | 'api' | 'worker' | 'gateway';
  [key: string]: unknown;
}

export interface AppItem {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface AppGraph {
  nodes: import('@xyflow/react').Node<ServiceNodeData>[];
  edges: import('@xyflow/react').Edge[];
}
