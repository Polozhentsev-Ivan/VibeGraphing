import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { persist } from 'zustand/middleware'
import type { BaseNode, BaseEdge, Graph } from '../../../../packages/shared/types'

interface GraphState {
  currentGraph: Graph | null
  nodes: BaseNode[]
  edges: BaseEdge[]
  selectedNodes: string[]
  selectedEdges: string[]
  
  setCurrentGraph: (graph: Graph) => void
  addNode: (node: BaseNode) => void
  updateNode: (id: string, updates: Partial<BaseNode>) => void
  removeNode: (id: string) => void
  addEdge: (edge: BaseEdge) => void
  updateEdge: (id: string, updates: Partial<BaseEdge>) => void
  removeEdge: (id: string) => void
  selectNode: (id: string) => void
  selectEdge: (id: string) => void
  clearSelection: () => void
  clearGraph: () => void
}

const useGraphStore = create<GraphState>()(
  persist(
    immer((set) => ({
      currentGraph: null,
      nodes: [],
      edges: [],
      selectedNodes: [],
      selectedEdges: [],

      setCurrentGraph: (graph) =>
        set((state) => {
          state.currentGraph = graph
          state.nodes = graph.nodes
          state.edges = graph.edges
        }),

      addNode: (node) =>
        set((state) => {
          state.nodes.push(node)
        }),

      updateNode: (id, updates) =>
        set((state) => {
          const nodeIndex = state.nodes.findIndex((n: BaseNode) => n.id === id)
          if (nodeIndex !== -1) {
            Object.assign(state.nodes[nodeIndex], updates)
          }
        }),

      removeNode: (id) =>
        set((state) => {
          state.nodes = state.nodes.filter((n: BaseNode) => n.id !== id)
          state.edges = state.edges.filter((e: BaseEdge) => e.source !== id && e.target !== id)
          state.selectedNodes = state.selectedNodes.filter((n) => n !== id)
        }),

      addEdge: (edge) =>
        set((state) => {
          state.edges.push(edge)
        }),

      updateEdge: (id, updates) =>
        set((state) => {
          const edgeIndex = state.edges.findIndex((e: BaseEdge) => e.id === id)
          if (edgeIndex !== -1) {
            Object.assign(state.edges[edgeIndex], updates)
          }
        }),

      removeEdge: (id) =>
        set((state) => {
          state.edges = state.edges.filter((e: BaseEdge) => e.id !== id)
          state.selectedEdges = state.selectedEdges.filter((e) => e !== id)
        }),

      selectNode: (id) =>
        set((state) => {
          if (!state.selectedNodes.includes(id)) {
            state.selectedNodes.push(id)
          }
        }),

      selectEdge: (id) =>
        set((state) => {
          if (!state.selectedEdges.includes(id)) {
            state.selectedEdges.push(id)
          }
        }),

      clearSelection: () =>
        set((state) => {
          state.selectedNodes = []
          state.selectedEdges = []
        }),

      clearGraph: () =>
        set((state) => {
          state.currentGraph = null
          state.nodes = []
          state.edges = []
          state.selectedNodes = []
          state.selectedEdges = []
        }),
    })),
    {
      name: 'graph-storage',
      partialize: (state) => ({
        currentGraph: state.currentGraph,
        nodes: state.nodes,
        edges: state.edges,
      }),
    }
  )
)

export default useGraphStore