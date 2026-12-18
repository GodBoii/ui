import { Card, ClickEffect, Inline } from '@dotm4x/ui'

const styles = [
  { count: 4, label: 'Few', color: undefined },
  { count: 16, label: 'Many', color: undefined },
  { count: 10, label: 'Green', color: '#22c55e' },
] as const

export default function Styles() {
  return (
    <Inline gap={4}>
      {styles.map(({ count, label, color }) => (
        <ClickEffect key={label} count={count} color={color}>
          <Card style={{ padding: '1.5rem 2rem' }}>
            <strong>{label}</strong>
          </Card>
        </ClickEffect>
      ))}
    </Inline>
  )
}
