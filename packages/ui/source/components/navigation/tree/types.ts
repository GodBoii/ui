import type { HTMLAttributes, ReactNode } from 'react'

/** A node in a navigation tree. */
export interface TreeNode {
  /** Unique, stable identifier used for state and keyboard focus. */
  id: string
  /** Visible label. */
  label: ReactNode
  /** Optional destination. Leaves with an href render as native links. */
  href?: string | undefined
  /** Optional icon displayed before the label. */
  icon?: ReactNode | undefined
  /** Nested destinations. Presence makes the node a disclosure branch. */
  children?: TreeNode[] | undefined
  /** Content shown at the trailing edge of the row, such as a toggle button. */
  actions?: ReactNode | undefined
  /**
   * Prevents interaction with the node.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Plain text used for typeahead when the label is not a string. */
  textValue?: string | undefined
}

/** Where a moved node lands relative to its drop target. */
export type TreeDropPosition = 'before' | 'after' | 'inside'

/** A requested move of one node relative to another. */
export interface TreeMove {
  /** Id of the node being moved. */
  activeId: string
  /** Id of the node the active node is placed against. */
  overId: string
  /** Whether the node lands before, after, or inside the target. */
  position: TreeDropPosition
}

/** How many nodes a tree can select at once. */
export type TreeSelectionMode = 'single' | 'multiple'

export type TreeProps = Omit<HTMLAttributes<HTMLUListElement>, 'children'> & {
  /** Top-level nodes. */
  items: TreeNode[]
  /** Current destination, matched against `TreeNode.id`. */
  activeId?: string | undefined
  /** Expanded node ids in controlled mode. */
  expandedIds?: string[] | undefined
  /** Initial expanded node ids in uncontrolled mode. */
  defaultExpandedIds?: string[] | undefined
  /** Called whenever a branch is expanded or collapsed. */
  onExpandedChange?: ((ids: string[]) => void) | undefined
  /**
   * Expands the ancestors of `activeId`. Defaults to `true`.
   * @default `true`
   */
  autoExpandActive?: boolean | undefined
  /**
   * Enables tooltips for icon-only presentation. `Sidebar.Tree` sets it from
   * the sidebar's collapsed state.
   * @default `false`
   */
  compact?: boolean | undefined
  /**
   * Shows the connector lines that lead from a branch to its children.
   * @default `false`
   */
  showLines?: boolean | undefined
  /** Selected node ids in controlled mode. Passing any selection prop enables selection. */
  selectedIds?: string[] | undefined
  /** Initial selected node ids in uncontrolled mode. */
  defaultSelectedIds?: string[] | undefined
  /**
   * How many nodes can be selected at once. Defaults to `single`.
   * @default `'single'`
   */
  selectionMode?: TreeSelectionMode | undefined
  /** Called whenever the selection changes. */
  onSelectionChange?: ((ids: string[]) => void) | undefined
  /**
   * Enables moving nodes by dragging a row or with the keyboard. The callback
   * receives the requested move; update `items` yourself, or pass the move to
   * `moveTreeNode`.
   */
  onMove?: ((move: TreeMove) => void) | undefined
  /** Decides whether a move is allowed. */
  canMove?: ((move: TreeMove) => boolean) | undefined
  /** Called when a link destination is activated. */
  onNavigate?: ((node: TreeNode) => void) | undefined
  /** Called when a branch is clicked in compact mode. */
  onCompactBranchClick?: (() => void) | undefined
  /** Called when an action leaf without an href is activated. */
  onAction?: ((node: TreeNode) => void) | undefined
}
