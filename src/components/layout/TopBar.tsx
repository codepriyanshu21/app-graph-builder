import { useEffect, useRef } from 'react';
import { ChevronUp, MoreHorizontal, Zap, PanelRight, Maximize2, Settings, Rocket, Box, Globe, Search, Plus, ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useApps } from '@/hooks/useApps';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import type { AppItem } from '@/types';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Zap: ({ className }) => <Zap className={className} />,
  Settings: ({ className }) => <Settings className={className} />,
  Rocket: ({ className }) => <Rocket className={className} />,
  Box: ({ className }) => <Box className={className} />,
  Globe: ({ className }) => <Globe className={className} />,
};

function AppDropdown({ apps, isLoading, isError }: { apps?: AppItem[]; isLoading: boolean; isError: boolean }) {
  const [search, setSearch] = useState('');
  const { selectedAppId, setSelectedApp } = useAppStore();

  const filtered = (apps ?? []).filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="absolute top-full left-0 mt-1 w-72 bg-[#1a1d27] border border-[#2d3150] rounded-xl shadow-[0_8px_40px_rgba(0,0,0,0.7)] z-50 overflow-hidden">
      <div className="px-4 pt-4 pb-3">
        <h2 className="text-base font-semibold text-white mb-3">Application</h2>
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0f1117] border border-[#2d3150] focus-within:border-[#3d4470] transition-colors">
            <Search className="w-3.5 h-3.5 text-[#5c6494] flex-shrink-0" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm text-white placeholder-[#5c6494] focus:outline-none min-w-0"
              autoFocus
            />
          </div>
          <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors flex-shrink-0">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-y-auto max-h-64 scrollbar-thin px-2 pb-2">
        {isLoading && (
          <div className="flex items-center gap-2 px-3 py-3 text-[#5c6494]">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Loading...</span>
          </div>
        )}

        {isError && (
          <div className="flex items-center gap-2 px-3 py-3 text-red-400">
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
                isSelected ? 'bg-[#22263a] text-white' : 'text-[#9ba3c8] hover:bg-[#22263a] hover:text-white'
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
          <p className="text-sm text-[#5c6494] px-3 py-3">No apps found</p>
        )}
      </div>
    </div>
  );
}

export function TopBar() {
  const { selectedAppId, isAppListOpen, setAppListOpen, setMobilePanelOpen, isMobilePanelOpen } = useAppStore();
  const { data: apps, isLoading, isError } = useApps();
  const selectedApp = apps?.find((a) => a.id === selectedAppId);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAppListOpen) return;
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAppListOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isAppListOpen, setAppListOpen]);

  return (
    <header className="h-12 bg-[#0f1117] border-b border-[#2d3150] flex items-center px-4 gap-3 flex-shrink-0 z-20 relative">
      {/* Brand logo */}
      <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center flex-shrink-0">
        <span className="text-black font-bold text-lg leading-none">/</span>
      </div>

      {/* App selector with dropdown */}
      <div ref={dropdownRef} className="relative">
        <button
          onClick={() => setAppListOpen(!isAppListOpen)}
          className="flex items-center gap-2 h-8 px-3 rounded-lg bg-[#22263a] border border-[#2d3150] hover:border-[#3d4470] transition-colors"
        >
          <div className="w-5 h-5 rounded-md bg-[#6366f1] flex items-center justify-center flex-shrink-0">
            <Zap className="w-3 h-3 text-white" />
          </div>
          <span className="text-sm text-white max-w-[160px] truncate">
            {selectedApp?.name ?? selectedAppId}
          </span>
          <ChevronUp
            className="w-3.5 h-3.5 text-[#5c6494] transition-transform duration-200"
            style={{ transform: isAppListOpen ? 'rotate(0deg)' : 'rotate(180deg)' }}
          />
          <MoreHorizontal className="w-3.5 h-3.5 text-[#5c6494]" />
        </button>

        {isAppListOpen && (
          <AppDropdown apps={apps} isLoading={isLoading} isError={isError} />
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <button
        className="w-8 h-8 flex items-center justify-center rounded-lg text-[#5c6494] hover:text-white hover:bg-[#22263a] transition-colors"
        title="Fit view"
      >
        <Maximize2 className="w-4 h-4" />
      </button>

      {/* Mobile panel toggle */}
      <button
        onClick={() => setMobilePanelOpen(!isMobilePanelOpen)}
        className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg text-[#5c6494] hover:text-white hover:bg-[#22263a] transition-colors"
        title="Toggle panel"
      >
        <PanelRight className="w-4 h-4" />
      </button>
    </header>
  );
}
