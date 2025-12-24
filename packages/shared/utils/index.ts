import { BaseNode, BaseEdge } from '../types'

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9)
}

export const createNode = (
  label: string,
  type: string = 'default',
  position?: { x: number; y: number },
  data?: Record<string, any>
): BaseNode => ({
  id: generateId(),
  label,
  type,
  position: position || { x: 0, y: 0 },
  data: data || {}
})

export const createEdge = (
  source: string,
  target: string,
  type?: string,
  data?: Record<string, any>
): BaseEdge => ({
  id: generateId(),
  source,
  target,
  type: type || 'default',
  data: data || {}
})

export const findNodeById = (nodes: BaseNode[], id: string): BaseNode | undefined => {
  return nodes.find(node => node.id === id)
}

export const findEdgeById = (edges: BaseEdge[], id: string): BaseEdge | undefined => {
  return edges.find(edge => edge.id === id)
}

export const removeNodeById = (nodes: BaseNode[], id: string): BaseNode[] => {
  return nodes.filter(node => node.id !== id)
}

export const removeEdgeById = (edges: BaseEdge[], id: string): BaseEdge[] => {
  return edges.filter(edge => edge.id !== id)
}

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}