import { Container, Stack, Text } from '@dotm4x/ui'

const sizes = ['small', 'medium', 'large'] as const

export default function Sizes() {
  return (
    <Stack gap={2} style={{ inlineSize: '100%' }}>
      {sizes.map((size) => (
        <Container
          key={size}
          size={size}
          style={{
            border: 'var(--m4x-border-width) dashed var(--m4x-color-border-strong)',
            padding: 'var(--m4x-spacing-2)',
          }}
        >
          <Text tone="muted">{size}</Text>
        </Container>
      ))}
    </Stack>
  )
}
