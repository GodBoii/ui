import { Inline, Markdown } from '@dotm4x/ui'

const text = 'Dear Ada,\nthe engine is ready.\nShall we run it?'

export default function Breaks() {
  return (
    <Inline gap={8}>
      <Markdown>{text}</Markdown>
      <Markdown breaks>{text}</Markdown>
    </Inline>
  )
}
