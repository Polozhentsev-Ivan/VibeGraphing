import type { ReactNode } from 'react'
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels'
import { useUIStore } from '../state'
import styles from './WorkbenchLayout.module.css'

interface WorkbenchLayoutProps {
  leftPanel: ReactNode
  rightPanel: ReactNode
  leftPanelDefaultSize?: number
  rightPanelDefaultSize?: number
}

function WorkbenchLayout({ 
  leftPanel, 
  rightPanel, 
  leftPanelDefaultSize = 70,
  rightPanelDefaultSize = 30 
}: WorkbenchLayoutProps) {
  const { leftPanelSize, rightPanelSize, setLeftPanelSize, setRightPanelSize } = useUIStore()

  const handlePanelResize = (sizes: number[]) => {
    if (sizes.length >= 2) {
      setLeftPanelSize(sizes[0])
      setRightPanelSize(sizes[1])
    }
  }

  return (
    <div className={styles.workbenchLayout}>

      <PanelGroup 
        direction="horizontal" 
        className={styles.panelGroup}
        onLayout={handlePanelResize}
      >
        <Panel 
          defaultSize={leftPanelSize || leftPanelDefaultSize}
          minSize={30}
          className={styles.leftPanel}
        >
          {leftPanel}
        </Panel>
        
        <PanelResizeHandle className={styles.resizeHandle} />
        
        <Panel 
          defaultSize={rightPanelSize || rightPanelDefaultSize}
          minSize={20}
          className={styles.rightPanel}
        >
          {rightPanel}
        </Panel>
      </PanelGroup>
    </div>
  )
}

export default WorkbenchLayout