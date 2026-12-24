import { HoldButton } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <HoldButton size="small">Hold to pay</HoldButton>
      <HoldButton size="medium">Hold to pay</HoldButton>
      <HoldButton size="large">Hold to pay</HoldButton>
    </div>
  )
}
