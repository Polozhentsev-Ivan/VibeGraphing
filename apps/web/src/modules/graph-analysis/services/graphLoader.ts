import type { BaseNode, BaseEdge } from '@shared/types';
import { getLayoutedElements } from '../../graph-creation/services/layout';

export const parseGraphFile = async (file: File): Promise<{ nodes: BaseNode[], edges: BaseEdge[] }> => {
  const text = await file.text();
  
  if (file.name.endsWith('.json')) {
    try {
      const json = JSON.parse(text);
      const nodes = json.nodes || json.graph?.nodes;
      const edges = json.edges || json.graph?.edges;

      if (nodes && Array.isArray(nodes)) {
        // Check if multiple nodes have (0,0) coordinates
        const zeroNodes = nodes.filter((n: any) => 
          !n.position || (n.position.x === 0 && n.position.y === 0)
        );

        // If more than 5 nodes are at (0,0), assume layout is missing/broken and re-layout
        if (zeroNodes.length > 5) {
          console.log('Detected multiple nodes at (0,0), applying auto-layout...');
          
          // Recreate edges map to ensure they exist in the right format
          const validEdges = (edges || []).map((e: any) => ({
             ...e,
             id: e.id || `e-${e.source}-${e.target}-${Math.random().toString(36).substr(2, 9)}`,
             source: e.source, // Ensure source/target are preserved
             target: e.target
          }));

          if (nodes.length > 500) {
             // Simple grid for large graphs
             const columns = Math.ceil(Math.sqrt(nodes.length));
             nodes.forEach((node: any, i: number) => {
               node.position = {
                 x: (i % columns) * 100,
                 y: Math.floor(i / columns) * 100
               };
             });
             return { nodes, edges: validEdges };
          } else {
             // Dagre for smaller graphs
             // IMPORTANT: We must await here if getLayoutedElements was async, 
             // but currently it is synchronous.
             // Also, we need to pass cleaned nodes/edges to avoid reference issues
             const cleanNodes = nodes.map((n: any) => ({...n}));
             return getLayoutedElements(cleanNodes, validEdges);
          }
        }

        return { nodes, edges: edges || [] };
      }
      throw new Error('Invalid JSON format: missing nodes array');
    } catch (e) {
      console.error(e);
      throw new Error('Failed to parse JSON');
    }
  }
  
  const lines = text.split('\n');
  const edges: BaseEdge[] = [];
  const nodeIds = new Set<string>();
  
  lines.forEach((line, index) => {
    const cleanLine = line.split('#')[0].trim();
    if (!cleanLine) return;

    const parts = cleanLine.split(/\s+/);
    if (parts.length >= 2) {
      const source = parts[0];
      const target = parts[1];
      if (source && target && source !== target) {
        edges.push({
          id: `e-${index}`,
          source,
          target,
          type: 'default'
        });
        nodeIds.add(source);
        nodeIds.add(target);
      }
    }
  });
  
  const nodes: BaseNode[] = Array.from(nodeIds).map(id => ({
    id,
    label: id,
    type: 'default',
    position: { x: 0, y: 0 },
    data: { label: id },
    style: {
      shape: 'circle',
      width: 50,
      height: 50,
      backgroundColor: '#e3f2fd',
      borderColor: '#1565c0',
      borderWidth: 1,
      fontSize: 12
    }
  }));
  
  if (nodes.length > 500) {
    console.warn('Graph is large, skipping auto-layout to prevent freeze. Nodes will be stacked.');
    const columns = Math.ceil(Math.sqrt(nodes.length));
    nodes.forEach((node, i) => {
      node.position = {
        x: (i % columns) * 100,
        y: Math.floor(i / columns) * 100
      };
    });
    return { nodes, edges };
  }

  const layouted = getLayoutedElements(nodes, edges);
  return layouted;
};

export const downloadGraph = (nodes: BaseNode[], edges: BaseEdge[], filename: string = 'graph.json') => {
  const data = JSON.stringify({ nodes, edges }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const makeBidirectional = (edges: BaseEdge[]): BaseEdge[] => {
  const newEdges = [...edges];
  const edgeMap = new Set(edges.map(e => `${e.source}->${e.target}`));
  
  edges.forEach(edge => {
    const reverseKey = `${edge.target}->${edge.source}`;
    if (!edgeMap.has(reverseKey)) {
      newEdges.push({
        ...edge,
        id: `${edge.id}_reverse`,
        source: edge.target,
        target: edge.source,
      });
    }
  });
  return newEdges;
};
