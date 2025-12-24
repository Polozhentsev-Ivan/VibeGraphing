import dagre from 'dagre';
import type { BaseNode, BaseEdge } from '@shared/types';

const nodeWidth = 172;
const nodeHeight = 36;

export const getLayoutedElements = (nodes: BaseNode[], edges: BaseEdge[], direction = 'TB') => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { 
      width: node.style?.width || nodeWidth, 
      height: node.style?.height || nodeHeight 
    });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - (node.style?.width || nodeWidth) / 2,
        y: nodeWithPosition.y - (node.style?.height || nodeHeight) / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};
