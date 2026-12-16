import { Avatar, Inline, Quote } from '@dotm4x/ui'

export default function Default() {
  return (
    <Quote variant="surface" style={{ maxInlineSize: 520 }}>
      <Quote.Text>
        The interface feels considered at every step. Our team shipped the new workspace in days.
      </Quote.Text>
      <Quote.Attribution>
        <Avatar size="small" aria-label="Maya Chen">
          <Avatar.Fallback>MC</Avatar.Fallback>
        </Avatar>
        <Inline gap={2}>
          <Quote.Author>Maya Chen</Quote.Author>
          <Quote.Detail>Design lead, Northstar</Quote.Detail>
        </Inline>
      </Quote.Attribution>
    </Quote>
  )
}
