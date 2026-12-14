import { Trace } from '@dotm4x/ui'

export default function Statuses() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {(['pending', 'running', 'waiting', 'complete', 'error', 'cancelled'] as const).map(
        (status) => (
          <Trace.Status key={status} showLabel status={status} />
        ),
      )}
    </div>
  )
}
