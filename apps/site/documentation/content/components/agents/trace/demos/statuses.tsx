import { Stack, Trace } from '@dotm4x/ui'

export default function Statuses() {
  return (
    <Stack gap={2}>
      {(['pending', 'running', 'waiting', 'complete', 'error', 'cancelled'] as const).map(
        (status) => (
          <Trace.Status key={status} showLabel status={status} />
        ),
      )}
    </Stack>
  )
}
