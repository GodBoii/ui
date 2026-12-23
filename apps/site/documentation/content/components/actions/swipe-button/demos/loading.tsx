import { SwipeButton } from '@dotm4x/ui'

export default function Loading() {
  return (
    <div style={{ width: 'min(100%, 20rem)' }}>
      <SwipeButton loading>Slide to pay</SwipeButton>
    </div>
  )
}
