import { Approval, Stack } from '@dotm4x/ui'

export default function Decided() {
  return (
    <Stack gap={3} style={{ width: 'min(30rem, 100%)' }}>
      <Approval state="approved" title="Read the .env file?" />
      <Approval state="denied" title="Send the report to the whole team?" />
    </Stack>
  )
}
