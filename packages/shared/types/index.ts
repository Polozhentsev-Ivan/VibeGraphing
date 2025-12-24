export interface NodeStyle {
  backgroundColor?: string
  borderColor?: string
  borderWidth?: number
  width?: number
  height?: number
  shape?: 'rectangle' | 'circle' | 'diamond' | 'triangle' | 'cylinder' | 'round-rectangle' | 'icon'
  color?: string
  fontSize?: number
}

export interface EdgeStyle {
  stroke?: string
  strokeWidth?: number
  strokeDasharray?: string
  animated?: boolean
  type?: string
}

export interface BaseNode {
  id: string
  label: string
  type: string
  data?: Record<string, any>
  position?: {
    x: number
    y: number
  }
  style?: NodeStyle
  parentId?: string
}

export interface BaseEdge {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
  type?: string
  data?: Record<string, any>
  style?: EdgeStyle
  label?: string
}

export interface Graph {
  id: string
  name: string
  nodes: BaseNode[]
  edges: BaseEdge[]
  metadata?: {
    createdAt: Date
    updatedAt: Date
    version: string
  }
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
  sessionId: string
}

export interface Command {
  id: string
  type: 'add_node' | 'remove_node' | 'add_edge' | 'remove_edge' | 'find_path' | 'analyze'
  payload: Record<string, any>
  timestamp: Date
}

export interface GraphSession {
  id: string
  name: string
  graph: Graph
  messages: ChatMessage[]
  commands: Command[]
  createdAt: Date
  updatedAt: Date
}