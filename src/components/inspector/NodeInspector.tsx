import { useState, useEffect } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { Settings, Activity, Database, Cpu, HardDrive, Globe, MemoryStick } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { NodeStatus, ServiceNodeData } from '@/types';

const STATUS_CONFIG: Record<NodeStatus, { label: string; dot: string; badge: string }> = {
  Healthy: {
    label: 'Healthy',
    dot: 'bg-green-400',
    badge: 'text-green-400 bg-green-900/40 border border-green-700/40',
  },
  Success: {
    label: 'Success',
    dot: 'bg-green-400',
    badge: 'text-green-400 bg-green-900/40 border border-green-700/40',
  },
  Degraded: {
    label: 'Degraded',
    dot: 'bg-orange-400',
    badge: 'text-orange-400 bg-orange-900/40 border border-orange-700/40',
  },
  Down: {
    label: 'Down',
    dot: 'bg-red-400',
    badge: 'text-red-400 bg-red-900/40 border border-red-700/40',
  },
  Error: {
    label: 'Error',
    dot: 'bg-red-400',
    badge: 'text-red-400 bg-red-900/40 border border-red-700/40',
  },
};

interface NodeInspectorProps {
  nodeId: string;
  data: ServiceNodeData;
  onDataChange: (nodeId: string, patch: Partial<ServiceNodeData>) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function NodeInspector({ nodeId, data, onDataChange, activeTab, onTabChange }: NodeInspectorProps) {
  const [sliderVal, setSliderVal] = useState(data.sliderValue);
  const [inputVal, setInputVal] = useState(String(data.sliderValue));
  const [name, setName] = useState(data.label);
  const [description, setDescription] = useState(data.description ?? '');

  // Sync local state when a different node is selected
  useEffect(() => {
    setSliderVal(data.sliderValue);
    setInputVal(String(data.sliderValue));
    setName(data.label);
    setDescription(data.description ?? '');
  }, [nodeId, data.sliderValue, data.label, data.description]);

  const statusCfg = STATUS_CONFIG[data.status];

  const handleSliderChange = (val: number) => {
    const clamped = Math.max(0, Math.min(100, val));
    setSliderVal(clamped);
    setInputVal(String(clamped));
    onDataChange(nodeId, { sliderValue: clamped });
  };

  const handleInputChange = (raw: string) => {
    setInputVal(raw);
    const num = parseInt(raw, 10);
    if (!isNaN(num)) {
      const clamped = Math.max(0, Math.min(100, num));
      setSliderVal(clamped);
      onDataChange(nodeId, { sliderValue: clamped });
    }
  };

  const handleNameBlur = () => {
    if (name.trim()) {
      onDataChange(nodeId, { label: name.trim() });
    }
  };

  const handleDescBlur = () => {
    onDataChange(nodeId, { description });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Inspector header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#2d3150]">
        <h3 className="text-sm font-semibold text-white">Service Inspector</h3>
        <span className={cn('flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full', statusCfg.badge)}>
          <span className={cn('w-1.5 h-1.5 rounded-full', statusCfg.dot)} />
          {statusCfg.label}
        </span>
      </div>

      <Tabs.Root value={activeTab} onValueChange={onTabChange} className="flex flex-col flex-1 overflow-hidden">
        {/* Tabs list */}
        <Tabs.List className="flex items-center gap-1 px-4 py-2 border-b border-[#2d3150]">
          {[
            { value: 'config', icon: Settings, label: 'Config' },
            { value: 'runtime', icon: Activity, label: 'Runtime' },
          ].map(({ value, icon: Icon, label }) => (
            <Tabs.Trigger
              key={value}
              value={value}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-100',
                'data-[state=active]:bg-[#22263a] data-[state=active]:text-white',
                'data-[state=inactive]:text-[#5c6494] data-[state=inactive]:hover:text-[#9ba3c8]'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {/* Config tab */}
        <Tabs.Content value="config" className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-5">
          {/* Node name */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#5c6494] uppercase tracking-wider">Node Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleNameBlur}
              className="w-full px-3 py-2 rounded-lg bg-[#22263a] border border-[#2d3150] text-sm text-white placeholder-[#5c6494] focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#5c6494] uppercase tracking-wider">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={handleDescBlur}
              rows={2}
              className="w-full px-3 py-2 rounded-lg bg-[#22263a] border border-[#2d3150] text-sm text-white placeholder-[#5c6494] focus:outline-none focus:border-blue-500 transition-colors resize-none"
              placeholder="Add a description..."
            />
          </div>

          {/* Synced slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-[#5c6494] uppercase tracking-wider">CPU Allocation</label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={inputVal}
                  onChange={(e) => handleInputChange(e.target.value)}
                  min={0}
                  max={100}
                  className="w-14 px-2 py-1 rounded-md bg-[#22263a] border border-[#2d3150] text-xs text-white text-right focus:outline-none focus:border-blue-500 transition-colors"
                />
                <span className="text-xs text-[#5c6494]">%</span>
              </div>
            </div>
            <div className="relative">
              <div className="h-2 rounded-full gradient-slider-track relative overflow-hidden">
                <div
                  className="absolute top-0 right-0 h-full bg-[#0f1117] rounded-r-full transition-all"
                  style={{ width: `${100 - sliderVal}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderVal}
                onChange={(e) => handleSliderChange(Number(e.target.value))}
                className="absolute inset-0 w-full opacity-0 cursor-pointer h-2"
                style={{ top: 0 }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-blue-500 shadow-md pointer-events-none transition-all"
                style={{ left: `calc(${sliderVal}% - 8px)` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-[#5c6494]">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#5c6494] uppercase tracking-wider">Pricing</label>
            <div className="px-3 py-2 rounded-lg bg-[#22263a] border border-[#2d3150]">
              <span className="text-sm font-semibold text-green-400">{data.pricePerHr}</span>
              <span className="text-xs text-[#5c6494] ml-2">per hour</span>
            </div>
          </div>
        </Tabs.Content>

        {/* Runtime tab */}
        <Tabs.Content value="runtime" className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Cpu, label: 'CPU', value: `${data.cpu} vCPU` },
              { icon: MemoryStick, label: 'Memory', value: `${data.memoryGb} GB` },
              { icon: HardDrive, label: 'Disk', value: `${data.diskGb} GB` },
              { icon: Globe, label: 'Regions', value: String(data.regions) },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex flex-col gap-1 px-3 py-2.5 rounded-lg bg-[#22263a] border border-[#2d3150]"
              >
                <div className="flex items-center gap-1.5 text-[#5c6494]">
                  <Icon className="w-3 h-3" />
                  <span className="text-[10px] uppercase tracking-wider font-medium">{label}</span>
                </div>
                <span className="text-sm font-semibold text-white font-mono">{value}</span>
              </div>
            ))}
          </div>

          {/* Status section */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#5c6494] uppercase tracking-wider">Status</label>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#22263a] border border-[#2d3150]">
              <span className={cn('w-2 h-2 rounded-full', statusCfg.dot)} />
              <span className={cn('text-sm font-medium', statusCfg.badge.includes('green') ? 'text-green-400' : statusCfg.badge.includes('orange') ? 'text-orange-400' : 'text-red-400')}>
                {statusCfg.label}
              </span>
            </div>
          </div>

          {/* Service type */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#5c6494] uppercase tracking-wider">Service Type</label>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#22263a] border border-[#2d3150]">
              <Database className="w-3.5 h-3.5 text-[#5c6494]" />
              <span className="text-sm text-white capitalize">{data.serviceType}</span>
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
