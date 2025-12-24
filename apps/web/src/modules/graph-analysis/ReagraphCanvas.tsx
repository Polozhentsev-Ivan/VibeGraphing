import { useMemo } from 'react'
import { GraphCanvas } from 'reagraph'
import useAnalysisStore from './state/analysisStore'
import { useUIStore } from '../../state'
import { toReagraphNodes, toReagraphEdges } from './services/reagraphAdapter'
import styles from './ReagraphCanvas.module.css'

export default function ReagraphCanvas() {
  const { nodes, edges, highlightedNodeIds, highlightedEdgeIds, highlightPath, clearHighlight } = useAnalysisStore()
  const { theme } = useUIStore()

  const graphNodes = useMemo(() => toReagraphNodes(nodes, highlightedNodeIds), [nodes, highlightedNodeIds])
  const graphEdges = useMemo(() => toReagraphEdges(edges, highlightedEdgeIds), [edges, highlightedEdgeIds])

  const canvasBackground = theme === 'light' ? '#ffffff' : '#09090b'
  const nodeColor = theme === 'light' ? '#3b82f6' : '#7CBBF3'
  const labelColor = theme === 'light' ? '#000000' : '#ffffff'

  const handleNodeClick = (node: any) => {
    const connectedEdges = edges.filter(e => e.source === node.id || e.target === node.id)
    const connectedEdgeIds = connectedEdges.map(e => e.id)
    
    const neighborNodeIds = new Set([node.id])
    connectedEdges.forEach(e => {
      neighborNodeIds.add(e.source)
      neighborNodeIds.add(e.target)
    })

    highlightPath(Array.from(neighborNodeIds), connectedEdgeIds)
  }

  const handleCanvasClick = () => {
    clearHighlight()
  }

  return (
    <div className={styles.container}>
      <GraphCanvas
        nodes={graphNodes}
        edges={graphEdges}
        onNodeClick={handleNodeClick}
        onCanvasClick={handleCanvasClick}
        labelType="all"
        theme={{
          canvas: { background: canvasBackground },
          node: { 
            fill: nodeColor, 
            activeFill: '#1DE9AC', 
            opacity: 1, 
            selectedOpacity: 1, 
            inactiveOpacity: 0.1,
            label: { 
              color: labelColor, 
              activeColor: '#1DE9AC',
              stroke: 'transparent'
            } 
          },
          ring: { fill: '#555555', activeFill: '#1DE9AC' },
          edge: { 
            fill: '#555555', 
            activeFill: '#1DE9AC', 
            opacity: 0.5, 
            selectedOpacity: 1, 
            inactiveOpacity: 0.1,
            label: { 
              color: labelColor, 
              activeColor: '#1DE9AC',
              stroke: 'transparent' 
            } 
          },
          arrow: { fill: '#555555', activeFill: '#1DE9AC' },
          lasso: { background: 'rgba(29, 233, 172, 0.1)', border: '#1DE9AC' }
        }}
        animated={true}
        draggable={true}
      />
    </div>
  )
}
