import { ToolCall } from '@dotm4x/ui'

export default function Running() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <ToolCall defaultOpen input={{ query: 'dotm4x' }} name="search_web" status="running" />
    </div>
  )
}
