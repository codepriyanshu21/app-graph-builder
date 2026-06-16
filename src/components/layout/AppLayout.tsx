import { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Loader2, AlertCircle, RefreshCw } from 'lucide-react';

import { ServiceNode } from '@/components/canvas/ServiceNode';
import { NodeInspector } from '@/components/inspector/NodeInspector';
import { AppList } from '@/components/apps/AppList';
import { TopBar } from '@/components/layout/TopBar';
import { LeftRail } from '@/components/layout/LeftRail';
import { useAppStore } from '@/store/useAppStore';
import { useAppGraph } from '@/hooks/useAppGraph';
import type { ServiceNodeData } from '@/types';

const nodeTypes = { serviceNode: ServiceNode };

function Canvas() {
  const selectedAppId = useAppStore((s) => s.selectedAppId);
  const setSelectedNode = useAppStore((s) => s.setSelectedNode);
  const selectedNodeId = useAppStore((s) => s.selectedNodeId);
  const { data: graph, isLoading, isError, error, refetch } = useAppGraph(selectedAppId);

  const [nodes, setNodes, onNodesChange] = useNodesState<Node<ServiceNodeData>>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  useEffect(() => {
    if (graph) {
      setNodes(graph.nodes as Node<ServiceNodeData>[]);
      setEdges(graph.edges);
      setSelectedNode(null);
    }
  }, [graph, setNodes, setEdges, setSelectedNode]);

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => setSelectedNode(node.id),
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => setSelectedNode(null), [setSelectedNode]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeId) {
        setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId));
        setEdges((eds) =>
          eds.filter((ed) => ed.source !== selectedNodeId && ed.target !== selectedNodeId)
        );
        setSelectedNode(null);
      }
    },
    [selectedNodeId, setNodes, setEdges, setSelectedNode]
  );

  const nodesWithSelection = nodes.map((n) => ({ ...n, selected: n.id === selectedNodeId }));

  if (isLoading) {
    return (
      <div className="flex-1 dotted-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          <span className="text-sm text-[#9ba3c8]">Loading graph...</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex-1 dotted-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 max-w-xs text-center">
          <AlertCircle className="w-8 h-8 text-red-400" />
          <span className="text-sm text-red-400">Failed to load graph</span>
          <p className="text-xs text-[#5c6494]">{(error as Error)?.message}</p>
          <button
            onClick={() => void refetch()}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#22263a] hover:bg-[#2a2f45] text-sm text-[#9ba3c8] hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex-1 dotted-bg"
      tabIndex={0}
      onKeyDown={onKeyDown}
      style={{ outline: 'none' }}
    >
      <ReactFlow
        nodes={nodesWithSelection}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={2}
        deleteKeyCode={null}
        style={{ background: 'transparent' }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#2d3150" />
        <Controls showInteractive={false} />
        <MiniMap
          style={{ background: '#1a1d27', border: '1px solid #2d3150', borderRadius: '8px' }}
          nodeColor="#22263a"
          maskColor="rgba(15, 17, 23, 0.7)"
        />
      </ReactFlow>
    </div>
  );
}

function PanelInner() {
  const { selectedNodeId, selectedAppId, activeInspectorTab, setActiveInspectorTab } = useAppStore();
  const { data: graph } = useAppGraph(selectedAppId);
  const selectedNode = graph?.nodes.find((n) => n.id === selectedNodeId);

  if (selectedNodeId && selectedNode) {
    return (
      <NodeInspector
        nodeId={selectedNodeId}
        data={selectedNode.data}
        onDataChange={() => { /* Local canvas state mutation not needed for demo */ }}
        activeTab={activeInspectorTab}
        onTabChange={setActiveInspectorTab}
      />
    );
  }
  return <AppList />;
}

export function AppLayout() {
  const { isMobilePanelOpen, setMobilePanelOpen } = useAppStore();

  return (
    <div className="flex flex-col h-full bg-[#0f1117]">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <LeftRail />
        <Canvas />
        {/* Desktop right panel */}
        <aside className="hidden md:flex flex-col w-72 lg:w-80 bg-[#141720] border-l border-[#2d3150] flex-shrink-0 overflow-hidden">
          <PanelInner />
        </aside>
      </div>

      {/* Mobile drawer */}
      <Dialog.Root open={isMobilePanelOpen} onOpenChange={setMobilePanelOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 z-40 md:hidden" />
          <Dialog.Content
            className="fixed right-0 top-0 h-full w-80 bg-[#141720] border-l border-[#2d3150] z-50 md:hidden flex flex-col shadow-2xl"
            style={{ maxWidth: '90vw' }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#2d3150]">
              <Dialog.Title className="text-sm font-semibold text-white">Panel</Dialog.Title>
              <Dialog.Close asChild>
                <button className="w-6 h-6 flex items-center justify-center rounded-md text-[#5c6494] hover:text-white hover:bg-[#22263a] transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </Dialog.Close>
            </div>
            <div className="flex-1 overflow-hidden flex flex-col">
              <PanelInner />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
