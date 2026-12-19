import { SectionRail, type SectionRailItem } from '@dotm4x/ui'
import type { ReactElement } from 'react'

const items: readonly SectionRailItem[] = [
  {
    id: 'audit',
    label: 'Audit project',
    description: 'Ran modern-web-guidance legacy-scan across the workspace.',
    meta: '9:48 AM',
  },
  {
    id: 'fixes',
    label: 'Apply IME & CSS fixes',
    description: 'Updated Enter handlers and added sibling-index() with fallback.',
    meta: '9:54 AM',
  },
  {
    id: 'es2023',
    label: 'Upgrade target to ES2023',
    description: 'Enabled native toSorted() and toReversed() across packages.',
    meta: '10:02 AM',
  },
  {
    id: 'rail',
    label: 'Create SectionRail',
    description: 'Built the vertical dot navigator with NavigationMenu-style previews.',
    meta: '10:11 AM',
  },
]

export default function Default(): ReactElement {
  return (
    <div style={{ display: 'flex', minBlockSize: '12rem', alignItems: 'center', padding: '1rem' }}>
      <SectionRail aria-label="Conversation turns" defaultActiveId="es2023" items={items} />
    </div>
  )
}
