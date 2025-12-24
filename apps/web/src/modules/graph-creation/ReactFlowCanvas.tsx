import { useCallback, useMemo, useState, useRef } from 'react'
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap, 
  Panel,
} from 'reactflow'
import type {
  NodeChange,
  EdgeChange,
  Connection,
} from 'reactflow'
import 'reactflow/dist/style.css'
import useGraphStore from '../../state/graphStore'
import useUIStore from '../../state/uiStore'
import { toReactFlowNodes, toReactFlowEdges } from './services/flowAdapter'
import GraphToolbar from './GraphToolbar'
import Sidebar from './components/Sidebar'
import PropertiesPanel from './components/PropertiesPanel'
import ShapeNode from './components/ShapeNode'
import { getLayoutedElements } from './services/layout'
import styles from './ReactFlowCanvas.module.css'
import type { BaseNode, Graph } from '@shared/types'

const nodeTypes = {
  shape: ShapeNode
};

export default function ReactFlowCanvas() {
  const { 
    nodes, 
    edges, 
    addNode, 
    removeNode, 
    updateNode, 
    addEdge, 
    updateEdge,
    removeEdge,
    clearGraph,
    setCurrentGraph 
  } = useGraphStore()
  
  const { setShowGraphExport } = useUIStore()

  const rfNodes = useMemo(() => toReactFlowNodes(nodes), [nodes])
  const rfEdges = useMemo(() => toReactFlowEdges(edges), [edges])

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null)
  
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      changes.forEach((change) => {
        if (change.type === 'position' && change.position) {
            updateNode(change.id, { position: change.position })
        } else if (change.type === 'remove') {
            removeNode(change.id)
            if (selectedNodeId === change.id) setSelectedNodeId(null)
        } else if (change.type === 'select') {
             if (change.selected) {
               setSelectedNodeId(change.id)
               setSelectedEdgeId(null)
             } else {
               if (selectedNodeId === change.id) setSelectedNodeId(null)
             }
        }
      })
    },
    [updateNode, removeNode, selectedNodeId]
  )

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      changes.forEach((change) => {
        if (change.type === 'remove') {
            removeEdge(change.id)
            if (selectedEdgeId === change.id) setSelectedEdgeId(null)
        } else if (change.type === 'select') {
          if (change.selected) {
            setSelectedEdgeId(change.id)
            setSelectedNodeId(null)
          } else {
            if (selectedEdgeId === change.id) setSelectedEdgeId(null)
          }
        }
      })
    },
    [removeEdge, selectedEdgeId]
  )

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return
      const newEdge = {
        id: `e-${Date.now()}`,
        source: connection.source,
        target: connection.target,
        sourceHandle: connection.sourceHandle,
        targetHandle: connection.targetHandle,
        type: 'default'
      }
      // @ts-ignore
      addEdge(newEdge)
    },
    [addEdge]
  )

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowInstance) return;

      const type = event.dataTransfer.getData('application/reactflow');
      const shape = event.dataTransfer.getData('application/reactflow-shape');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: BaseNode = {
        id: `node-${Date.now()}`,
        type: type,
        position,
        label: `Node`,
        style: {
          shape: shape as any,
          width: 100,
          height: 100,
          backgroundColor: '#ffffff',
          borderColor: '#777777',
          borderWidth: 1
        },
        data: { label: `Node`, shape }
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode]
  );

  const handleAddNode = () => {
     addNode({
        id: `node-${Date.now()}`,
        type: 'shape',
        label: `Node`,
        position: { x: Math.random() * 400, y: Math.random() * 400 },
        style: { shape: 'rectangle', width: 100, height: 100 }
     })
  }

  const handleLayout = useCallback(() => {
    const { nodes: layoutedNodes } = getLayoutedElements(nodes, edges);
    layoutedNodes.forEach((node) => {
      updateNode(node.id, { position: node.position });
    });
  }, [nodes, edges, updateNode]);

  const handleDeleteEdge = useCallback((id: string) => {
    removeEdge(id);
    setSelectedEdgeId(null);
  }, [removeEdge]);

  const handleSave = useCallback(() => {
    const graphData = {
      nodes,
      edges,
      metadata: {
        createdAt: new Date().toISOString(),
        version: '1.0.0'
      }
    };
    
    const blob = new Blob([JSON.stringify(graphData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `graph-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [nodes, edges]);

  const handleLoad = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content);
        
        if (parsed.nodes && Array.isArray(parsed.nodes)) {
          // Construct a valid Graph object
          const newGraph: Graph = {
             id: parsed.id || `imported-${Date.now()}`,
             name: parsed.name || 'Imported Graph',
             nodes: parsed.nodes,
             edges: parsed.edges || [],
             metadata: parsed.metadata
          };
          
          setCurrentGraph(newGraph);
        } else {
          alert('Invalid graph file format: missing nodes array');
        }
      } catch (err) {
        console.error('Failed to parse graph file', err);
        alert('Failed to load graph file: invalid JSON');
      }
    };
    reader.readAsText(file);
  }, [setCurrentGraph]);

  const handleExport = useCallback(() => {
    setShowGraphExport(true);
  }, [setShowGraphExport]);

  const selectedNode = useMemo(() => 
    nodes.find(n => n.id === selectedNodeId), 
  [nodes, selectedNodeId])

  const selectedEdge = useMemo(() => 
    edges.find(e => e.id === selectedEdgeId), 
  [edges, selectedEdgeId])

  return (
    <div className={styles.wrapper}>
      <Sidebar />
      
      <div className={styles.canvasContainer} ref={reactFlowWrapper}>
        <ReactFlow
          nodes={rfNodes}
          edges={rfEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />
          <Controls />
          <MiniMap />
          <Panel position="top-left">
            <GraphToolbar 
              onAddNode={handleAddNode} 
              onClear={clearGraph}
              onDeleteSelected={() => {
                if(selectedNodeId) removeNode(selectedNodeId);
                if(selectedEdgeId) removeEdge(selectedEdgeId);
              }}
              hasSelection={!!selectedNodeId || !!selectedEdgeId}
              onLayout={handleLayout}
              onSave={handleSave}
              onLoad={handleLoad}
              onExport={handleExport}
            />
          </Panel>
        </ReactFlow>
      </div>

      <PropertiesPanel 
        selectedNode={selectedNode}
        selectedEdge={selectedEdge}
        onUpdateNode={updateNode}
        onUpdateEdge={updateEdge}
        onDeleteEdge={handleDeleteEdge}
      />
    </div>
  )
}
