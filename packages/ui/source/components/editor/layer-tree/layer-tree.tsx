import type { ReactElement } from 'react'

import { Button } from '../../actions/button/index.js'
import { SortableTree, type SortableTreeProps } from '../../interaction/sortable-tree/index.js'

export type LayerTreeProps = SortableTreeProps & {
  /** Selected layer ID. */
  selected: string | null
  /** Called on activation. */
  onSelectedChange: (id: string) => void
}

/** A selectable hierarchy with a separate grip for reordering. */
export function LayerTree({
  selected,
  onSelectedChange,
  children,
  ...props
}: LayerTreeProps): ReactElement {
  return (
    <SortableTree {...props}>
      {(node) => (
        <Button
          disabled={props.disabled === true || node.disabled}
          aria-pressed={node.id === selected}
          size="small"
          variant={node.id === selected ? 'outline' : 'ghost'}
          onClick={() => {
            onSelectedChange(node.id)
          }}
        >
          {children ? children(node) : node.label}
        </Button>
      )}
    </SortableTree>
  )
}
