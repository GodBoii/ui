import { HoldButton } from '@dotm4x/ui'

export default function Variants() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
      <HoldButton variant="primary">Primary</HoldButton>
      <HoldButton variant="secondary">Secondary</HoldButton>
      <HoldButton variant="outline">Outline</HoldButton>
      <HoldButton variant="ghost">Ghost</HoldButton>
      <HoldButton variant="danger">Delete project</HoldButton>
    </div>
  )
}
