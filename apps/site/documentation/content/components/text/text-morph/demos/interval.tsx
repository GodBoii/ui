import { Stack, TextMorph } from '@dotm4x/ui'

export default function Interval() {
  return (
    <Stack gap={2} align="center">
      <strong style={{ fontSize: '1.75rem' }}>
        <TextMorph words={['Quick', 'Brisk', 'Rapid']} interval={1000} />
      </strong>
      <strong style={{ fontSize: '1.75rem' }}>
        <TextMorph words={['Slow', 'Easy', 'Gentle']} interval={4000} />
      </strong>
    </Stack>
  )
}
