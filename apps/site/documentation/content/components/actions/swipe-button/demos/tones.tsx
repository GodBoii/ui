import { SwipeButton } from '@dotm4x/ui'

export default function Tones() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 'min(100%, 20rem)' }}>
      <SwipeButton tone="normal">Slide to pay</SwipeButton>
      <SwipeButton tone="danger">Slide to delete</SwipeButton>
      <SwipeButton tone="success">Slide to validate</SwipeButton>
    </div>
  )
}
