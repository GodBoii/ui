import { ToolCall } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <ToolCall
        duration={1.4}
        input={{ query: 'dotm4x ui chat components', limit: 3 }}
        name="search_web"
        output={{ results: [{ title: 'dotm4x/ui', url: 'https://ui.dotm4x.com' }] }}
        status="complete"
      />
    </div>
  )
}
