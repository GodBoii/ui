import { Message, type MessagePart } from '@dotm4x/ui'

const parts: MessagePart[] = [
  { type: 'text', text: 'Here is the report, and the chart that goes with it.' },
  {
    type: 'image',
    alt: 'Bars that grow from January to March',
    src: 'data:image/svg+xml;utf8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27240%27 height=%2796%27%3E%3Crect width=%27240%27 height=%2796%27 fill=%27%23e5e5e5%27/%3E%3Crect x=%2720%27 y=%2760%27 width=%2740%27 height=%2736%27 fill=%27%23525252%27/%3E%3Crect x=%27100%27 y=%2740%27 width=%2740%27 height=%2756%27 fill=%27%23525252%27/%3E%3Crect x=%27180%27 y=%2716%27 width=%2740%27 height=%2780%27 fill=%27%23525252%27/%3E%3C/svg%3E',
  },
  { type: 'file', name: 'report-q1.pdf', href: '#report' },
]

export default function Parts() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Message>
        <Message.Body>
          <Message.Content>
            <Message.Parts parts={parts} />
          </Message.Content>
        </Message.Body>
      </Message>
    </div>
  )
}
