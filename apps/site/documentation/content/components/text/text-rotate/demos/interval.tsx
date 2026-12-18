import { Paragraph, Stack, TextRotate } from '@dotm4x/ui'

export default function Interval() {
  return (
    <Stack gap={2}>
      <Paragraph style={{ fontSize: '1.25rem' }}>
        Quick, every second: <TextRotate words={['one', 'two', 'three']} interval={1000} />
      </Paragraph>
      <Paragraph style={{ fontSize: '1.25rem' }}>
        Slow, every four: <TextRotate words={['calm', 'steady', 'patient']} interval={4000} />
      </Paragraph>
    </Stack>
  )
}
