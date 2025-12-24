import { z } from 'zod'

export const NodeStyleSchema = z.object({
  backgroundColor: z.string().optional(),
  borderColor: z.string().optional(),
  borderWidth: z.number().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  shape: z.enum(['rectangle', 'circle', 'diamond', 'triangle', 'cylinder', 'round-rectangle']).optional(),
  color: z.string().optional(),
  fontSize: z.number().optional()
})

export const EdgeStyleSchema = z.object({
  stroke: z.string().optional(),
  strokeWidth: z.number().optional(),
  strokeDasharray: z.string().optional(),
  animated: z.boolean().optional(),
  type: z.string().optional()
})

export const BaseNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: z.string(),
  data: z.record(z.string(), z.any()).optional(),
  position: z.object({
    x: z.number(),
    y: z.number()
  }).optional(),
  style: NodeStyleSchema.optional(),
  parentId: z.string().optional()
})

export const BaseEdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  sourceHandle: z.string().optional(),
  targetHandle: z.string().optional(),
  type: z.string().optional(),
  data: z.record(z.string(), z.any()).optional(),
  style: EdgeStyleSchema.optional(),
  label: z.string().optional()
})

export const GraphSchema = z.object({
  id: z.string(),
  name: z.string(),
  nodes: z.array(BaseNodeSchema),
  edges: z.array(BaseEdgeSchema),
  metadata: z.object({
    createdAt: z.date(),
    updatedAt: z.date(),
    version: z.string()
  }).optional()
})

export const ChatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant', 'system']),
  content: z.string(),
  timestamp: z.date(),
  sessionId: z.string()
})

export const CommandSchema = z.object({
  id: z.string(),
  type: z.enum(['add_node', 'remove_node', 'add_edge', 'remove_edge', 'find_path', 'analyze']),
  payload: z.record(z.string(), z.any()),
  timestamp: z.date()
})

export const GraphSessionSchema = z.object({
  id: z.string(),
  name: z.string(),
  graph: GraphSchema,
  messages: z.array(ChatMessageSchema),
  commands: z.array(CommandSchema),
  createdAt: z.date(),
  updatedAt: z.date()
})
