import { LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { type ReactElement, type ReactNode, useId, useState } from 'react'

import { springLayout } from '../../../styles/motion.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { Grid } from '../../layout/grid/index.js'
import { Inline } from '../../layout/inline/index.js'
import { Stack } from '../../layout/stack/index.js'
import { DragDrop } from '../drag-drop/index.js'
import { DropIndicator } from '../drop-indicator/index.js'

import './sortable-group.css'

export interface SortableList {
  /** Stable list identity. */
  id: string
  /** Destination name, also shown above the items. */
  label: string
  /** Unique item IDs across all lists. */
  items: readonly string[]
}

export interface SortableGroupProps {
  /** Ordered lists including empty destinations. */
  value: readonly SortableList[]
  /** Called with a new collection after a transfer. */
  onValueChange: (lists: SortableList[]) => void
  /** Item content beside the grip. */
  children?: (id: string) => ReactNode
  /** Human-readable item names. */
  getLabel?: (id: string) => string
  /** Reject transfers into a list. */
  accepts?: (item: string, list: string) => boolean
  /** Number of columns inside each list. */
  columns?: number | undefined
  /** Disable all transfers. */
  disabled?: boolean | undefined
  /** Additional class for the group. */
  className?: string | undefined
}

/** Reorder within one list or move between lists. */
export function SortableGroup({
  value,
  onValueChange,
  getLabel = (id) => id,
  children,
  accepts,
  disabled,
  columns = 1,
  className,
}: SortableGroupProps): ReactElement {
  const groupId = useId()
  const reducedMotion = useReducedMotion()
  const transition = reducedMotion ? { duration: 0 } : springLayout
  const [over, setOver] = useState<string | null>(null)
  return (
    <DragDrop.Root
      onTargetChange={setOver}
      onDrop={({ source, target }) => {
        const list = value.find(
          (entry) =>
            `list:${entry.id}` === target || entry.items.some((id) => `item:${id}` === target),
        )
        if (
          !list ||
          !value.some((entry) => entry.items.includes(source.id)) ||
          accepts?.(source.id, list.id) === false
        )
          return
        const next = value.map((entry) => {
          const items = entry.items.filter((id) => id !== source.id)
          if (entry === list) {
            const index = items.findIndex((id) => `item:${id}` === target)
            items.splice(index < 0 ? items.length : index, 0, source.id)
          }

          return { ...entry, items }
        })
        onValueChange(next)
      }}
    >
      <LayoutGroup id={groupId}>
        <Grid className={classNames('m4x-sortable-group', className)} minItemWidth="12rem" gap={3}>
          {value.map((list) => (
            <Stack key={list.id} gap={2}>
              {list.label}
              <Grid columns={columns} gap={2}>
                {list.items.map((id) => (
                  <motion.div
                    key={id}
                    layout={reducedMotion ? false : 'position'}
                    {...(!reducedMotion && { layoutId: id })}
                    transition={transition}
                  >
                    <DragDrop.Droppable
                      id={`item:${id}`}
                      label={getLabel(id)}
                      className="m4x-sortable-group__slot"
                      accepts={(source) =>
                        source.id !== id && accepts?.(source.id, list.id) !== false
                      }
                    >
                      <DragDrop.Draggable id={id} label={getLabel(id)} disabled={disabled}>
                        <Inline wrap={false} className="m4x-sortable-group__item">
                          <DragDrop.Handle />
                          {children ? children(id) : getLabel(id)}
                        </Inline>
                      </DragDrop.Draggable>
                      {over === `item:${id}` && (
                        <DropIndicator edge={columns > 1 ? 'start' : 'top'} />
                      )}
                    </DragDrop.Droppable>
                  </motion.div>
                ))}
              </Grid>
              <motion.div layout={reducedMotion ? false : 'position'} transition={transition}>
                <DragDrop.Droppable
                  id={`list:${list.id}`}
                  label={list.label}
                  className="m4x-sortable-group__end"
                  accepts={(source) => accepts?.(source.id, list.id) !== false}
                >
                  {over === `list:${list.id}` && <DropIndicator />}
                </DragDrop.Droppable>
              </motion.div>
            </Stack>
          ))}
        </Grid>
      </LayoutGroup>
    </DragDrop.Root>
  )
}
