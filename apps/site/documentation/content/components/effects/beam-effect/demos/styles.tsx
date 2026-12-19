import { BeamEffect, Inline } from '@dotm4x/ui'

export default function Styles() {
  return (
    <Inline gap={6}>
      <BeamEffect duration={2}>
        <strong style={{ display: 'block', padding: '1.5rem 2rem' }}>Quick</strong>
      </BeamEffect>
      <BeamEffect color="#22c55e" duration={8}>
        <strong style={{ display: 'block', padding: '1.5rem 2rem' }}>Green and slow</strong>
      </BeamEffect>
    </Inline>
  )
}
