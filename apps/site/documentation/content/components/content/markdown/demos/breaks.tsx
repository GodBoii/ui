import { Markdown } from '@dotm4x/ui'

const text = 'Dear Ada,\nthe engine is ready.\nShall we run it?'

export default function Breaks() {
  return (
    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
      <Markdown>{text}</Markdown>
      <Markdown breaks>{text}</Markdown>
    </div>
  )
}
