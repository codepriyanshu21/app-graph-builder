import { create } from 'zustand';
import type { MetricTab } from '@/types';

interface AppState {
  selectedAppId: string;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: string;
  isAppListOpen: boolean;

  setSelectedApp: (appId: string) => void;
  setSelectedNode: (nodeId: string | null) => void;
  setMobilePanelOpen: (open: boolean) => void;
  setActiveInspectorTab: (tab: string) => void;
  setAppListOpen: (open: boolean) => void;
  setNodeMetricTab: (nodeId: string, tab: MetricTab) => void;

  // Per-node metric tab overrides (keyed by nodeId)
  nodeMetricTabs: Record<string, MetricTab>;
}

export const useAppStore = create<AppState>((set) => ({
  selectedAppId: 'supertokens-golang',
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',
  isAppListOpen: false,
  nodeMetricTabs: {},

  setSelectedApp: (appId) =>
    set({ selectedAppId: appId, selectedNodeId: null, isAppListOpen: false }),

  setSelectedNode: (nodeId) => set({ selectedNodeId: nodeId }),

  setMobilePanelOpen: (open) => set({ isMobilePanelOpen: open }),

  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),

  setAppListOpen: (open) => set({ isAppListOpen: open }),

  setNodeMetricTab: (nodeId, tab) =>
    set((state) => ({
      nodeMetricTabs: { ...state.nodeMetricTabs, [nodeId]: tab },
    })),
}));
