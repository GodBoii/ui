import { Badge, MarqueeEffect, Stack, Text } from '@dotm4x/ui'

const labels = ['React', 'TypeScript', 'Accessible', 'Themeable', 'Animated', 'Tested']

export default function Options() {
  return (
    <Stack gap={4} style={{ inlineSize: '100%' }}>
      <Stack gap={1}>
        <Text tone="muted" size="small">
          Reversed
        </Text>
        <MarqueeEffect reverse>
          {labels.map((label) => (
            <Badge key={label}>{label}</Badge>
          ))}
        </MarqueeEffect>
      </Stack>
      <Stack gap={1}>
        <Text tone="muted" size="small">
          Slow, and it keeps going when pointed at
        </Text>
        <MarqueeEffect duration={40} pauseOnHover={false}>
          {labels.map((label) => (
            <Badge key={label} variant="secondary">
              {label}
            </Badge>
          ))}
        </MarqueeEffect>
      </Stack>
    </Stack>
  )
}
