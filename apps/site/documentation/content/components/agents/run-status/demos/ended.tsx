import { RunStatus, Stack } from '@dotm4x/ui'

export default function Ended() {
  return (
    <Stack gap={2}>
      <RunStatus elapsed={83} status="complete" />
      <RunStatus elapsed={12} status="error" />
      <RunStatus status="waiting">Waiting for you to approve</RunStatus>
    </Stack>
  )
}
