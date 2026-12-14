import { Quote } from '@dotm4x/ui'

export default function Editorial() {
  return (
    <Quote variant="featured" style={{ maxInlineSize: 520 }}>
      <Quote.Text cite="https://example.com/designing-for-clarity">
        Good design is as little design as possible.
      </Quote.Text>
      <Quote.Attribution>
        <Quote.Author>Dieter Rams</Quote.Author>
        <Quote.Source>Weniger, aber besser</Quote.Source>
      </Quote.Attribution>
    </Quote>
  )
}
