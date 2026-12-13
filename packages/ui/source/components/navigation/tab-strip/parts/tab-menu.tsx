import { Fragment, type ReactElement, type ReactNode, useContext } from 'react'

import { assertDefined } from '../../../internal/helpers/assert-defined.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { ContextMenu } from '../../../overlays/context-menu/context-menu.js'
import { tabStripContext } from '../context.js'
import { closeTargets } from '../helpers/arrange.js'
import { messages } from '../messages.js'

interface TabMenuProps {
  /** Whether the text reads from right to left, which swaps the tabs "to the right" and "to the left". */
  rtl: boolean
  value: string
  extra?: ReactNode | undefined
}

/** The items of the strip for one tab, and the ones its owner adds. */
export function TabMenu({ extra, rtl, value }: TabMenuProps): ReactElement {
  const context = assertDefined(useContext(tabStripContext), 'TabMenu must be used within TabStrip')
  const text = useMessages(messages)
  const pinned = context.pinned.includes(value)
  const group = context.groupOf(value)
  const { order } = context
  const scopes = {
    others: closeTargets(order, context.pinned, value, 'others'),
    left: closeTargets(order, context.pinned, value, rtl ? 'after' : 'before'),
    right: closeTargets(order, context.pinned, value, rtl ? 'before' : 'after'),
  }

  const sections: ReactNode[] = []

  if (context.pinnable || (context.groupable && !pinned)) {
    sections.push(
      <Fragment key="organize">
        {context.pinnable && (
          <ContextMenu.Item
            onClick={() => {
              context.togglePin(value)
            }}
          >
            {pinned ? text.unpin : text.pin}
          </ContextMenu.Item>
        )}
        {context.groupable && !pinned && (
          <ContextMenu.Submenu>
            <ContextMenu.SubmenuTrigger>{text.addToGroup}</ContextMenu.SubmenuTrigger>
            <ContextMenu.Content>
              {context.groups
                .filter((other) => other !== group)
                .map((other) => (
                  <ContextMenu.Item
                    key={other.value}
                    onClick={() => {
                      context.addToGroup(value, other.value)
                    }}
                  >
                    {other.label}
                  </ContextMenu.Item>
                ))}
              <ContextMenu.Item
                onClick={() => {
                  context.newGroup(value)
                }}
              >
                {text.newGroup}
              </ContextMenu.Item>
              {group && (
                <ContextMenu.Item
                  onClick={() => {
                    context.removeFromGroup(value)
                  }}
                >
                  {text.removeFromGroup}
                </ContextMenu.Item>
              )}
            </ContextMenu.Content>
          </ContextMenu.Submenu>
        )}
      </Fragment>,
    )
  }

  if (context.closable) {
    sections.push(
      <Fragment key="close">
        <ContextMenu.Item
          onClick={() => {
            context.close([value])
          }}
        >
          {text.closeTab}
        </ContextMenu.Item>
        <ContextMenu.Submenu>
          <ContextMenu.SubmenuTrigger>{text.closeMultiple}</ContextMenu.SubmenuTrigger>
          <ContextMenu.Content>
            <ContextMenu.Item
              disabled={scopes.others.length === 0}
              onClick={() => {
                context.close(scopes.others)
              }}
            >
              {text.closeOthers}
            </ContextMenu.Item>
            <ContextMenu.Item
              disabled={scopes.right.length === 0}
              onClick={() => {
                context.close(scopes.right)
              }}
            >
              {text.closeRight}
            </ContextMenu.Item>
            <ContextMenu.Item
              disabled={scopes.left.length === 0}
              onClick={() => {
                context.close(scopes.left)
              }}
            >
              {text.closeLeft}
            </ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Submenu>
      </Fragment>,
    )
  }

  if (extra) {
    sections.push(<Fragment key="extra">{extra}</Fragment>)
  }

  return (
    <>
      {sections.map((section, index) => (
        <Fragment key={index}>
          {index > 0 && <ContextMenu.Separator />}
          {section}
        </Fragment>
      ))}
    </>
  )
}
