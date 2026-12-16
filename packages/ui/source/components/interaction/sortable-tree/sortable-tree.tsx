import { LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { type ReactElement, type ReactNode, useId, useState } from 'react'

import { springLayout } from '../../../styles/motion.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { Inline } from '../../layout/inline/index.js'
import { Stack } from '../../layout/stack/index.js'
import { DragDrop } from '../drag-drop/index.js'
import { DropIndicator } from '../drop-indicator/index.js'

import './sortable-tree.css'

export interface SortableNode {
  /** Unique across the tree. */
  id: string
  /** Name for the handle. */
  label: string
  /** A branch accepts children even when empty. Omit for a leaf. */
  children?: readonly SortableNode[] | undefined
  /** Lock this row against pickup and nesting. */
  disabled?: boolean | undefined
}

export interface SortableTreeProps {
  /** Name of the root destination. */
  label: string
  /** Hierarchy in display order. */
  value: readonly SortableNode[]
  /** Updated hierarchy on release. */
  onValueChange: (nodes: SortableNode[]) => void
  /** Content beside the grip. */
  children?: (node: SortableNode) => ReactNode
  /** Additional tree class. */
  className?: string | undefined
  /** Lock all rows. */
  disabled?: boolean | undefined
}

function find(nodes: readonly SortableNode[], id: string): SortableNode | undefined {
  for (const node of nodes) {
    if (node.id === id) return node
    const child = node.children && find(node.children, id)
    if (child) return child
  }

  return undefined
}

export function SortableTree({
  value,
  label,
  onValueChange,
  children,
  className,
  disabled,
}: SortableTreeProps): ReactElement {
  const groupId = useId()
  const reducedMotion = useReducedMotion()
  const transition = reducedMotion ? { duration: 0 } : springLayout
  const [over, setOver] = useState<string | null>(null)
  function rows(
    nodes: readonly SortableNode[],
    parent?: SortableNode,
    ancestors: readonly string[] = [],
  ): ReactElement {
    const end = parent ? `in:${parent.id}` : 'root'
    function allowed(id: string): boolean {
      return !disabled && !parent?.disabled && !ancestors.includes(id)
    }

    return (
      <Stack
        gap={1}
        render={<ul />}
        className={classNames('m4x-sortable-tree', !parent && className)}
        aria-label={parent?.label ?? label}
      >
        {nodes.map((node) => (
          <motion.li
            key={node.id}
            layout={reducedMotion ? false : 'position'}
            {...(!reducedMotion && { layoutId: node.id })}
            transition={transition}
          >
            <DragDrop.Droppable
              label={node.label}
              id={`before:${node.id}`}
              accepts={(s) => s.id !== node.id && allowed(s.id)}
              className="m4x-sortable-tree__row"
            >
              <DragDrop.Draggable
                id={node.id}
                label={node.label}
                disabled={disabled === true || node.disabled}
              >
                <Inline wrap={false}>
                  <DragDrop.Handle />
                  {children ? children(node) : node.label}
                </Inline>
              </DragDrop.Draggable>
              {over === `before:${node.id}` && <DropIndicator />}
            </DragDrop.Droppable>
            {node.children && rows(node.children, node, [...ancestors, node.id])}
          </motion.li>
        ))}
        <motion.li layout={reducedMotion ? false : 'position'} transition={transition}>
          <DragDrop.Droppable
            id={end}
            label={parent?.label ?? label}
            accepts={(s) => allowed(s.id)}
            className="m4x-sortable-tree__end"
          >
            {over === end && <DropIndicator />}
          </DragDrop.Droppable>
        </motion.li>
      </Stack>
    )
  }

  return (
    <DragDrop.Root
      onTargetChange={setOver}
      onDrop={({ source, target }) => {
        const moving = find(value, source.id)
        if (!moving || moving.disabled || disabled) return
        const update = (nodes: readonly SortableNode[], parent?: SortableNode): SortableNode[] => {
          const result: SortableNode[] = []
          for (const node of nodes) {
            if (node === moving) continue
            if (target === `before:${node.id}`) result.push(moving)
            result.push(node.children ? { ...node, children: update(node.children, node) } : node)
          }

          if (target === (parent ? `in:${parent.id}` : 'root')) result.push(moving)
          return result
        }

        const next = update(value)
        if (find(next, source.id)) onValueChange(next)
      }}
    >
      <LayoutGroup id={groupId}>{rows(value)}</LayoutGroup>
    </DragDrop.Root>
  )
}
