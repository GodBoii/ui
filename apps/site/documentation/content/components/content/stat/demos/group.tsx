import { Stat } from '@dotm4x/ui'

export default function Group() {
  return (
    <Stat.Group>
      <Stat>
        <Stat.Label>Visitors</Stat.Label>
        <Stat.Value value={48210} locale="en-US" />
        <Stat.Change value={0.14} locale="en-US" format={{ style: 'percent' }}>
          vs last week
        </Stat.Change>
        <Stat.Description>Unique, across every page.</Stat.Description>
      </Stat>
      <Stat>
        <Stat.Label>Cancellations</Stat.Label>
        <Stat.Value value={27} />
        <Stat.Change goodWhen="down" value={-0.12} format={{ style: 'percent' }}>
          vs last week
        </Stat.Change>
        <Stat.Description>The lowest in a quarter.</Stat.Description>
      </Stat>
    </Stat.Group>
  )
}
