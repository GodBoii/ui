import { SectionRail, type SectionRailItem } from '@dotm4x/ui'
import type { ReactElement } from 'react'

const items: readonly SectionRailItem[] = [
  { id: 'intro', label: 'Overview', description: 'What SectionRail solves.', meta: '1 min' },
  {
    id: 'api',
    label: 'Props & types',
    description: 'Controlled and uncontrolled usage.',
    meta: '3 min',
  },
  {
    id: 'a11y',
    label: 'Accessibility',
    description: 'Keyboard and reduced motion.',
    meta: '2 min',
  },
]

export default function StartSide(): ReactElement {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
        minBlockSize: '12rem',
        alignItems: 'center',
        padding: '1rem',
      }}
    >
      <SectionRail
        aria-label="Document sections"
        defaultActiveId="api"
        items={items}
        side="start"
      />
    </div>
  )
}
