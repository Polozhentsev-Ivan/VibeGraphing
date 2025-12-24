import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { persist } from 'zustand/middleware'

interface UIState {
  sidebarOpen: boolean
  leftPanelSize: number
  rightPanelSize: number
  
  theme: 'light' | 'dark'
  
  showSettings: boolean
  showHelp: boolean
  showGraphExport: boolean
  isLoading: boolean
  loadingMessage: string
  
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  setLeftPanelSize: (size: number) => void
  setRightPanelSize: (size: number) => void
  
  setTheme: (theme: 'light' | 'dark') => void
  
  setShowSettings: (show: boolean) => void
  setShowHelp: (show: boolean) => void
  setShowGraphExport: (show: boolean) => void
  
  setLoading: (loading: boolean, message?: string) => void
  
  resetUI: () => void
}

const useUIStore = create<UIState>()(
  persist(
    immer((set) => ({
      sidebarOpen: true,
      leftPanelSize: 50,
      rightPanelSize: 50,
      
      theme: 'light',
      
      showSettings: false,
      showHelp: false,
      showGraphExport: false,
      isLoading: false,
      loadingMessage: '',

      toggleSidebar: () =>
        set((state) => {
          state.sidebarOpen = !state.sidebarOpen
        }),

      setSidebarOpen: (open) =>
        set((state) => {
          state.sidebarOpen = open
        }),

      setLeftPanelSize: (size) =>
        set((state) => {
          state.leftPanelSize = Math.max(10, Math.min(90, size))
        }),

      setRightPanelSize: (size) =>
        set((state) => {
          state.rightPanelSize = Math.max(10, Math.min(90, size))
        }),

      setTheme: (theme) =>
        set((state) => {
          state.theme = theme
        }),

      setShowSettings: (show) =>
        set((state) => {
          state.showSettings = show
        }),

      setShowHelp: (show) =>
        set((state) => {
          state.showHelp = show
        }),

      setShowGraphExport: (show) =>
        set((state) => {
          state.showGraphExport = show
        }),

      setLoading: (loading, message = '') =>
        set((state) => {
          state.isLoading = loading
          state.loadingMessage = message
        }),

      resetUI: () =>
        set((state) => {
          state.sidebarOpen = true
          state.leftPanelSize = 50
          state.rightPanelSize = 50
          state.showSettings = false
          state.showHelp = false
          state.showGraphExport = false
          state.isLoading = false
          state.loadingMessage = ''
        }),
    })),
    {
      name: 'ui-storage',
      partialize: (state) => ({
        sidebarOpen: state.sidebarOpen,
        leftPanelSize: state.leftPanelSize,
        rightPanelSize: state.rightPanelSize,
        theme: state.theme,
      }),
    }
  )
)

export default useUIStore