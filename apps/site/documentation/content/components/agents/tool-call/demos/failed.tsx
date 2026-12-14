import { ToolCall } from '@dotm4x/ui'

export default function Failed() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <ToolCall
        error="The request timed out after 30 seconds."
        input={{ url: 'https://example.com/slow' }}
        name="fetch_url"
        status="error"
      />
    </div>
  )
}
