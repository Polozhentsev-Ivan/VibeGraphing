import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { persist } from 'zustand/middleware'
import type { ChatMessage, Command } from '../../../../packages/shared/types'

interface ChatState {
  sessionId: string
  messages: ChatMessage[]
  commands: Command[]
  isStreaming: boolean
  streamingMessage: string
  
  setSessionId: (sessionId: string) => void
  addMessage: (message: ChatMessage) => void
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void
  removeMessage: (id: string) => void
  clearMessages: () => void
  
  addCommand: (command: Command) => void
  clearCommands: () => void
  
  setStreaming: (isStreaming: boolean) => void
  setStreamingMessage: (message: string) => void
  appendStreamingMessage: (chunk: string) => void
  finalizeStreamingMessage: () => void
  
  clearSession: () => void
}

const useChatStore = create<ChatState>()(
  persist(
    immer((set) => ({
      sessionId: '',
      messages: [],
      commands: [],
      isStreaming: false,
      streamingMessage: '',

      setSessionId: (sessionId) =>
        set((state) => {
          state.sessionId = sessionId
        }),

      addMessage: (message) =>
        set((state) => {
          state.messages.push(message)
        }),

      updateMessage: (id, updates) =>
        set((state) => {
          const messageIndex = state.messages.findIndex((m: ChatMessage) => m.id === id)
          if (messageIndex !== -1) {
            Object.assign(state.messages[messageIndex], updates)
          }
        }),

      removeMessage: (id) =>
        set((state) => {
          state.messages = state.messages.filter((m: ChatMessage) => m.id !== id)
        }),

      clearMessages: () =>
        set((state) => {
          state.messages = []
        }),

      addCommand: (command) =>
        set((state) => {
          state.commands.push(command)
        }),

      clearCommands: () =>
        set((state) => {
          state.commands = []
        }),

      setStreaming: (isStreaming) =>
        set((state) => {
          state.isStreaming = isStreaming
        }),

      setStreamingMessage: (message) =>
        set((state) => {
          state.streamingMessage = message
        }),

      appendStreamingMessage: (chunk) =>
        set((state) => {
          state.streamingMessage += chunk
        }),

      finalizeStreamingMessage: () =>
        set((state) => {
          if (state.streamingMessage.trim()) {
            const assistantMessage: ChatMessage = {
              id: `msg_${Date.now()}`,
              role: 'assistant',
              content: state.streamingMessage,
              timestamp: new Date(),
              sessionId: state.sessionId,
            }
            state.messages.push(assistantMessage)
          }
          state.streamingMessage = ''
          state.isStreaming = false
        }),

      clearSession: () =>
        set((state) => {
          state.sessionId = ''
          state.messages = []
          state.commands = []
          state.isStreaming = false
          state.streamingMessage = ''
        }),
    })),
    {
      name: 'chat-storage',
      partialize: (state) => ({
        sessionId: state.sessionId,
        messages: state.messages,
        commands: state.commands,
      }),
    }
  )
)

export default useChatStore