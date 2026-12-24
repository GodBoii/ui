import { SwipeButton } from '@dotm4x/ui'

export default function Variants() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 'min(100%, 20rem)' }}>
      <SwipeButton variant="primary">Primary</SwipeButton>
      <SwipeButton variant="secondary">Secondary</SwipeButton>
      <SwipeButton variant="outline">Outline</SwipeButton>
      <SwipeButton variant="ghost">Ghost</SwipeButton>
      <SwipeButton variant="danger">Delete project</SwipeButton>
    </div>
  )
}
