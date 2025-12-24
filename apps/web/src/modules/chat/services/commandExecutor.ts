import { useGraphStore } from '../../../state'
import useAnalysisStore from '../../graph-analysis/state/analysisStore'
import { getLayoutedElements } from '../../graph-creation/services/layout'

type ActionType = 'ADD_NODE' | 'ADD_EDGE' | 'UPDATE_NODE' | 'UPDATE_EDGE' | 'REMOVE_NODE' | 'REMOVE_EDGE' | 'CLEAR_GRAPH' | 'FIND_PATH' | 'CALCULATE_METRICS' | 'LAYOUT_GRAPH'

interface GraphAction {
  type: ActionType
  payload?: any
}

interface CommandResponse {
  actions: GraphAction[]
}

export const executeCommands = async (jsonString: string) => {
  try {
    const data: CommandResponse = JSON.parse(jsonString)
    const isAnalysis = window.location.pathname.includes('analyze-graph')
    const store = isAnalysis ? useAnalysisStore.getState() : useGraphStore.getState()
    const analysisStore = useAnalysisStore.getState()

    let executedCount = 0

    for (const action of data.actions) {
      switch (action.type) {
        case 'ADD_NODE':
          if (action.payload) {
             const position = {
                x: Math.random() * 400 + 50,
                y: Math.random() * 300 + 50
             }
             store.addNode({
               ...action.payload,
               type: 'shape',
               style: {
                 shape: 'rectangle',
                 backgroundColor: '#ffffff',
                 borderColor: '#777777',
                 borderWidth: 1,
                 width: 100,
                 height: 40,
                 ...action.payload.style
               },
               position: action.payload.position || position
             })
             executedCount++
          }
          break
        
        case 'ADD_EDGE':
          if (action.payload) {
            store.addEdge({
              ...action.payload,
              sourceHandle: action.payload.sourceHandle,
              targetHandle: action.payload.targetHandle
            })
            executedCount++
          }
          break

        case 'UPDATE_NODE':
          if (action.payload && action.payload.id) {
             // @ts-ignore
             if (store.updateNode) {
               // @ts-ignore
               store.updateNode(action.payload.id, action.payload)
               executedCount++
             }
          }
          break

        case 'UPDATE_EDGE':
          if (action.payload && action.payload.id) {
             // @ts-ignore
             if (store.updateEdge) {
               // @ts-ignore
               store.updateEdge(action.payload.id, action.payload)
               executedCount++
             }
          }
          break

        case 'REMOVE_NODE':
          if (action.payload && action.payload.id) {
             // @ts-ignore
             if (store.removeNode) {
               // @ts-ignore
               store.removeNode(action.payload.id)
               executedCount++
             }
          }
          break

        case 'REMOVE_EDGE':
          if (action.payload && action.payload.id) {
             // @ts-ignore
             if (store.removeEdge) {
               // @ts-ignore
               store.removeEdge(action.payload.id)
               executedCount++
             }
          }
          break
          
        case 'CLEAR_GRAPH':
          if (!isAnalysis) {
             // @ts-ignore
             if (store.clearGraph) store.clearGraph()
          }
          executedCount++
          break

        case 'FIND_PATH':
          if (action.payload && isAnalysis) {
            const { source, target } = action.payload
            const { nodes, edges } = analysisStore
            
            // Call backend analysis
            const response = await fetch('/api/analysis/path', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ 
                graph: { nodes, edges }, 
                source, 
                target 
              })
            })
            
            const result = await response.json()
            if (result.path && result.path.length > 0) {
              const pathNodeIds = result.path as string[]
              const pathEdgeIds: string[] = []
              
              for (let i = 0; i < pathNodeIds.length - 1; i++) {
                const start = pathNodeIds[i]
                const end = pathNodeIds[i + 1]
                const edge = edges.find(e => 
                  (e.source === start && e.target === end) ||
                  (e.source === end && e.target === start)
                )
                
                if (edge) {
                  pathEdgeIds.push(edge.id)
                }
              }
              // @ts-ignore
              if (analysisStore.highlightPath) {
                // @ts-ignore
                analysisStore.highlightPath(pathNodeIds, pathEdgeIds)
              }
            }
            executedCount++
          }
          break

        case 'CALCULATE_METRICS':
           executedCount++
           break
           
        case 'LAYOUT_GRAPH':
           // @ts-ignore
           if (store.nodes && store.edges) {
               // @ts-ignore
               const { nodes } = getLayoutedElements(store.nodes, store.edges)
               nodes.forEach((node) => {
                   // @ts-ignore
                   if (store.updateNode) store.updateNode(node.id, { position: node.position })
               })
               executedCount++
           }
           break
      }
    }

    return { success: true, count: executedCount }
  } catch (error) {
    console.error('Failed to execute commands:', error)
    return { success: false, error }
  }
}
