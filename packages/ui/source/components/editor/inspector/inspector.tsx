import type { ReactElement, ReactNode } from 'react'

import { Disclosure, type DisclosureProps } from '../../content/disclosure/index.js'
import { Stack, type StackProps } from '../../layout/stack/index.js'

export type InspectorProps = StackProps & {
  /** Show the empty state when selection is absent. */
  selected?: boolean | undefined
  /** Guidance when nothing is selected. */
  empty?: ReactNode
}

export type InspectorSectionProps = DisclosureProps
function Root({ selected = true, empty, children, ...props }: InspectorProps): ReactElement {
  return (
    <Stack render={<aside />} gap={2} {...props}>
      {selected ? children : empty}
    </Stack>
  )
}

function Section({ children, ...props }: InspectorSectionProps): ReactElement {
  return (
    <Disclosure defaultOpen {...props}>
      <Stack gap={3}>{children}</Stack>
    </Disclosure>
  )
}

export interface InspectorComponent {
  /** Panel for editable properties. */
  Root: typeof Root
  /** Independently collapsible property group. */
  Section: typeof Section
}

export const Inspector: InspectorComponent = { Root, Section }
