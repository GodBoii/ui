import { SwipeButton } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 'min(100%, 20rem)' }}>
      <SwipeButton size="small">Slide to pay</SwipeButton>
      <SwipeButton size="medium">Slide to pay</SwipeButton>
      <SwipeButton size="large">Slide to pay</SwipeButton>
    </div>
  )
}
