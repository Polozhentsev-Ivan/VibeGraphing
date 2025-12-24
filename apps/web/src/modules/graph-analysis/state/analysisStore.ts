import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { BaseNode, BaseEdge } from '@shared/types'

interface AnalysisState {
  nodes: BaseNode[]
  edges: BaseEdge[]
  highlightedNodeIds: string[]
  highlightedEdgeIds: string[]
  
  setNodes: (nodes: BaseNode[]) => void
  setEdges: (edges: BaseEdge[]) => void
  addNode: (node: BaseNode) => void
  addEdge: (edge: BaseEdge) => void
  highlightPath: (nodeIds: string[], edgeIds?: string[]) => void
  clearHighlight: () => void
}

export const useAnalysisStore = create<AnalysisState>()(
  immer((set) => ({
    nodes: [
      { id: '1', label: 'Node 1', type: 'default', position: { x: 0, y: 0 } },
      { id: '2', label: 'Node 2', type: 'default', position: { x: 100, y: 100 } },
      { id: '3', label: 'Node 3', type: 'default', position: { x: -100, y: 100 } },
      { id: '4', label: 'Node 4', type: 'default', position: { x: 0, y: 200 } },
      { id: '5', label: 'Node 5', type: 'default', position: { x: 0, y: -100 } },
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2' },
      { id: 'e1-3', source: '1', target: '3' },
      { id: 'e2-4', source: '2', target: '4' },
      { id: 'e3-4', source: '3', target: '4' },
      { id: 'e1-5', source: '1', target: '5' },
    ],
    highlightedNodeIds: [],
    highlightedEdgeIds: [],

    setNodes: (nodes) =>
      set((state) => {
        state.nodes = nodes
      }),

    setEdges: (edges) =>
      set((state) => {
        state.edges = edges
      }),
      
    addNode: (node) => 
      set((state) => {
        state.nodes.push(node)
      }),
      
    addEdge: (edge) =>
      set((state) => {
        state.edges.push(edge)
      }),

    highlightPath: (nodeIds, edgeIds = []) =>
      set((state) => {
        state.highlightedNodeIds = nodeIds
        state.highlightedEdgeIds = edgeIds
      }),
      
    clearHighlight: () =>
      set((state) => {
        state.highlightedNodeIds = []
        state.highlightedEdgeIds = []
      })
  }))
)

export default useAnalysisStore
