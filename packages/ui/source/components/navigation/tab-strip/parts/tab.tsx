import { PreviewCard } from '@base-ui/react/preview-card'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { AnimatePresence, motion, Reorder, useReducedMotion } from 'motion/react'
import {
  forwardRef,
  type KeyboardEvent,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { X } from '../../../../icons/index.js'
import {
  dragReturnInstant,
  dragReturnSpring,
  durationFast,
  springLayout,
} from '../../../../styles/motion.js'
import { Button } from '../../../actions/button/button.js'
import { assertDefined } from '../../../internal/helpers/assert-defined.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { isRightToLeft } from '../../../internal/helpers/is-right-to-left.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { ContextMenu } from '../../../overlays/context-menu/context-menu.js'
import { tabStripContext } from '../context.js'
import { messages } from '../messages.js'
import type { TabStripTabProps } from '../types.js'

import { TabIndicator } from './tab-indicator.js'
import { TabMenu } from './tab-menu.js'

export const TabStripTab = forwardRef<HTMLButtonElement, TabStripTabProps>(function TabStripTab(
  {
    children,
    className,
    disabled = false,
    icon,
    label,
    menu,
    preview,
    onKeyDown,
    type = 'button',
    value,
    ...props
  },
  ref,
) {
  const context = assertDefined(
    useContext(tabStripContext),
    'TabStrip.Tab must be used within TabStrip',
  )
  const text = useMessages(messages)
  const menuId = useId()
  const reduceMotion = useReducedMotion()
  const dragTransition = reduceMotion ? dragReturnInstant : dragReturnSpring
  const tabRef = useRef<HTMLButtonElement | null>(null)
  const [dragging, setDragging] = useState(false)
  const [rtl, setRtl] = useState(false)
  const layoutTransition = reduceMotion ? { duration: 0 } : springLayout
  const pinned = context.pinned.includes(value)
  const group = context.groupOf(value)
  const previous = context.order[context.order.indexOf(value) - 1]
  const first =
    group !== undefined && (previous === undefined || context.groupOf(previous) !== group)
  const hasMenu = context.pinnable || context.groupable || context.closable || menu !== undefined

  useLayoutEffect(() => {
    if (tabRef.current) {
      setRtl(isRightToLeft(tabRef.current))
    }
  }, [])

  // Moving an element can take the focus from it, so the moved tab takes it back.
  useLayoutEffect(() => {
    if (context.moved.current === value) {
      tabRef.current?.focus()
      context.moved.current = null
    }
  })

  function setRef(element: HTMLButtonElement | null): void {
    tabRef.current = element
    if (typeof ref === 'function') {
      ref(element)
    } else if (ref) {
      ref.current = element
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>): void {
    onKeyDown?.(event)

    if (event.defaultPrevented) {
      return
    }

    if (event.key === 'Delete' && context.closable) {
      event.preventDefault()
      context.close([value])

      return
    }

    if (!event.altKey) {
      return
    }

    const from = context.order.indexOf(value)
    const last = context.order.length - 1
    const targets: { [key: string]: number } = {
      ArrowLeft: rtl ? from + 1 : from - 1,
      ArrowRight: rtl ? from - 1 : from + 1,
      Home: 0,
      End: last,
    }
    const target = targets[event.key]

    if (target === undefined) {
      return
    }

    event.preventDefault()
    event.stopPropagation()

    if (target !== from && target >= 0 && target <= last) {
      context.move(value, label, target)
    }
  }

  let accessibleName: string | undefined
  if (pinned) {
    accessibleName = label
  } else if (group) {
    accessibleName = text.inGroup(label, group.label)
  }

  const tab = (
    <BaseTabs.Tab
      {...props}
      ref={setRef}
      aria-label={accessibleName}
      className={classNames('m4x-tab-strip__tab', className)}
      data-pinned={pinned || undefined}
      disabled={disabled}
      type={type}
      value={value}
      onKeyDown={handleKeyDown}
    >
      {(icon !== undefined || pinned) && (
        // The tab changes size while it is pinned, and the icon moves with it instead of stretching.
        <motion.span
          aria-hidden="true"
          className="m4x-tab-strip__icon"
          layout="position"
          transition={layoutTransition}
        >
          {icon ?? Array.from(label)[0]}
        </motion.span>
      )}
      <AnimatePresence initial={false} mode="popLayout">
        {!pinned && (
          <motion.span
            key="label"
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: durationFast }}
          >
            {children ?? label}
          </motion.span>
        )}
      </AnimatePresence>
    </BaseTabs.Tab>
  )
  const trigger =
    preview !== undefined ? (
      <PreviewCard.Trigger
        id={menuId}
        handle={context.previewHandle}
        payload={{ id: value, icon: icon ?? Array.from(label)[0], label, content: preview }}
        delay={350}
        closeDelay={150}
        onMouseDownCapture={(event) => {
          if (event.button === 0 || event.button === 2) {
            context.blockedHover.current = menuId
            context.previewHandle.close()
          }
        }}
        onMouseLeave={() => {
          if (context.blockedHover.current === menuId) {
            context.blockedHover.current = null
          }
        }}
        render={tab}
      />
    ) : (
      tab
    )
  const content = (
    <>
      {context.selected === value && <TabIndicator id={context.indicator} />}
      {trigger}
      {context.closable && !pinned && (
        <Button
          aria-label={text.close(label)}
          className="m4x-tab-strip__close"
          disabled={disabled}
          size="icon-small"
          tabIndex={-1}
          variant="ghost"
          onClick={() => {
            context.close([value])
          }}
        >
          <X aria-hidden="true" />
        </Button>
      )}
    </>
  )

  const frameProps = {
    className: 'm4x-tab-strip__frame',
    'data-color': group ? (group.color ?? 'neutral') : undefined,
    'data-disabled': disabled || undefined,
  }

  return (
    <Reorder.Item
      as="div"
      className="m4x-tab-strip__item"
      data-dragging={dragging || undefined}
      // The tab stays inside the strip: past its edges it would only spring back.
      dragConstraints={context.bounds}
      dragElastic={0}
      dragTransition={dragTransition}
      dragListener={!disabled}
      // The tab is what takes the focus, not the item.
      tabIndex={-1}
      transition={layoutTransition}
      value={value}
      onDragEnd={() => {
        setDragging(false)
      }}
      onDragStart={() => {
        setDragging(true)
      }}
    >
      {first && (
        <span className="m4x-tab-strip__group" data-color={group.color ?? 'neutral'}>
          {group.label}
        </span>
      )}
      {hasMenu ? (
        <ContextMenu>
          <ContextMenu.Trigger {...frameProps}>{content}</ContextMenu.Trigger>
          <ContextMenu.Content>
            <TabMenu extra={menu} rtl={rtl} value={value} />
          </ContextMenu.Content>
        </ContextMenu>
      ) : (
        <div {...frameProps}>{content}</div>
      )}
    </Reorder.Item>
  )
})
