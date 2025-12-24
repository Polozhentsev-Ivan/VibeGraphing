import type { BaseNode, BaseEdge } from '@shared/types';

// Reagraph simplified types
export interface ReagraphNode {
  id: string;
  label?: string;
  data?: any;
  [key: string]: any;
}

export interface ReagraphEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  [key: string]: any;
}

export const toReagraphNodes = (nodes: BaseNode[], highlightedNodeIds: string[] = []): ReagraphNode[] => {
  const hasHighlight = highlightedNodeIds.length > 0;
  const highlightSet = new Set(highlightedNodeIds);

  return nodes.map((node) => {
    const isHighlighted = hasHighlight ? highlightSet.has(node.id) : true;
    const originalColor = node.style?.backgroundColor || '#7CBBF3';
    
    return {
      id: node.id,
      label: node.label,
      data: node.data,
      fill: isHighlighted ? originalColor : '#444444',
      size: node.style?.width ? node.style.width / 2 : undefined,
      icon: node.style?.shape === 'icon' ? node.data?.icon : undefined,
      opacity: isHighlighted ? 1 : 0.05,
      labelVisible: isHighlighted,
      labelResolution: 2,
      ...(node.position ? {
        fx: node.position.x,
        fy: node.position.y,
        fz: 0
      } : {})
    };
  });
};

export const toReagraphEdges = (edges: BaseEdge[], highlightedEdgeIds: string[] = []): ReagraphEdge[] => {
  const hasHighlight = highlightedEdgeIds.length > 0;
  const highlightSet = new Set(highlightedEdgeIds);

  return edges.map((edge) => {
    const isHighlighted = hasHighlight ? highlightSet.has(edge.id) : true;

    return {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.type !== 'default' ? edge.type : undefined,
      size: isHighlighted ? (hasHighlight ? (edge.style?.strokeWidth || 1) * 3 : edge.style?.strokeWidth) : 0.5,
      color: isHighlighted ? (edge.style?.stroke || '#555555') : '#333333',
      opacity: isHighlighted ? 1 : 0.05,
      id_highlighted: isHighlighted
    };
  });
};
