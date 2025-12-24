import { useCallback, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useChatStore, useGraphStore } from '../../state'
import useAnalysisStore from '../../modules/graph-analysis/state/analysisStore'
import { executeCommands } from '../../modules/chat/services/commandExecutor'

export function useStream() {
  const location = useLocation()
  const isAnalysis = location.pathname.includes('analyze-graph')

  const { 
    setStreaming, 
    appendStreamingMessage, 
    finalizeStreamingMessage
  } = useChatStore()
  
  const graphState = useGraphStore()
  const analysisState = useAnalysisStore()
  
  const nodes = isAnalysis ? analysisState.nodes : graphState.nodes
  const edges = isAnalysis ? analysisState.edges : graphState.edges

  const abortControllerRef = useRef<AbortController | null>(null)

  const stopStream = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
      finalizeStreamingMessage()
    }
  }, [finalizeStreamingMessage])

  const streamResponse = useCallback(async (prompt: string) => {
    setStreaming(true)
    let fullResponse = ''
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    
    abortControllerRef.current = new AbortController()
    
    const graphContext = {
      nodes: nodes.map(n => ({ id: n.id, label: n.label, type: n.type })),
      edges: edges.map(e => ({ id: e.id, source: e.source, target: e.target }))
    }

    try {
      const response = await fetch('/api/llm/stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          graphContext
        }),
        signal: abortControllerRef.current.signal
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      if (!response.body) {
        throw new Error('Response body is empty')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        
        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6)
            if (data === '[DONE]') continue
            
            try {
              const parsed = JSON.parse(data)
              const content = parsed.choices?.[0]?.delta?.content
              if (content) {
                fullResponse += content
                appendStreamingMessage(content)
              }
            } catch (e) {
              console.error('Error parsing SSE data:', e)
            }
          }
        }
      }

      const jsonBlockRegex = /```json\s*([\s\S]*?)\s*```/
      const match = fullResponse.match(jsonBlockRegex)
      
      if (match && match[1]) {
        const jsonString = match[1]
        const result = await executeCommands(jsonString)
        
        if (result.success) {
          console.log(`Executed ${result.count} commands`)
        }
      }

    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('Stream aborted by user')
        appendStreamingMessage(' [Остановлено пользователем]')
      } else {
        console.error('Streaming error:', error)
        appendStreamingMessage('\n[Ошибка: Не удалось получить ответ от сервера]')
      }
    } finally {
      abortControllerRef.current = null
      finalizeStreamingMessage()
    }
  }, [setStreaming, appendStreamingMessage, finalizeStreamingMessage, nodes, edges])

  return {
    streamResponse,
    stopStream
  }
}
