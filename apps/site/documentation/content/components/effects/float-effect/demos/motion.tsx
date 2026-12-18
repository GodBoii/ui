import { Card, FloatEffect, Inline } from '@dotm4x/ui'

const motions = [
  { distance: 4, duration: 2, label: 'Small and quick' },
  { distance: 8, duration: 4, label: 'Default' },
  { distance: 16, duration: 6, label: 'Large and slow' },
] as const

export default function Motion() {
  return (
    <Inline gap={6}>
      {motions.map(({ distance, duration, label }) => (
        <FloatEffect key={label} distance={distance} duration={duration}>
          <Card style={{ padding: '1.5rem 2rem' }}>
            <strong>{label}</strong>
          </Card>
        </FloatEffect>
      ))}
    </Inline>
  )
}
