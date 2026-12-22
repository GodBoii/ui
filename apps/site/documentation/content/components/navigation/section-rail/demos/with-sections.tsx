import {
  Heading,
  Inline,
  Paragraph,
  SectionRail,
  type SectionRailItem,
  Stack,
  Text,
} from '@dotm4x/ui'
import { type ReactElement, useState } from 'react'

const sections: readonly (SectionRailItem & { readonly body: string })[] = [
  {
    id: 'brief',
    label: 'Project brief',
    description: 'Goals, scope, and deliverables.',
    meta: 'Step 1',
    body: 'Outline what the team is shipping and how success will be measured before writing code.',
  },
  {
    id: 'design',
    label: 'Design tokens',
    description: 'Shared spacing, color, and motion.',
    meta: 'Step 2',
    body: 'Reuse --m4x-* tokens and existing easing curves so the new surface feels native.',
  },
  {
    id: 'build',
    label: 'Implementation',
    description: 'Accessible markup and tests.',
    meta: 'Step 3',
    body: 'Add keyboard navigation, focus states, and unit tests mirroring the source folder.',
  },
  {
    id: 'ship',
    label: 'Release',
    description: 'Docs, demos, and changelog.',
    meta: 'Step 4',
    body: 'Publish concise documentation with interactive demos and verify everything passes lint.',
  },
]

export default function WithSections(): ReactElement {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? 'brief')
  const current = sections.find((section) => section.id === activeId) ?? sections[0]

  return (
    <Inline
      align="center"
      gap={8}
      justify="between"
      style={{ minBlockSize: '12rem', padding: '1rem' }}
    >
      <Stack gap={1} style={{ maxInlineSize: '28rem' }}>
        <Text size="small" tone="muted">
          {current?.meta}
        </Text>
        <Heading level={4}>{current?.label}</Heading>
        <Paragraph size="small">{current?.body}</Paragraph>
      </Stack>
      <SectionRail
        activeId={activeId}
        aria-label="Guide steps"
        formatCount={(index, total) => `${String(index + 1)} / ${String(total)}`}
        items={sections}
        side="start"
        onSelect={(item) => {
          setActiveId(item.id)
        }}
      />
    </Inline>
  )
}
