import { RunStatus } from '@dotm4x/ui'

export default function Ended() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <RunStatus elapsed={83} status="complete" />
      <RunStatus elapsed={12} status="error" />
      <RunStatus status="waiting">Waiting for you to approve</RunStatus>
    </div>
  )
}
