import type { ReactElement } from 'react'

import { SortableGroup, type SortableGroupProps } from '../sortable-group/index.js'

export type SortableGridProps = Omit<SortableGroupProps, 'accepts' | 'value' | 'onValueChange'> & {
  /** Accessible collection name. */
  label: string
  /** IDs in reading order. */
  value: readonly string[]
  /** New reading order after release. */
  onValueChange: (items: string[]) => void
}

/** Place an item before a cell or at the end of the grid. */
export function SortableGrid({
  label,
  value,
  onValueChange,
  columns = 2,
  ...props
}: SortableGridProps): ReactElement {
  return (
    <SortableGroup
      {...props}
      columns={columns}
      value={[{ id: 'grid', label, items: value }]}
      onValueChange={(lists) => {
        onValueChange([...(lists[0]?.items ?? [])])
      }}
    />
  )
}
