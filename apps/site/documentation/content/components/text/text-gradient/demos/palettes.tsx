import { Stack, TextGradient } from '@dotm4x/ui'

export default function Palettes() {
  return (
    <Stack gap={2} align="center">
      <strong style={{ fontSize: '2rem' }}>
        <TextGradient>Colors of the theme</TextGradient>
      </strong>
      <strong style={{ fontSize: '2rem' }}>
        <TextGradient colors={['#22c55e', '#06b6d4']} speed={2}>
          Two colors, faster
        </TextGradient>
      </strong>
      <strong style={{ fontSize: '2rem' }}>
        <TextGradient colors={['#f97316', '#ef4444', '#a855f7']} speed={0.4}>
          Three colors, slower
        </TextGradient>
      </strong>
    </Stack>
  )
}
