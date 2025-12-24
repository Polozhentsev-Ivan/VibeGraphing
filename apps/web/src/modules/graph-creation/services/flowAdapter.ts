import { MarkerType } from 'reactflow';
import type { Node, Edge } from 'reactflow';
import type { BaseNode, BaseEdge } from '@shared/types';

export const toReactFlowNodes = (nodes: BaseNode[]): Node[] => {
  return nodes.map((node) => ({
    id: node.id,
    type: 'shape',
    position: node.position || { x: 0, y: 0 },
    data: { 
      label: node.label, 
      shape: node.style?.shape || 'rectangle',
      style: node.style,
      ...node.data 
    },
    style: {
      backgroundColor: node.style?.backgroundColor,
      borderColor: node.style?.borderColor,
      borderWidth: node.style?.borderWidth,
      width: node.style?.width,
      height: node.style?.height,
      color: node.style?.color,
      fontSize: node.style?.fontSize,
    },
    parentId: node.parentId,
  }));
};

export const toReactFlowEdges = (edges: BaseEdge[]): Edge[] => {
  return edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    sourceHandle: edge.sourceHandle,
    targetHandle: edge.targetHandle,
    type: edge.style?.type || 'default', 
    animated: edge.style?.animated,
    label: edge.label,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
    style: {
      stroke: edge.style?.stroke,
      strokeWidth: edge.style?.strokeWidth,
      strokeDasharray: edge.style?.strokeDasharray,
    },
    data: edge.data,
  }));
};

export const fromReactFlowNode = (node: Node): BaseNode => {
  return {
    id: node.id,
    label: node.data?.label || `Node ${node.id}`,
    type: 'default',
    position: node.position,
    parentId: node.parentId,
    data: node.data,
    style: {
      backgroundColor: node.style?.backgroundColor as string,
      borderColor: node.style?.borderColor as string,
      borderWidth: typeof node.style?.borderWidth === 'number' ? node.style.borderWidth : undefined,
      width: node.width || (node.style?.width as number),
      height: node.height || (node.style?.height as number),
      shape: node.data?.shape,
      color: node.style?.color as string,
      fontSize: typeof node.style?.fontSize === 'number' ? node.style.fontSize : undefined,
    }
  };
};

export const fromReactFlowEdge = (edge: Edge): BaseEdge => {
  return {
    id: edge.id,
    source: edge.source,
    target: edge.target,
    sourceHandle: edge.sourceHandle || undefined,
    targetHandle: edge.targetHandle || undefined,
    type: edge.type, 
    label: edge.label as string,
    data: edge.data,
    style: {
      stroke: edge.style?.stroke,
      strokeWidth: typeof edge.style?.strokeWidth === 'number' ? edge.style.strokeWidth : undefined,
      strokeDasharray: edge.style?.strokeDasharray as string,
      animated: edge.animated,
      type: edge.type
    }
  };
};
