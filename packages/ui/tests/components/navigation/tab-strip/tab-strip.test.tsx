import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import {
  TabStrip,
  type TabStripGroup,
  type TabStripProps,
} from '../../../../source/components/navigation/tab-strip/index.js'
import { ContextMenu } from '../../../../source/components/overlays/context-menu/index.js'

type ExampleProps = Partial<TabStripProps> & {
  closed?: (values: string[]) => void
  pinnedTabs?: string[]
}

function Example({ closed, onOrderChange, pinnedTabs = [], ...props }: ExampleProps): ReactElement {
  const [order, setOrder] = useState(['One', 'Two', 'Three', 'Four'])
  const [pinned, setPinned] = useState(pinnedTabs)
  const [groups, setGroups] = useState<TabStripGroup[]>([])

  return (
    <TabStrip
      aria-label="Files"
      defaultValue="One"
      groups={groups}
      pinned={pinned}
      onGroupsChange={setGroups}
      onPinnedChange={setPinned}
      {...props}
      order={order}
      onClose={(values) => {
        closed?.(values)
        setOrder(order.filter((value) => !values.includes(value)))
      }}
      onOrderChange={(next) => {
        setOrder(next)
        onOrderChange?.(next)
      }}
    >
      {order.map((name) => (
        <TabStrip.Tab
          key={name}
          icon={<svg data-testid={`icon-${name}`} />}
          label={name}
          menu={<ContextMenu.Item>Duplicate {name}</ContextMenu.Item>}
          preview={`Preview of ${name}`}
          value={name}
        />
      ))}
    </TabStrip>
  )
}

function getOrder(): (string | null)[] {
  return screen.getAllByRole('tab').map((tab) => tab.getAttribute('aria-label') ?? tab.textContent)
}

async function openMenu(user: ReturnType<typeof userEvent.setup>, name: string): Promise<void> {
  await user.pointer({ keys: '[MouseRight]', target: screen.getByRole('tab', { name }) })
}

// A submenu is still fading in, so jsdom sees it without pointer events.
async function choose(name: string): Promise<void> {
  fireEvent.click(await screen.findByRole('menuitem', { name }))
}

describe('TabStrip', () => {
  it('selects a tab and reports the value', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Example onValueChange={onValueChange} />)

    await user.click(screen.getByRole('tab', { name: 'Two' }))

    expect(screen.getByRole('tab', { name: 'Two' }).getAttribute('aria-selected')).toBe('true')
    expect(onValueChange).toHaveBeenLastCalledWith('Two')
  })

  it('shows the icon of a tab before its label', () => {
    render(<Example />)

    expect(within(screen.getByRole('tab', { name: 'One' })).getByTestId('icon-One')).toBeTruthy()
  })

  it('moves the focused tab with Alt and the arrow keys, and announces it', async () => {
    const user = userEvent.setup()
    const onOrderChange = vi.fn()
    render(<Example onOrderChange={onOrderChange} />)

    await user.tab()
    await user.keyboard('{Alt>}{ArrowRight}{/Alt}')
    expect(getOrder()).toEqual(['Two', 'One', 'Three', 'Four'])
    expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'One' }))
    expect(screen.getByRole('status').textContent).toBe('Moved One to position 2 of 4')

    await user.keyboard('{Alt>}{End}{/Alt}')
    expect(onOrderChange).toHaveBeenLastCalledWith(['Two', 'Three', 'Four', 'One'])
  })

  it('keeps the order at the ends', async () => {
    const user = userEvent.setup()
    const onOrderChange = vi.fn()
    render(<Example onOrderChange={onOrderChange} />)

    await user.tab()
    await user.keyboard('{Alt>}{ArrowLeft}{/Alt}')

    expect(onOrderChange).not.toHaveBeenCalled()
  })

  it('closes a tab with its button and with Delete', async () => {
    const user = userEvent.setup()
    const closed = vi.fn()
    render(<Example closed={closed} />)

    await user.tab()
    await user.keyboard('{Delete}')
    expect(closed).toHaveBeenLastCalledWith(['One'])

    await user.click(screen.getByRole('button', { name: 'Close Three' }))
    expect(closed).toHaveBeenLastCalledWith(['Three'])
  })

  it('creates a tab with the add button', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<Example onAdd={onAdd} />)

    await user.click(screen.getByRole('button', { name: 'New tab' }))

    expect(onAdd).toHaveBeenCalledTimes(1)
  })

  it('opens the menu of a tab with the items of its owner after the ones of the strip', async () => {
    const user = userEvent.setup()
    render(<Example />)

    await openMenu(user, 'Two')

    const items = (await screen.findAllByRole('menuitem')).map((item) => item.textContent)
    expect(items.at(-1)).toBe('Duplicate Two')
    expect(items).toContain('Close tab')
    expect(screen.queryByText('Preview of Two')).toBeNull()
  })

  it('moves an open menu between tabs and swaps its options', async () => {
    const user = userEvent.setup()
    render(<Example />)

    await openMenu(user, 'One')
    const menu = await screen.findByRole('menu')
    expect(screen.getByRole('menuitem', { name: 'Duplicate One' })).toBeVisible()

    fireEvent.contextMenu(screen.getByRole('tab', { name: 'Two', hidden: true }), {
      clientX: 320,
      clientY: 200,
    })

    expect(await screen.findByRole('menuitem', { name: 'Duplicate Two' })).toBeVisible()
    expect(screen.getByRole('menu')).toBe(menu)
    expect(menu.closest('.m4x-menu__positioner')).toHaveAttribute('data-travel')
  })

  it('does not open the preview when a tab is clicked', async () => {
    const user = userEvent.setup()
    render(<Example />)

    await user.click(screen.getByRole('tab', { name: 'Two' }))
    await new Promise((resolve) => setTimeout(resolve, 400))

    expect(screen.getByRole('tab', { name: 'Two' }).getAttribute('aria-selected')).toBe('true')
    expect(screen.queryByRole('menu')).toBeNull()
    expect(screen.queryByText('Preview of Two')).toBeNull()
  })

  it('shows only the preview on hover and moves it to the next tab', async () => {
    const user = userEvent.setup()
    render(<Example />)

    await user.hover(screen.getByRole('tab', { name: 'Two' }))

    expect(await screen.findByText('Preview of Two')).toBeTruthy()
    expect(screen.queryByRole('menu')).toBeNull()
    expect(screen.queryByText('Duplicate Two')).toBeNull()

    await user.hover(screen.getByRole('tab', { name: 'Three' }))

    expect(await screen.findByText('Preview of Three')).toBeTruthy()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('closes the hover popup when another tab is clicked', async () => {
    const user = userEvent.setup()
    render(<Example />)

    await user.hover(screen.getByRole('tab', { name: 'Two' }))
    await screen.findByText('Preview of Two')
    await user.click(screen.getByRole('tab', { name: 'Three' }))

    expect(screen.getByRole('tab', { name: 'Three' }).getAttribute('aria-selected')).toBe('true')
    expect(screen.queryByText('Preview of Two')).toBeNull()
  })

  it('closes the other tabs', async () => {
    const user = userEvent.setup()
    const closed = vi.fn()
    render(<Example closed={closed} />)

    await openMenu(user, 'Two')
    await user.click(await screen.findByRole('menuitem', { name: 'Close multiple tabs' }))
    await choose('Close other tabs')

    expect(closed).toHaveBeenLastCalledWith(['One', 'Three', 'Four'])
  })

  it('closes the tabs to the right and to the left, and has nothing left to close', async () => {
    const user = userEvent.setup()
    const closed = vi.fn()
    render(<Example closed={closed} />)

    await openMenu(user, 'Two')
    await user.click(await screen.findByRole('menuitem', { name: 'Close multiple tabs' }))
    await choose('Close tabs to the right')
    expect(closed).toHaveBeenLastCalledWith(['Three', 'Four'])

    await openMenu(user, 'Two')
    await user.click(await screen.findByRole('menuitem', { name: 'Close multiple tabs' }))
    await choose('Close tabs to the left')
    expect(closed).toHaveBeenLastCalledWith(['One'])

    await openMenu(user, 'Two')
    await user.click(await screen.findByRole('menuitem', { name: 'Close multiple tabs' }))
    expect(
      (await screen.findByRole('menuitem', { name: 'Close other tabs' })).getAttribute(
        'aria-disabled',
      ),
    ).toBe('true')
  })

  it('pins a tab to the start, shows only its icon, and leaves it open when closing the others', async () => {
    const user = userEvent.setup()
    const closed = vi.fn()
    render(<Example closed={closed} />)

    await openMenu(user, 'Three')
    await user.click(await screen.findByRole('menuitem', { name: 'Pin tab' }))

    expect(getOrder()).toEqual(['Three', 'One', 'Two', 'Four'])
    expect(screen.queryByRole('button', { name: 'Close Three' })).toBeNull()

    await openMenu(user, 'Two')
    await user.click(await screen.findByRole('menuitem', { name: 'Close multiple tabs' }))
    await choose('Close other tabs')
    expect(closed).toHaveBeenLastCalledWith(['One', 'Four'])
  })

  it('unpins a pinned tab', async () => {
    const user = userEvent.setup()
    render(<Example pinnedTabs={['One']} />)

    await openMenu(user, 'One')
    await user.click(await screen.findByRole('menuitem', { name: 'Unpin tab' }))

    expect(screen.getByRole('button', { name: 'Close One' })).toBeTruthy()
  })

  it('keeps the pinned tabs first when one moves', async () => {
    const user = userEvent.setup()
    const onOrderChange = vi.fn()
    render(<Example pinnedTabs={['One']} onOrderChange={onOrderChange} />)

    screen.getByRole('tab', { name: 'Two' }).focus()
    await user.keyboard('{Alt>}{ArrowLeft}{/Alt}')

    expect(onOrderChange).not.toHaveBeenCalled()
  })

  it('puts tabs in a group, which stays together and can be left', async () => {
    const user = userEvent.setup()
    render(<Example />)

    await openMenu(user, 'Two')
    await user.click(await screen.findByRole('menuitem', { name: 'Add to group' }))
    await choose('New group')
    expect(screen.getByText('Group')).toBeTruthy()

    await openMenu(user, 'Four')
    await user.click(await screen.findByRole('menuitem', { name: 'Add to group' }))
    await choose('Group')

    expect(getOrder()).toEqual(['One', 'Two, Group', 'Four, Group', 'Three'])

    await openMenu(user, 'Four, Group')
    await user.click(await screen.findByRole('menuitem', { name: 'Add to group' }))
    await choose('Remove from group')

    expect(getOrder()).toEqual(['One', 'Two, Group', 'Four', 'Three'])
  })
})
