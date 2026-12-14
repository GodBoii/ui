import { Trace } from '@dotm4x/ui'

export default function Chain() {
  return (
    <div style={{ width: 'min(28rem, 100%)' }}>
      <Trace.List aria-label="Run">
        <Trace status="complete">
          <Trace.Trigger meta="0.4s">Read the file</Trace.Trigger>
          <Trace.Content>84 lines</Trace.Content>
        </Trace>
        <Trace status="running">
          <Trace.Trigger>Write the test</Trace.Trigger>
          <Trace.Content>Covering the empty case first.</Trace.Content>
        </Trace>
        <Trace expandable={false}>
          <Trace.Trigger>Run the suite</Trace.Trigger>
        </Trace>
      </Trace.List>
    </div>
  )
}
