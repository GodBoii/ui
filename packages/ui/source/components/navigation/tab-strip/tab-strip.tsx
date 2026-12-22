import { PreviewCard } from '@base-ui/react/preview-card'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { Reorder } from 'motion/react'
import type { ForwardRefExoticComponent, RefAttributes } from 'react'
import { forwardRef, useId, useRef, useState } from 'react'

import { Plus } from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { ContextMenu } from '../../overlays/context-menu/context-menu.js'

import { tabStripContext, type TabStripPreviewPayload, type TabStripState } from './context.js'
import { arrange } from './helpers/arrange.js'
import { messages } from './messages.js'
import { TabPreview } from './parts/tab-preview.js'
import { TabStripTab } from './parts/tab.js'
import type { TabStripGroup, TabStripGroupColor, TabStripProps } from './types.js'

import '../../internal/styles/visually-hidden.css'
import './tab-strip.css'

export type { TabStripGroup, TabStripGroupColor, TabStripProps, TabStripTabProps } from './types.js'

const groupColors: readonly TabStripGroupColor[] = ['info', 'success', 'warning', 'danger']

function withoutTab(groups: readonly TabStripGroup[], value: string): TabStripGroup[] {
  return groups
    .map((group) => ({ ...group, tabs: group.tabs.filter((tab) => tab !== value) }))
    .filter((group) => group.tabs.length > 0)
}

const TabStripRoot = forwardRef<HTMLDivElement, TabStripProps>(function TabStrip(
  {
    addLabel,
    children,
    className,
    defaultValue,
    groups = [],
    onAdd,
    onClose,
    onGroupsChange,
    onOrderChange,
    onPinnedChange,
    onValueChange,
    order,
    pinned = [],
    value,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const [announcement, setAnnouncement] = useState('')
  const indicator = useId()
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? null)
  const selected = value === undefined ? uncontrolledValue : value
  const bounds = useRef<HTMLDivElement>(null)
  const blockedHover = useRef<string | null>(null)
  const moved = useRef<string | null>(null)
  const [previewHandle] = useState(() => PreviewCard.createHandle<TabStripPreviewPayload>())

  function arranged(
    next: readonly string[],
    nextPinned: readonly string[] = pinned,
    nextGroups: readonly TabStripGroup[] = groups,
  ): string[] {
    return arrange(next, nextPinned, nextGroups)
  }

  function change(nextPinned: string[] | undefined, nextGroups: TabStripGroup[] | undefined): void {
    if (nextPinned) {
      onPinnedChange?.(nextPinned)
    }

    if (nextGroups) {
      onGroupsChange?.(nextGroups)
    }

    onOrderChange(arranged(order, nextPinned, nextGroups))
  }

  const context: TabStripState = {
    blockedHover,
    bounds,
    closable: onClose !== undefined,
    groupable: onGroupsChange !== undefined,
    groups,
    indicator,
    previewHandle,
    moved,
    order,
    pinnable: onPinnedChange !== undefined,
    pinned,
    selected,
    groupOf: (tab) => groups.find((group) => group.tabs.includes(tab)),
    close: (values) => {
      if (values.length > 0) {
        onClose?.(values)
      }
    },
    move(item, label, target) {
      const next = arranged(
        (() => {
          const rest = order.filter((current) => current !== item)
          rest.splice(target, 0, item)

          return rest
        })(),
      )

      if (next.every((current, index) => current === order[index])) {
        return
      }

      moved.current = item
      setAnnouncement(text.moved(label, next.indexOf(item) + 1, next.length))
      onOrderChange(next)
    },
    togglePin(item) {
      if (pinned.includes(item)) {
        change(
          pinned.filter((current) => current !== item),
          undefined,
        )
      } else {
        change([...pinned, item], withoutTab(groups, item))
      }
    },
    addToGroup(item, target) {
      change(
        undefined,
        withoutTab(groups, item).map((group) =>
          group.value === target ? { ...group, tabs: [...group.tabs, item] } : group,
        ),
      )
    },
    newGroup(item) {
      let number = groups.length + 1
      while (groups.some((group) => group.value === `group-${String(number)}`)) {
        number += 1
      }

      change(undefined, [
        ...withoutTab(groups, item),
        {
          color: groupColors[groups.length % groupColors.length] ?? 'info',
          label: text.group,
          tabs: [item],
          value: `group-${String(number)}`,
        },
      ])
    },
    removeFromGroup(item) {
      change(undefined, withoutTab(groups, item))
    },
  }

  return (
    <tabStripContext.Provider value={context}>
      <ContextMenu.Areas>
        <BaseTabs.Root
          {...props}
          ref={ref}
          className={classNames('m4x-tab-strip', className)}
          defaultValue={defaultValue}
          value={value}
          onValueChange={(nextValue: string | null) => {
            setUncontrolledValue(nextValue)
            onValueChange?.(nextValue)
          }}
        >
          <BaseTabs.List activateOnFocus className="m4x-tab-strip__list">
            <Reorder.Group
              ref={bounds}
              as="div"
              axis="x"
              className="m4x-tab-strip__group-list"
              values={[...order]}
              onReorder={(next) => {
                onOrderChange(arranged(next))
              }}
            >
              {children}
            </Reorder.Group>
          </BaseTabs.List>
          {onAdd && (
            <Button
              aria-label={addLabel ?? text.add}
              className="m4x-tab-strip__add"
              size="icon-small"
              variant="ghost"
              onClick={onAdd}
            >
              <Plus aria-hidden="true" />
            </Button>
          )}
          <span className="m4x-visually-hidden" role="status">
            {announcement}
          </span>
        </BaseTabs.Root>
      </ContextMenu.Areas>
      <PreviewCard.Root
        handle={previewHandle}
        onOpenChange={(open, eventDetails) => {
          const openedByPress = eventDetails.reason === 'trigger-press'
          const openedByBlockedHover =
            (eventDetails.reason === 'trigger-hover' || eventDetails.reason === 'trigger-focus') &&
            eventDetails.trigger?.id === blockedHover.current

          const pointerFocus =
            eventDetails.reason === 'trigger-focus' &&
            !eventDetails.trigger?.matches(':focus-visible')

          if (open && (openedByPress || openedByBlockedHover || pointerFocus)) {
            eventDetails.cancel()
          }
        }}
      >
        {({ payload }) => <TabPreview shown={payload} />}
      </PreviewCard.Root>
    </tabStripContext.Provider>
  )
})

/**
 * A row of tabs that people put in order by dragging them, or with Alt and the arrow keys. A tab
 * can have an icon, be pinned, join a group, close alone or with others, and show a preview on
 * hover and a context menu on right click. A button after the tabs creates a new one. The
 * strip does not render the content of the tabs: show it for the selected value.
 */
export interface TabStripComponent extends ForwardRefExoticComponent<
  TabStripProps & RefAttributes<HTMLDivElement>
> {
  /** Renders one tab, which people select, drag, close, and open a menu on. */
  Tab: typeof TabStripTab
}

export const TabStrip: TabStripComponent = Object.assign(TabStripRoot, { Tab: TabStripTab })
