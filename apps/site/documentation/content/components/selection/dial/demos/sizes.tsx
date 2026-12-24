import { Dial, Stack } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <Stack style={{ width: 'min(100%, 18rem)' }}>
      <Dial label="Small" size="small" defaultValue={40} showValue />
      <Dial label="Medium" size="medium" defaultValue={40} showValue />
      <Dial label="Large" size="large" defaultValue={40} showValue />
    </Stack>
  )
}
