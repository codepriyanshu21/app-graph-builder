import { memo, useCallback } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Settings, Cpu, HardDrive, MemoryStick, Globe, Database, Server, Layers, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ServiceNodeData, MetricTab, NodeStatus } from '@/types';
import { useAppStore } from '@/store/useAppStore';

const SERVICE_ICONS: Record<ServiceNodeData['serviceType'], React.FC<{ className?: string }>> = {
  postgres: ({ className }) => <Database className={className} />,
  redis: ({ className }) => <Server className={className} />,
  mongodb: ({ className }) => <Layers className={className} />,
  api: ({ className }) => <Zap className={className} />,
  worker: ({ className }) => <Cpu className={className} />,
  gateway: ({ className }) => <Globe className={className} />,
};

const SERVICE_COLORS: Record<ServiceNodeData['serviceType'], string> = {
  postgres: 'bg-blue-600',
  redis: 'bg-red-600',
  mongodb: 'bg-green-600',
  api: 'bg-violet-600',
  worker: 'bg-yellow-600',
  gateway: 'bg-cyan-600',
};

const STATUS_CONFIG: Record<NodeStatus, { label: string; className: string }> = {
  Healthy: { label: 'Healthy', className: 'bg-green-900/60 text-green-400 border border-green-700/50' },
  Success: { label: 'Success', className: 'bg-green-900/60 text-green-400 border border-green-700/50' },
  Degraded: { label: 'Degraded', className: 'bg-orange-900/60 text-orange-400 border border-orange-700/50' },
  Down: { label: 'Down', className: 'bg-red-900/60 text-red-400 border border-red-700/50' },
  Error: { label: 'Error', className: 'bg-red-900/60 text-red-400 border border-red-700/50' },
};

const METRIC_TABS: MetricTab[] = ['CPU', 'Memory', 'Disk', 'Region'];

const METRIC_TAB_ICONS: Record<MetricTab, React.FC<{ className?: string }>> = {
  CPU: ({ className }) => <Cpu className={className} />,
  Memory: ({ className }) => <MemoryStick className={className} />,
  Disk: ({ className }) => <HardDrive className={className} />,
  Region: ({ className }) => <Globe className={className} />,
};

function AwsLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 36" className={className} fill="currentColor">
      <path d="M16.7 13.3c0 .6.1 1.1.2 1.4.2.4.4.8.7 1.2.1.2.2.4.2.5 0 .2-.1.4-.4.6l-1.2.8c-.2.1-.3.2-.5.2-.2 0-.4-.1-.5-.2-.3-.3-.5-.6-.7-1-.2-.4-.4-.8-.6-1.3-.5 1.2-1.1 2-1.9 2.6-.8.5-1.8.8-3 .8-1.8 0-3.2-.5-4.2-1.5-1-1-1.5-2.4-1.5-4.1 0-1.8.6-3.3 1.9-4.4 1.3-1.1 3-1.6 5.2-1.6.7 0 1.5.1 2.3.2.8.1 1.6.3 2.4.5v-1.5c0-1.6-.3-2.7-1-3.4-.7-.7-1.8-1-3.4-1-.7 0-1.5.1-2.3.3-.8.2-1.5.4-2.3.8-.3.2-.6.3-.8.3-.3 0-.4-.2-.4-.6V2c0-.3.1-.5.2-.7.2-.2.4-.3.7-.4C7.6.5 8.5.3 9.7.1 10.8 0 12-.1 13.2 0c2.6 0 4.5.6 5.7 1.8 1.2 1.2 1.8 3 1.8 5.4v7.1zm-7.2 2.7c.7 0 1.5-.1 2.3-.4.8-.3 1.5-.8 2.1-1.5.4-.4.6-.9.8-1.5.2-.6.2-1.2.2-2v-1c-.6-.1-1.3-.2-1.9-.3-.6-.1-1.3-.1-1.9-.1-1.4 0-2.4.3-3 .8-.7.5-1 1.3-1 2.3 0 .9.2 1.6.7 2.1.5.4 1 .6 1.7.6zm16.3 2.2c-.3 0-.5-.1-.7-.2-.2-.2-.3-.4-.4-.8L21 2.2c-.1-.4-.2-.7-.2-.8 0-.3.2-.5.5-.5h2c.3 0 .6.1.7.2.2.2.3.4.4.8l3.5 13.8 3.3-13.8c.1-.4.2-.6.4-.8.2-.2.4-.2.7-.2h1.6c.3 0 .6.1.7.2.2.2.3.4.4.8l3.3 14 3.6-14c.1-.4.2-.6.4-.8.2-.2.4-.2.7-.2h1.9c.3 0 .5.2.5.5 0 .1 0 .2-.1.4 0 .1-.1.3-.2.5l-5 16.1c-.1.4-.2.6-.4.8-.2.2-.4.2-.7.2h-1.7c-.3 0-.6-.1-.7-.2-.2-.2-.3-.4-.4-.8L32.5 4.7l-3.3 13.5c-.1.4-.2.6-.4.8-.2.2-.4.2-.7.2h-2.3zm26.6.4c-1 0-2-.1-3-.4-1-.3-1.7-.6-2.2-.9-.3-.2-.5-.4-.6-.6-.1-.2-.1-.4-.1-.6v-1.1c0-.4.1-.6.4-.6.1 0 .2 0 .4.1.1.1.3.2.5.3.7.3 1.4.6 2.2.7.8.2 1.6.3 2.4.3 1.2 0 2.2-.2 2.9-.6.7-.4 1-1 1-1.8 0-.5-.2-.9-.5-1.3-.4-.4-1-.7-2-1l-2.8-.9c-1.4-.4-2.5-1.1-3.2-2-.7-.9-1-1.9-1-2.9 0-.8.2-1.6.5-2.2.4-.6.9-1.2 1.5-1.6.6-.4 1.3-.8 2.1-1 .8-.2 1.6-.3 2.5-.3.4 0 .9.1 1.3.1.4.1.9.2 1.3.3.4.1.8.2 1.1.4.3.1.6.3.8.4.3.2.5.3.6.5.1.2.2.4.2.7v1c0 .4-.1.6-.4.6-.2 0-.4-.1-.8-.3-1.1-.5-2.3-.8-3.7-.8-1.1 0-2 .2-2.6.5-.6.4-.9.9-.9 1.7 0 .5.2 1 .6 1.3.4.4 1.1.7 2.2 1.1l2.8.9c1.4.4 2.4 1.1 3 2 .6.8.9 1.8.9 2.9 0 .9-.2 1.7-.5 2.4-.4.7-.9 1.3-1.5 1.7-.7.5-1.4.8-2.3 1.1-.9.3-1.9.4-3 .4z" />
    </svg>
  );
}

export const ServiceNode = memo(function ServiceNode({ data, id, selected }: NodeProps<import('@xyflow/react').Node<ServiceNodeData>>) {
  const setSelectedNode = useAppStore((s) => s.setSelectedNode);
  const nodeMetricTabs = useAppStore((s) => s.nodeMetricTabs);
  const setNodeMetricTab = useAppStore((s) => s.setNodeMetricTab);

  const activeTab = nodeMetricTabs[id] ?? data.activeMetricTab;
  const statusCfg = STATUS_CONFIG[data.status];
  const IconComponent = SERVICE_ICONS[data.serviceType];
  const iconBg = SERVICE_COLORS[data.serviceType];

  const handleTabClick = useCallback(
    (tab: MetricTab, e: React.MouseEvent) => {
      e.stopPropagation();
      setNodeMetricTab(id, tab);
    },
    [id, setNodeMetricTab]
  );

  const getMetricValue = (tab: MetricTab): string => {
    switch (tab) {
      case 'CPU': return data.cpu.toFixed(2);
      case 'Memory': return `${data.memoryGb.toFixed(2)} GB`;
      case 'Disk': return `${data.diskGb.toFixed(2)} GB`;
      case 'Region': return `${data.regions}`;
    }
  };

  return (
    <div
      onClick={() => setSelectedNode(id)}
      className={cn(
        'w-[280px] rounded-xl bg-[#141720] border transition-all duration-150 cursor-pointer select-none',
        selected
          ? 'border-blue-500 shadow-[0_0_0_1px_#4f7fff,0_4px_24px_rgba(0,0,0,0.7)]'
          : 'border-[#2d3150] shadow-[0_4px_20px_rgba(0,0,0,0.6)]'
      )}
    >
      <Handle type="target" position={Position.Top} className="!bg-[#4f7fff] !border-[#22263a] !w-2 !h-2" />
      <Handle type="source" position={Position.Bottom} className="!bg-[#4f7fff] !border-[#22263a] !w-2 !h-2" />

      {/* Header */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0', iconBg)}>
          <IconComponent className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="flex-1 font-semibold text-sm text-white truncate">{data.label}</span>
        <span className="text-[10px] font-medium text-green-400 bg-green-900/40 border border-green-700/40 px-2 py-0.5 rounded-md whitespace-nowrap">
          {data.pricePerHr}
        </span>
        <button
          className="w-6 h-6 flex items-center justify-center rounded-md text-[#5c6494] hover:text-[#9ba3c8] hover:bg-[#22263a] transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <Settings className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Metrics row */}
      <div className="flex items-center gap-4 px-3 pb-2">
        <span className="text-xs font-mono text-[#9ba3c8]">{data.cpu.toFixed(2)}</span>
        <span className="text-xs font-mono text-[#9ba3c8]">{data.memoryGb.toFixed(2)} GB</span>
        <span className="text-xs font-mono text-[#9ba3c8]">{data.diskGb.toFixed(2)} GB</span>
        <span className="text-xs font-mono text-[#9ba3c8]">{data.regions}</span>
      </div>

      {/* Tab row */}
      <div className="flex items-center gap-1 px-3 pb-3">
        {METRIC_TABS.map((tab) => {
          const TabIcon = METRIC_TAB_ICONS[tab];
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={(e) => handleTabClick(tab, e)}
              className={cn(
                'flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-all duration-100',
                isActive
                  ? 'bg-white text-gray-900'
                  : 'text-[#9ba3c8] hover:text-white hover:bg-[#2a2f45]'
              )}
            >
              <TabIcon className="w-3 h-3" />
              {tab}
            </button>
          );
        })}
      </div>

      {/* Gradient slider row */}
      <div className="px-3 pb-3 flex items-center gap-2">
        <div className="flex-1 relative h-2 rounded-full overflow-hidden gradient-slider-track">
          <div
            className="absolute top-0 right-0 h-full bg-[#141720] rounded-r-full"
            style={{ width: `${100 - data.sliderValue}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-white shadow-md"
            style={{ left: `calc(${data.sliderValue}% - 6px)` }}
          />
        </div>
        <span className="text-xs font-mono text-[#9ba3c8] w-8 text-right">
          {getMetricValue(activeTab)}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-3 pb-3">
        <span
          className={cn(
            'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md',
            statusCfg.className
          )}
        >
          {(data.status === 'Success' || data.status === 'Healthy') ? (
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
          ) : (
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" />
          )}
          {statusCfg.label}
        </span>
        <AwsLogo className="h-5 w-auto text-[#ff9900] opacity-80" />
      </div>
    </div>
  );
});
