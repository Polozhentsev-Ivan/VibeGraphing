import BaseLayout from '../layouts/BaseLayout'
import WorkbenchLayout from '../layouts/WorkbenchLayout'
import ReactFlowCanvas from '../modules/graph-creation/ReactFlowCanvas'
import ChatSidebar from '../modules/chat/ChatSidebar'

function CreateGraphPage() {
  return (
    <BaseLayout>
      <WorkbenchLayout
        leftPanel={<ReactFlowCanvas />}
        rightPanel={<ChatSidebar />}
      />
    </BaseLayout>
  )
}

export default CreateGraphPage