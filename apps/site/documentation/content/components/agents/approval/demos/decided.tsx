import { Approval } from '@dotm4x/ui'

export default function Decided() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 'min(30rem, 100%)' }}>
      <Approval state="approved" title="Read the .env file?" />
      <Approval state="denied" title="Send the report to the whole team?" />
    </div>
  )
}
