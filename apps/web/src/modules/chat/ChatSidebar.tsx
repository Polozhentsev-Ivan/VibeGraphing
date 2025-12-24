import { useState, useRef, useEffect } from 'react'
import { Card, CardHeader, CardContent } from '../../shared/ui'
import { MessageCircle, Send, Bot, User, Trash2, StopCircle } from 'lucide-react'
import { Button } from '../../shared/ui'
import { useChatStore } from '../../state'
import { useStream } from '../../shared/hooks'
import { cn } from '../../shared/utils/cn'
import styles from './ChatSidebar.module.css'

function ChatSidebar() {
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const {
    messages,
    isStreaming,
    streamingMessage,
    addMessage,
    clearMessages,
  } = useChatStore()

  const { streamResponse, stopStream } = useStream()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, streamingMessage])

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: `msg_${Date.now()}`,
      role: 'user' as const,
      content: inputValue,
      timestamp: new Date(),
      sessionId: 'current',
    }

    addMessage(userMessage)
    streamResponse(inputValue)
    setInputValue('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatMessageContent = (content: string) => {
    return content.replace(/```json[\s\S]*?```/g, '').trim()
  }

  return (
    <div className={styles.chatSidebar}>
      <Card className={styles.card}>
        <CardHeader className={styles.header}>
          <div className={styles.title}>
            <MessageCircle size={16} />
            <span>AI Ассистент</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearMessages}
            className={styles.clearButton}
            title="Очистить чат"
          >
            <Trash2 size={16} />
          </Button>
        </CardHeader>
        
        <CardContent className={styles.content}>
          <div className={styles.messagesContainer}>
            <div className={styles.messages}>
              {messages.length === 0 && (
                <div className={cn(styles.message, styles.messageAi)}>
                  <div className={styles.messageHeader}>
                    <Bot size={16} />
                    <span className={styles.author}>AI</span>
                  </div>
                  <div className={styles.messageContent}>
                    <p>Привет! Я ваш AI-ассистент для работы с графами. Чем могу помочь?</p>
                  </div>
                </div>
              )}
              
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={cn(
                    styles.message, 
                    message.role === 'user' ? styles.messageUser : styles.messageAi
                  )}
                >
                  <div className={styles.messageHeader}>
                    {message.role === 'user' ? (
                      <User size={16} />
                    ) : (
                      <Bot size={16} />
                    )}
                    <span className={styles.author}>
                      {message.role === 'user' ? 'Вы' : 'AI'}
                    </span>
                  </div>
                  <div className={styles.messageContent}>
                    <p>{formatMessageContent(message.content)}</p>
                  </div>
                </div>
              ))}
              
              {isStreaming && streamingMessage && (
                <div className={cn(styles.message, styles.messageAi)}>
                  <div className={styles.messageHeader}>
                    <Bot size={16} />
                    <span className={styles.author}>AI</span>
                  </div>
                  <div className={styles.messageContent}>
                    <p>{formatMessageContent(streamingMessage)}</p>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          <div className={styles.inputArea}>
            <div className={styles.inputWrapper}>
              <input 
                type="text" 
                placeholder="Введите сообщение..."
                className={styles.input}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isStreaming}
              />
              
              {isStreaming ? (
                <Button 
                  size="sm" 
                  className={styles.stopButton}
                  onClick={stopStream}
                  title="Остановить генерацию"
                  style={{ backgroundColor: '#ef4444', borderColor: '#ef4444' }}
                >
                  <StopCircle size={16} />
                </Button>
              ) : (
                <Button 
                  size="sm" 
                  className={styles.sendButton}
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                >
                  <Send size={16} />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ChatSidebar
