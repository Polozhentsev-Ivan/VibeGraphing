import { useRef } from 'react'
import { Button } from '../../shared/ui'
import { Eraser, Upload, Loader2, Download, ArrowLeftRight } from 'lucide-react'
import useAnalysisStore from './state/analysisStore'
import { parseGraphFile, downloadGraph, makeBidirectional } from './services/graphLoader'
import styles from './AnalysisToolbar.module.css'
import { useState } from 'react'

export function AnalysisToolbar() {
  const { clearHighlight, setNodes, setEdges, nodes, edges } = useAnalysisStore()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    try {
      // Small delay to allow UI to update
      await new Promise(resolve => setTimeout(resolve, 100))
      
      const { nodes, edges } = await parseGraphFile(file)
      setNodes(nodes)
      setEdges(edges)
    } catch (error) {
      console.error('Failed to load graph:', error)
      alert('Failed to load graph. Check console for details.')
    } finally {
      setIsLoading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleSaveClick = () => {
    downloadGraph(nodes, edges, 'graph-analysis.json')
  }

  const handleBidirectionalClick = () => {
    const newEdges = makeBidirectional(edges)
    setEdges(newEdges)
  }

  return (
    <div className={styles.toolbar}>
      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        accept=".json,.edges,.txt,.csv,.edgelist" 
        onChange={handleFileChange}
      />

      <Button 
        onClick={handleLoadClick} 
        variant="primary" 
        size="sm"
        leftIcon={isLoading ? <Loader2 size={16} className={styles.spin} /> : <Upload size={16} />}
        disabled={isLoading}
      >
        {isLoading ? 'Загрузка...' : 'Загрузить'}
      </Button>

      <Button 
        onClick={handleSaveClick} 
        variant="outline" 
        size="sm"
        leftIcon={<Download size={16} />}
      >
        Сохранить
      </Button>

      <Button 
        onClick={handleBidirectionalClick} 
        variant="outline" 
        size="sm"
        leftIcon={<ArrowLeftRight size={16} />}
        title="Добавить обратные ребра для всех однонаправленных связей"
      >
        Двусторонний
      </Button>

      <Button 
        onClick={clearHighlight} 
        variant="outline" 
        size="sm"
        leftIcon={<Eraser size={16} />}
      >
        Снять выделение
      </Button>
    </div>
  )
}

export default AnalysisToolbar
