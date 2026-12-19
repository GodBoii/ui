import { Avatar, Badge, Inline, Sortable, Text } from '@dotm4x/ui'
import { useState } from 'react'

const people = [
  { name: 'Ana', role: 'Design' },
  { name: 'Luis', role: 'Engineering' },
  { name: 'Marta', role: 'Research' },
]

export default function Rich() {
  const [order, setOrder] = useState(people.map(({ name }) => name))

  return (
    <div style={{ width: '100%' }}>
      <Sortable<string> aria-label="Team" value={order} onValueChange={setOrder}>
        {order.map((name) => {
          const person = people.find((candidate) => candidate.name === name)

          return (
            <Sortable.Item key={name} label={name} value={name}>
              <Inline gap={3} wrap={false} style={{ inlineSize: '100%' }}>
                <Avatar>
                  <Avatar.Fallback>{name.slice(0, 1)}</Avatar.Fallback>
                </Avatar>
                <Text weight="semibold">{name}</Text>
                <Badge variant="secondary">{person?.role}</Badge>
              </Inline>
            </Sortable.Item>
          )
        })}
      </Sortable>
    </div>
  )
}
