'use client'

import {
  type FocusEvent,
  forwardRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { Highlight } from '../../effects/highlight/highlight.js'
import { measureTarget } from '../../effects/highlight/use-animated-highlight.js'
import { useHighlightTarget } from '../../effects/highlight/use-highlight-target.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { isRightToLeft } from '../../internal/helpers/is-right-to-left.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { CurrentRail } from '../../internal/primitives/current-rail/current-rail.js'
import {
  DragOverlay,
  useDragOverlay,
  usePointerDrag,
} from '../../internal/primitives/drag/index.js'

import {
  treeContext,
  type TreeContextValue,
  treeHighlightContext,
  type TreeSelectionModifiers,
} from './context.js'
import {
  findFirstId,
  findNode,
  getAncestorIds,
  getDescendantIds,
  getNodeText,
  isNoopTreeMove,
  isValidTreeMove,
  moveTreeNode,
} from './helpers/tree.js'
import { messages, type Texts } from './messages.js'
import { TreeItem } from './parts/item.js'
import type { TreeDropPosition, TreeMove, TreeProps } from './types.js'

import '../../internal/styles/visually-hidden.css'
import './tree.css'

interface TreeDragInternal {
  activeId: string
  mode: 'pointer' | 'keyboard'
  overId?: string | undefined
  position?: TreeDropPosition | undefined
  side?: 'before' | 'after' | undefined
}

function scheduleFocus(callback: () => void) {
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(callback)
  } else {
    setTimeout(callback, 0)
  }
}

function getSlotRect(
  container: HTMLElement | null,
  row: HTMLElement | null | undefined,
): { left: number; top: number; width: number; height: number } | null {
  if (!container || !row) {
    return null
  }

  const bounds = measureTarget(container, row)
  if (!bounds) {
    return null
  }

  const box = container.getBoundingClientRect()
  return {
    left: box.left + bounds.left,
    top: box.top + bounds.top,
    width: bounds.width,
    height: bounds.height,
  }
}

function positionText(text: Texts, position: TreeDropPosition): string {
  if (position === 'before') {
    return text.before
  }

  if (position === 'after') {
    return text.after
  }

  return text.inside
}

/**
 * A data-driven tree with disclosure branches, native links, keyboard
 * navigation, typeahead, selection, and moving nodes. It uses the same visual
 * language as `Sidebar`, but can be used anywhere.
 */
export const Tree = forwardRef<HTMLUListElement, TreeProps>(function Tree(
  {
    items,
    activeId,
    expandedIds,
    defaultExpandedIds,
    onExpandedChange,
    autoExpandActive = true,
    compact = false,
    showLines = false,
    selectedIds,
    defaultSelectedIds,
    selectionMode = 'single',
    onSelectionChange,
    onMove,
    canMove,
    onNavigate,
    onAction,
    onCompactBranchClick,
    className,
    dir,
    lang,
    style,
    onFocus,
    onKeyDown,
    onClickCapture,
    onDragStart,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const listRef = useRef<HTMLUListElement | null>(null)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const highlightEnabled = useContext(treeHighlightContext)
  const expandedRef = useRef<string[]>([])
  const lastAutoExpand = useRef<string | null>(null)
  const typeaheadBuffer = useRef('')
  const typeaheadTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const autoExpandTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const selectionEnabled =
    selectedIds !== undefined || defaultSelectedIds !== undefined || onSelectionChange !== undefined
  const moveEnabled = onMove !== undefined

  const [drag, setDrag] = useState<TreeDragInternal | null>(null)
  const dragRef = useRef<TreeDragInternal | null>(null)
  const updateDrag = useCallback((next: TreeDragInternal | null) => {
    dragRef.current = next
    setDrag(next)
  }, [])

  const { handlePointerOver, handlePointerLeave, handleFocusCapture, handleBlurCapture } =
    useHighlightTarget({
      enabled: highlightEnabled && drag === null,
      containerRef: rootRef,
      selector: '.m4x-tree__row',
    })

  const [uncontrolledExpanded, setUncontrolledExpanded] = useState<string[]>(
    () =>
      defaultExpandedIds ?? (autoExpandActive && activeId ? getAncestorIds(items, activeId) : []),
  )
  const expanded = expandedIds ?? uncontrolledExpanded
  const expandedSet = useMemo(() => new Set(expanded), [expanded])
  expandedRef.current = expanded

  const [uncontrolledSelected, setUncontrolledSelected] = useState<string[]>(
    () => defaultSelectedIds ?? [],
  )
  const selectedList = selectedIds ?? uncontrolledSelected
  const selectedSet = useMemo(() => new Set(selectedList), [selectedList])
  const selectedRef = useRef(selectedSet)
  selectedRef.current = selectedSet
  const rangeAnchorRef = useRef<string | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const { start: startPointerSession, consumeClickSuppression } = usePointerDrag()
  const dragOverlay = useDragOverlay()
  const settleTokenRef = useRef(0)
  const [dragWidth, setDragWidth] = useState(0)
  const [previewHtml, setPreviewHtml] = useState('')

  const currentId = useMemo(() => {
    if (!activeId) {
      return undefined
    }

    // The marker follows the active row while it can be seen. Inside a closed branch, it stays on
    // the nearest row that is visible, which is that branch.
    const ancestors = getAncestorIds(items, activeId)
    if (compact) {
      return ancestors[0] ?? activeId
    }

    return ancestors.find((id) => !expandedSet.has(id)) ?? activeId
  }, [activeId, compact, expandedSet, items])

  const [focusId, setFocusId] = useState<string | null>(activeId ?? findFirstId(items) ?? null)
  const firstId = findFirstId(items)
  const tabbableId = focusId ?? activeId ?? firstId

  const setListRef = useCallback(
    (node: HTMLUListElement | null) => {
      listRef.current = node

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref],
  )

  const setExpanded = useCallback(
    (id: string, open: boolean) => {
      const next = new Set(expandedRef.current)

      if (open) {
        next.add(id)
      } else {
        next.delete(id)
      }

      const nextIds = [...next]
      expandedRef.current = nextIds

      if (expandedIds === undefined) {
        setUncontrolledExpanded(nextIds)
      }

      onExpandedChange?.(nextIds)
    },
    [expandedIds, onExpandedChange],
  )

  useEffect(() => {
    if (!autoExpandActive || !activeId) {
      return
    }

    if (lastAutoExpand.current === activeId) {
      return
    }

    lastAutoExpand.current = activeId
    const ancestors = getAncestorIds(items, activeId)

    if (ancestors.length === 0) {
      return
    }

    const next = new Set(expandedRef.current)
    let changed = false

    for (const id of ancestors) {
      if (!next.has(id)) {
        next.add(id)
        changed = true
      }
    }

    if (!changed) {
      return
    }

    const nextIds = [...next]
    expandedRef.current = nextIds

    if (expandedIds === undefined) {
      setUncontrolledExpanded(nextIds)
    }

    onExpandedChange?.(nextIds)
  }, [activeId, autoExpandActive, items, expandedIds, onExpandedChange])

  useEffect(() => {
    if (activeId) {
      setFocusId(activeId)
    }
  }, [activeId])

  useEffect(
    () => () => {
      clearTimeout(typeaheadTimer.current)
      clearTimeout(autoExpandTimerRef.current)
    },
    [],
  )

  const getVisibleRows = useCallback(() => {
    const root = listRef.current

    if (!root) {
      return []
    }

    return Array.from(root.querySelectorAll<HTMLElement>('[data-tree-row]')).filter(
      (row) =>
        !row.closest('[hidden]') &&
        !row.closest('[inert]') &&
        !row.matches(':disabled, [aria-disabled="true"]'),
    )
  }, [])

  const focusRow = useCallback(
    (id: string | undefined) => {
      if (!id) {
        return
      }

      scheduleFocus(() => {
        const row = getVisibleRows().find((candidate) => candidate.dataset.treeId === id)
        row?.focus()
      })
    },
    [getVisibleRows],
  )

  const applySelection = useCallback(
    (next: string[]) => {
      selectedRef.current = new Set(next)

      if (selectedIds === undefined) {
        setUncontrolledSelected(next)
      }

      onSelectionChange?.(next)
    },
    [selectedIds, onSelectionChange],
  )

  const selectNode = useCallback(
    (node: ReturnType<typeof findNode>, modifiers: TreeSelectionModifiers = {}) => {
      if (!selectionEnabled || !node || node.disabled) {
        return
      }

      const label = getNodeText(node)
      const current = selectedRef.current
      const multiple = selectionMode === 'multiple'

      if (multiple && modifiers.shiftKey) {
        const visibleIds = getVisibleRows()
          .map((row) => row.dataset.treeId)
          .filter((id): id is string => Boolean(id))
        const anchor =
          rangeAnchorRef.current && visibleIds.includes(rangeAnchorRef.current)
            ? rangeAnchorRef.current
            : (selectedList[0] ?? node.id)
        const from = visibleIds.indexOf(anchor)
        const to = visibleIds.indexOf(node.id)

        if (from >= 0 && to >= 0) {
          const start = Math.min(from, to)
          const end = Math.max(from, to)
          const next = visibleIds.slice(start, end + 1).filter((id) => {
            const candidate = findNode(items, id)
            return candidate && !candidate.disabled
          })

          applySelection(next)
          setAnnouncement(text.selected(label))
          return
        }
      }

      if (multiple && (modifiers.metaKey || modifiers.ctrlKey)) {
        rangeAnchorRef.current = node.id

        if (current.has(node.id)) {
          applySelection([...current].filter((id) => id !== node.id))
          setAnnouncement(text.deselected(label))
        } else {
          applySelection([...current, node.id])
          setAnnouncement(text.selected(label))
        }

        return
      }

      rangeAnchorRef.current = node.id

      if (current.size === 1 && current.has(node.id)) {
        return
      }

      applySelection([node.id])
      setAnnouncement(text.selected(label))
    },
    [
      applySelection,
      getVisibleRows,
      items,
      selectedList,
      selectedRef,
      selectionEnabled,
      selectionMode,
      text,
    ],
  )

  const canApplyMove = useCallback(
    (move: TreeMove) =>
      isValidTreeMove(items, move) && !isNoopTreeMove(items, move) && (canMove?.(move) ?? true),
    [items, canMove],
  )

  const startPointerDrag = useCallback(
    (node: ReturnType<typeof findNode>, event: ReactPointerEvent<HTMLElement>) => {
      if (!moveEnabled || !node || node.disabled || event.button !== 0) {
        return
      }

      const target = event.target as Element | null
      const interactive = target?.closest(
        'a, button, input, select, textarea, [role="button"], [data-tree-no-drag]',
      )

      if (interactive && interactive !== event.currentTarget) {
        return
      }

      if (dragRef.current?.mode === 'keyboard') {
        updateDrag(null)
      }

      settleTokenRef.current += 1
      setPreviewHtml('')
      clearTimeout(autoExpandTimerRef.current)
      autoExpandTimerRef.current = undefined

      const activeId = node.id
      const label = getNodeText(node)
      const itemElement =
        event.currentTarget instanceof Element
          ? event.currentTarget.closest<HTMLElement>('.m4x-tree__item')
          : null
      const rowRect = event.currentTarget.getBoundingClientRect()
      const itemRect = itemElement?.getBoundingClientRect() ?? rowRect
      const grabOffsetX = event.clientX - rowRect.left
      const grabOffsetY = event.clientY - rowRect.top
      let currentTarget: { overId: string; position: TreeDropPosition } | null = null

      function clearAutoExpand(): void {
        clearTimeout(autoExpandTimerRef.current)
        autoExpandTimerRef.current = undefined
      }

      function scheduleAutoExpand(
        overId: string,
        overNode: NonNullable<ReturnType<typeof findNode>>,
        position: TreeDropPosition,
      ): void {
        clearAutoExpand()

        if (
          position !== 'inside' ||
          compact ||
          !overNode.children?.length ||
          expandedRef.current.includes(overId)
        ) {
          return
        }

        autoExpandTimerRef.current = setTimeout(() => {
          autoExpandTimerRef.current = undefined
          setExpanded(overId, true)
        }, 600)
      }

      startPointerSession(event, {
        context: { activeId, label },
        threshold: 3,
        onActivate: (_context, pointerEvent) => {
          dragOverlay.move(pointerEvent.clientX - grabOffsetX, pointerEvent.clientY - grabOffsetY)
          setDragWidth(itemRect.width)

          if (itemElement) {
            const clone = itemElement.cloneNode(true) as HTMLElement
            clone.removeAttribute('data-dragged')
            clone.removeAttribute('data-highlighted')
            clone.querySelectorAll('[data-dragged], [data-highlighted]').forEach((element) => {
              element.removeAttribute('data-dragged')
              element.removeAttribute('data-highlighted')
            })
            clone.setAttribute('aria-hidden', 'true')
            clone.setAttribute('inert', '')
            setPreviewHtml(clone.outerHTML)
          }

          updateDrag({ activeId, mode: 'pointer' })
          setAnnouncement(text.pickedUp(label))
        },
        onMove: (_context, pointerEvent) => {
          dragOverlay.move(pointerEvent.clientX - grabOffsetX, pointerEvent.clientY - grabOffsetY)
          const root = rootRef.current

          if (!root) {
            return
          }

          const pointerX = pointerEvent.clientX
          const pointerY = pointerEvent.clientY
          const hasPosition = Number.isFinite(pointerX) && Number.isFinite(pointerY)
          let row: HTMLElement | null = null
          let overBox: { top: number; height: number } | null = null

          if (hasPosition) {
            const rootRect = root.getBoundingClientRect()
            if (
              rootRect.width > 0 &&
              rootRect.height > 0 &&
              (pointerX < rootRect.left ||
                pointerX > rootRect.right ||
                pointerY < rootRect.top ||
                pointerY > rootRect.bottom)
            ) {
              if (currentTarget) {
                currentTarget = null
                updateDrag({ activeId, mode: 'pointer' })
                clearAutoExpand()
              }

              return
            }

            let closest = Number.POSITIVE_INFINITY

            for (const candidate of getVisibleRows()) {
              if (candidate.dataset.treeId === activeId || candidate.closest('[data-dragged]')) {
                continue
              }

              const rowRect = candidate.getBoundingClientRect()
              const layout = measureTarget(root, candidate)
              const height = layout && layout.height > 0 ? layout.height : rowRect.height
              if (height <= 0) {
                continue
              }

              const top = layout && layout.height > 0 ? rootRect.top + layout.top : rowRect.top

              const itemRect = candidate
                .closest<HTMLElement>('.m4x-tree__item')
                ?.getBoundingClientRect()
              const hasItemWidth = itemRect !== undefined && itemRect.width > 0
              const left = hasItemWidth ? itemRect.left : rowRect.left
              const right = hasItemWidth ? itemRect.right : rowRect.right

              if (
                pointerX < left ||
                pointerX > right ||
                pointerY < top ||
                pointerY > top + height
              ) {
                continue
              }

              const distance = Math.abs(pointerY - (top + height / 2))
              if (distance < closest) {
                closest = distance
                row = candidate
                overBox = { top, height }
              }
            }
          } else if (pointerEvent.target instanceof Element) {
            row = pointerEvent.target.closest<HTMLElement>('[data-tree-row]') ?? null
          }

          // Over an empty slot or gap: keep the current target until the pointer reaches a row.
          if (!row?.dataset.treeId) {
            return
          }

          const overId = row.dataset.treeId
          const overNode = findNode(items, overId)

          if (!overNode) {
            return
          }

          const ratio =
            overBox && overBox.height > 0
              ? (pointerEvent.clientY - overBox.top) / overBox.height
              : 0.5
          let position: TreeDropPosition

          if (overNode.children && overNode.children.length > 0) {
            if (ratio < 0.25) {
              position = 'before'
            } else if (ratio > 0.75) {
              position = 'after'
            } else {
              position = 'inside'
            }
          } else {
            position = ratio < 0.5 ? 'before' : 'after'
          }

          const move: TreeMove = { activeId, overId, position }

          if (!isValidTreeMove(items, move) || !(canMove?.(move) ?? true)) {
            if (currentTarget) {
              currentTarget = null
              updateDrag({ activeId, mode: 'pointer' })
              clearAutoExpand()
            }

            return
          }

          if (
            !currentTarget ||
            currentTarget.overId !== overId ||
            currentTarget.position !== position
          ) {
            currentTarget = { overId, position }
            updateDrag({ activeId, mode: 'pointer', overId, position })
            setAnnouncement(text.over(getNodeText(overNode), positionText(text, position)))
            scheduleAutoExpand(overId, overNode, position)
          }
        },
        onDrop: () => {
          clearAutoExpand()
          const moveTarget = currentTarget
          const overNode = moveTarget ? findNode(items, moveTarget.overId) : undefined

          if (moveTarget && overNode && canApplyMove({ activeId, ...moveTarget })) {
            onMove({ activeId, ...moveTarget })
            setAnnouncement(
              text.moved(label, getNodeText(overNode), positionText(text, moveTarget.position)),
            )
          } else {
            setAnnouncement(text.cancelled(label))
          }

          const activeRow = Array.from(
            listRef.current?.querySelectorAll<HTMLElement>('[data-tree-row]') ?? [],
          ).find((candidate) => candidate.dataset.treeId === activeId)
          const slot = getSlotRect(rootRef.current, activeRow)
          const finish = () => {
            setPreviewHtml('')
            updateDrag(null)
          }

          if (slot && slot.width > 0 && slot.height > 0) {
            const token = ++settleTokenRef.current
            void dragOverlay
              .settleTo(slot.left, slot.top)
              .then(() => {
                if (settleTokenRef.current === token) {
                  finish()
                }
              })
              .catch(() => undefined)
            return
          }

          finish()
        },
        onCancel: () => {
          clearAutoExpand()
          setAnnouncement(text.cancelled(label))
          const activeRow = Array.from(
            listRef.current?.querySelectorAll<HTMLElement>('[data-tree-row]') ?? [],
          ).find((candidate) => candidate.dataset.treeId === activeId)
          const slot = getSlotRect(rootRef.current, activeRow)
          const finish = () => {
            setPreviewHtml('')
            updateDrag(null)
          }

          if (slot && slot.width > 0 && slot.height > 0) {
            const token = ++settleTokenRef.current
            void dragOverlay
              .settleTo(slot.left, slot.top)
              .then(() => {
                if (settleTokenRef.current === token) {
                  finish()
                }
              })
              .catch(() => undefined)
            return
          }

          finish()
        },
      })
    },
    [
      canApplyMove,
      canMove,
      compact,
      dragOverlay,
      getVisibleRows,
      items,
      moveEnabled,
      onMove,
      setExpanded,
      startPointerSession,
      text,
      updateDrag,
    ],
  )

  const handleKeyboardDragKey = useCallback(
    (
      event: ReactKeyboardEvent<HTMLUListElement>,
      row: HTMLElement,
      rows: HTMLElement[],
    ): boolean => {
      const dragState = dragRef.current

      if (dragState?.mode !== 'keyboard') {
        return false
      }

      const activeNode = findNode(items, dragState.activeId)

      if (!activeNode) {
        updateDrag(null)
        return false
      }

      const activeLabel = getNodeText(activeNode)

      if (event.key === 'Escape') {
        event.preventDefault()
        updateDrag(null)
        setAnnouncement(text.cancelled(activeLabel))
        return true
      }

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()

        if (dragState.overId && dragState.position) {
          const overNode = findNode(items, dragState.overId)
          const move: TreeMove = {
            activeId: dragState.activeId,
            overId: dragState.overId,
            position: dragState.position,
          }

          if (overNode && canApplyMove(move)) {
            onMove?.(move)
            setAnnouncement(
              text.moved(activeLabel, getNodeText(overNode), positionText(text, move.position)),
            )
          }
        }

        updateDrag(null)
        return true
      }

      const descendants = getDescendantIds(activeNode)
      const candidates = rows.filter((candidate) => {
        const id = candidate.dataset.treeId
        return id !== undefined && id !== dragState.activeId && !descendants.has(id)
      })
      const navigationKey =
        event.key === 'ArrowUp' ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowRight'

      if (!navigationKey) {
        return false
      }

      event.preventDefault()

      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        if (!dragState.overId) {
          return true
        }

        const overNode = findNode(items, dragState.overId)

        if (!overNode) {
          return true
        }

        if (event.key === 'ArrowRight') {
          if (overNode.children && overNode.children.length > 0) {
            const move: TreeMove = {
              activeId: dragState.activeId,
              overId: dragState.overId,
              position: 'inside',
            }

            if (canApplyMove(move)) {
              updateDrag({ ...dragState, position: 'inside' })
              setAnnouncement(text.over(getNodeText(overNode), positionText(text, 'inside')))
            }
          }

          return true
        }

        if (dragState.position === 'inside') {
          const side = dragState.side ?? 'after'
          const move: TreeMove = {
            activeId: dragState.activeId,
            overId: dragState.overId,
            position: side,
          }

          if (canApplyMove(move)) {
            updateDrag({ ...dragState, position: side })
            setAnnouncement(text.over(getNodeText(overNode), positionText(text, side)))
          }
        }

        return true
      }

      const direction = event.key === 'ArrowDown' ? 1 : -1
      const side = direction === 1 ? 'after' : 'before'
      let startIndex = dragState.overId
        ? candidates.findIndex((candidate) => candidate.dataset.treeId === dragState.overId) +
          direction
        : -1

      if (!dragState.overId) {
        const activeRowIndex = rows.indexOf(row)

        if (direction === 1) {
          startIndex = candidates.findIndex((candidate) => rows.indexOf(candidate) > activeRowIndex)
        } else {
          for (let candidateIndex = 0; candidateIndex < candidates.length; candidateIndex += 1) {
            const candidate = candidates[candidateIndex]

            if (candidate && rows.indexOf(candidate) < activeRowIndex) {
              startIndex = candidateIndex
            }
          }
        }
      }

      for (
        let candidateIndex = startIndex;
        candidateIndex >= 0 && candidateIndex < candidates.length;
        candidateIndex += direction
      ) {
        const candidate = candidates[candidateIndex]

        if (!candidate) {
          continue
        }

        const overId = candidate.dataset.treeId

        if (!overId) {
          continue
        }

        const move: TreeMove = { activeId: dragState.activeId, overId, position: side }
        const overNode = findNode(items, overId)

        if (overNode && canApplyMove(move)) {
          updateDrag({
            activeId: dragState.activeId,
            mode: 'keyboard',
            overId,
            position: side,
            side,
          })
          setAnnouncement(text.over(getNodeText(overNode), positionText(text, side)))
          return true
        }
      }

      return true
    },
    [canApplyMove, items, onMove, text, updateDrag],
  )

  const handleBlur = useCallback(
    (event: FocusEvent<HTMLDivElement>) => {
      handleBlurCapture(event)
      const dragState = dragRef.current

      if (dragState?.mode === 'keyboard') {
        const next = event.relatedTarget

        if (!(next instanceof Node && rootRef.current?.contains(next))) {
          const node = findNode(items, dragState.activeId)
          updateDrag(null)
          setAnnouncement(text.cancelled(node ? getNodeText(node) : dragState.activeId))
        }
      }
    },
    [handleBlurCapture, items, text, updateDrag],
  )

  const handleFocus = useCallback(
    (event: FocusEvent<HTMLUListElement>) => {
      const row = (event.target as Element).closest<HTMLElement>('[data-tree-row]')

      if (row?.dataset.treeId) {
        setFocusId(row.dataset.treeId)
      }

      onFocus?.(event)
    },
    [onFocus],
  )

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLUListElement>) => {
      onKeyDown?.(event)

      if (event.defaultPrevented) {
        return
      }

      const row = (event.target as Element).closest<HTMLElement>('[data-tree-row]')

      if (!row) {
        return
      }

      const rows = getVisibleRows()

      if (handleKeyboardDragKey(event, row, rows)) {
        return
      }

      if (event.key === ' ') {
        const node = row.dataset.treeId ? findNode(items, row.dataset.treeId) : undefined

        if (node) {
          if (selectionEnabled && !event.altKey) {
            event.preventDefault()
            selectNode(node, event)
            return
          }

          if (moveEnabled && !node.disabled) {
            event.preventDefault()
            updateDrag({ activeId: node.id, mode: 'keyboard' })
            setAnnouncement(text.pickedUp(getNodeText(node)))
            return
          }
        }
      }

      const index = rows.indexOf(row)

      // Right opens and Left closes, and the other way round from right to left.
      const mirrored: { [key: string]: string } = {
        ArrowLeft: 'ArrowRight',
        ArrowRight: 'ArrowLeft',
      }
      const key =
        (isRightToLeft(event.currentTarget) ? mirrored[event.key] : undefined) ?? event.key

      switch (key) {
        case 'ArrowDown':
          event.preventDefault()
          focusRow(rows[Math.min(index + 1, rows.length - 1)]?.dataset.treeId)
          return
        case 'ArrowUp':
          event.preventDefault()
          focusRow(rows[Math.max(index - 1, 0)]?.dataset.treeId)
          return
        case 'Home':
          event.preventDefault()
          focusRow(rows[0]?.dataset.treeId)
          return
        case 'End':
          event.preventDefault()
          focusRow(rows[rows.length - 1]?.dataset.treeId)
          return
        case 'ArrowRight': {
          event.preventDefault()
          const isExpanded = row.getAttribute('aria-expanded')

          if (isExpanded === 'false') {
            row.click()
            return
          }

          if (isExpanded === 'true') {
            const item = row.closest('li')
            const group = item?.querySelector<HTMLElement>('.m4x-tree__group')
            const child = group?.querySelector<HTMLElement>(
              '[data-tree-row]:not([aria-disabled="true"])',
            )
            focusRow(child?.dataset.treeId)
          }

          return
        }

        case 'ArrowLeft': {
          event.preventDefault()
          const isExpanded = row.getAttribute('aria-expanded')

          if (isExpanded === 'true') {
            row.click()
            return
          }

          const item = row.closest('li')
          const parentItem = item?.parentElement?.closest('li')
          const parentRow = parentItem?.querySelector<HTMLElement>('[data-tree-row]')
          focusRow(parentRow?.dataset.treeId)
          return
        }

        default:
          break
      }

      if (
        event.key.length === 1 &&
        event.key !== ' ' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault()
        typeaheadBuffer.current += event.key.toLowerCase()
        clearTimeout(typeaheadTimer.current)
        typeaheadTimer.current = setTimeout(() => {
          typeaheadBuffer.current = ''
        }, 500)

        const ordered = [...rows.slice(index + 1), ...rows.slice(0, index + 1)]
        const match = ordered.find((candidate) =>
          (candidate.dataset.treeText ?? '').toLowerCase().startsWith(typeaheadBuffer.current),
        )

        if (match) {
          focusRow(match.dataset.treeId)
        }
      }
    },
    [
      focusRow,
      getVisibleRows,
      handleKeyboardDragKey,
      items,
      moveEnabled,
      onKeyDown,
      selectNode,
      selectionEnabled,
      text,
      updateDrag,
    ],
  )

  const handleClickCapture = useCallback(
    (event: ReactMouseEvent<HTMLUListElement>) => {
      if (consumeClickSuppression()) {
        event.preventDefault()
        event.stopPropagation()
        return
      }

      onClickCapture?.(event)
    },
    [consumeClickSuppression, onClickCapture],
  )

  const renderedItems = useMemo(() => {
    if (drag?.mode !== 'pointer' || !drag.overId || !drag.position) {
      return items
    }

    const move: TreeMove = {
      activeId: drag.activeId,
      overId: drag.overId,
      position: drag.position,
    }

    if (!isValidTreeMove(items, move) || isNoopTreeMove(items, move)) {
      return items
    }

    return moveTreeNode(items, move)
  }, [drag, items])

  const context = useMemo<TreeContextValue>(
    () => ({
      activeId,
      currentId,
      compact,
      expanded: expandedSet,
      focusId,
      setFocusId,
      setExpanded,
      onNavigate,
      onAction,
      onCompactBranchClick,
      tabbableId,
      selectionEnabled,
      selected: selectedSet,
      selectNode,
      dragEnabled: moveEnabled,
      drag: drag
        ? {
            activeId: drag.activeId,
            overId: drag.overId,
            position: drag.position,
            mode: drag.mode,
          }
        : null,
      startPointerDrag,
    }),
    [
      activeId,
      compact,
      currentId,
      drag,
      expandedSet,
      focusId,
      moveEnabled,
      onNavigate,
      onAction,
      onCompactBranchClick,
      selectNode,
      selectedSet,
      selectionEnabled,
      setExpanded,
      startPointerDrag,
      tabbableId,
    ],
  )

  return (
    <treeContext.Provider value={context}>
      <div
        ref={rootRef}
        className="m4x-tree-root"
        data-tree-dragging={drag ? '' : undefined}
        onPointerOver={handlePointerOver}
        onPointerLeave={handlePointerLeave}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlur}
      >
        <CurrentRail
          className="m4x-tree__rail"
          containerRef={rootRef}
          multiple
          selector=".m4x-tree__row[data-current]:not([data-disabled]):not([data-dragged]), .m4x-tree__row[data-selected]:not([data-disabled]):not([data-dragged])"
        />
        {highlightEnabled ? <Highlight className="m4x-tree__highlight" followTargetShape /> : null}
        <ul
          {...props}
          ref={setListRef}
          className={classNames(
            'm4x-tree',
            compact && 'm4x-tree--compact',
            showLines && 'm4x-tree--lines',
            className,
          )}
          dir={dir}
          lang={lang}
          style={style}
          onClickCapture={handleClickCapture}
          onDragStart={(event) => {
            if (moveEnabled) {
              event.preventDefault()
            }

            onDragStart?.(event)
          }}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
        >
          {renderedItems.map((node) => (
            <TreeItem key={node.id} level={1} node={node} />
          ))}
        </ul>
        <span aria-live="polite" className="m4x-visually-hidden" role="status">
          {announcement}
        </span>
      </div>
      {drag?.mode === 'pointer' && drag.activeId && previewHtml ? (
        <DragOverlay className="m4x-tree__overlay" controller={dragOverlay} open width={dragWidth}>
          <div className="m4x-tree-root">
            <ul
              className={classNames(
                'm4x-tree',
                compact && 'm4x-tree--compact',
                showLines && 'm4x-tree--lines',
                className,
              )}
              dangerouslySetInnerHTML={{ __html: previewHtml }}
              dir={dir}
              lang={lang}
              style={style}
            />
          </div>
        </DragOverlay>
      ) : null}
    </treeContext.Provider>
  )
})
