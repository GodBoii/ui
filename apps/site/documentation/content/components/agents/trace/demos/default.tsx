import { Trace } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(28rem, 100%)' }}>
      <Trace status="complete">
        <Trace.Trigger meta="1.2s">Read src/header.tsx</Trace.Trigger>
        <Trace.Content>The file has 84 lines and exports one component.</Trace.Content>
      </Trace>
    </div>
  )
}
