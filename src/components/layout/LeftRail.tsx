import { Github, Database, Layers, Box, Globe, Cpu, Network, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  icon: React.FC<{ className?: string }>;
  label: string;
  active?: boolean;
  color?: string;
}

const NAV_ITEMS: NavItem[] = [
  { icon: Github, label: 'GitHub', color: 'text-[#e8eaf6]' },
  { icon: Database, label: 'Databases', color: 'text-blue-400', active: false },
  { icon: Layers, label: 'Layers', color: 'text-red-500' },
  { icon: Box, label: 'Packages', color: 'text-green-500' },
  { icon: Globe, label: 'Network', color: 'text-[#9ba3c8]' },
  { icon: Cpu, label: 'Compute', color: 'text-yellow-500' },
  { icon: LayoutGrid, label: 'Grid', color: 'text-[#9ba3c8]' },
  { icon: Network, label: 'Topology', color: 'text-[#9ba3c8]', active: true },
];

export function LeftRail() {
  return (
    <nav className="w-12 bg-[#0f1117] border-r border-[#2d3150] flex flex-col items-center py-3 gap-1 flex-shrink-0">
      {NAV_ITEMS.map(({ icon: Icon, label, active, color }) => (
        <button
          key={label}
          title={label}
          className={cn(
            'w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-100',
            active
              ? 'bg-[#22263a] text-white'
              : 'text-[#5c6494] hover:text-[#9ba3c8] hover:bg-[#1a1d27]',
            color && !active && color
          )}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </nav>
  );
}
