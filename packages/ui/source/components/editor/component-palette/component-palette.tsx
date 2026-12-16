import type { ReactElement, ReactNode } from 'react'

import { Button } from '../../actions/button/index.js'
import { Draggable, DragHandle, type DragSource } from '../../interaction/drag-drop/index.js'
import { Inline } from '../../layout/inline/index.js'
import { Stack } from '../../layout/stack/index.js'

export interface ComponentPaletteProps {
  /** Available templates. */
  items: readonly DragSource[]
  /** Insert without dragging. */
  onInsert: (item: DragSource) => void
  /** Custom template preview. */
  children?: (item: DragSource) => ReactNode
  /** Lock all templates. */
  disabled?: boolean | undefined
}

export function ComponentPalette({
  items,
  onInsert,
  children,
  disabled,
}: ComponentPaletteProps): ReactElement {
  return (
    <Stack gap={1}>
      {items.map((item) => (
        <Draggable key={item.id} {...item} disabled={disabled} stationary>
          <Inline wrap={false}>
            <DragHandle />
            <Button
              variant="ghost"
              size="small"
              disabled={disabled}
              onClick={() => {
                onInsert(item)
              }}
            >
              {children ? children(item) : item.label}
            </Button>
          </Inline>
        </Draggable>
      ))}
    </Stack>
  )
}
