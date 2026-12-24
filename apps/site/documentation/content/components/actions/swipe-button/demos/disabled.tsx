import { SwipeButton } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <div style={{ width: 'min(100%, 20rem)' }}>
      <SwipeButton disabled>Slide to pay</SwipeButton>
    </div>
  )
}
