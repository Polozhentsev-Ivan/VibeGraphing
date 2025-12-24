import BaseLayout from '../layouts/BaseLayout'
import WorkbenchLayout from '../layouts/WorkbenchLayout'
import ReagraphCanvas from '../modules/graph-analysis/ReagraphCanvas'
import ChatSidebar from '../modules/chat/ChatSidebar'
import AnalysisToolbar from '../modules/graph-analysis/AnalysisToolbar'

function AnalyzeGraphPage() {
  return (
    <BaseLayout>
      <WorkbenchLayout
        leftPanel={
          <div style={{ position: 'relative', height: '100%' }}>
            <ReagraphCanvas />
            <div style={{ position: 'absolute', top: 16, left: 16 }}>
              <AnalysisToolbar />
            </div>
          </div>
        }
        rightPanel={<ChatSidebar />}
      />
    </BaseLayout>
  )
}

export default AnalyzeGraphPage