import { useState } from 'react';
import { Search, Plus, ChevronRight, Zap, Settings, Rocket, Box, Globe, Loader2, AlertCircle } from 'lucide-react';
import { useApps } from '@/hooks/useApps';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Zap: ({ className }) => <Zap className={className} />,
  Settings: ({ className }) => <Settings className={className} />,
  Rocket: ({ className }) => <Rocket className={className} />,
  Box: ({ className }) => <Box className={className} />,
  Globe: ({ className }) => <Globe className={className} />,
};

export function AppList() {
  const [search, setSearch] = useState('');
  const { data: apps, isLoading, isError } = useApps();
  const { selectedAppId, setSelectedApp } = useAppStore();

  const filtered = (apps ?? []).filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <h2 className="text-base font-semibold text-white mb-3">Application</h2>
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1a1d27] border border-[#2d3150] focus-within:border-[#3d4470] transition-colors">
            <Search className="w-3.5 h-3.5 text-[#5c6494] flex-shrink-0" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm text-white placeholder-[#5c6494] focus:outline-none min-w-0"
            />
          </div>
          <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors flex-shrink-0">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* App list */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-2 pb-2">
        {isLoading && (
          <div className="flex items-center gap-2 px-4 py-3 text-[#5c6494]">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Loading apps...</span>
          </div>
        )}

        {isError && (
          <div className="flex items-center gap-2 px-4 py-3 text-red-400">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">Failed to load apps</span>
          </div>
        )}

        {filtered.map((app) => {
          const Icon = ICON_MAP[app.icon] ?? ICON_MAP['Zap'];
          const isSelected = app.id === selectedAppId;
          return (
            <button
              key={app.id}
              onClick={() => setSelectedApp(app.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-100 text-left',
                isSelected
                  ? 'bg-[#22263a] text-white'
                  : 'text-[#9ba3c8] hover:bg-[#1a1d27] hover:text-white'
              )}
            >
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: app.color }}
              >
                <Icon className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="flex-1 text-sm font-medium truncate">{app.name}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#5c6494] flex-shrink-0" />
            </button>
          );
        })}

        {!isLoading && !isError && filtered.length === 0 && (
          <p className="text-sm text-[#5c6494] px-4 py-3">No apps found</p>
        )}
      </div>
    </div>
  );
}
