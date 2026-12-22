import { readFileSync } from 'node:fs'
import path from 'node:path'

import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Shortcut } from '../../../../source/components/content/shortcut/shortcut.js'
import { ContextMenu } from '../../../../source/components/overlays/context-menu/index.js'

function BasicContextMenu(props: {
  onSelect?: () => void
  onOpenChange?: (open: boolean) => void
}) {
  return (
    <ContextMenu onOpenChange={props.onOpenChange}>
      <ContextMenu.Trigger>
        <p>Workspace surface</p>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Group>
          <ContextMenu.GroupLabel>File</ContextMenu.GroupLabel>
          <ContextMenu.Item onClick={props.onSelect}>
            Rename
            <Shortcut>F2</Shortcut>
          </ContextMenu.Item>
          <ContextMenu.Item disabled onClick={props.onSelect}>
            Delete
          </ContextMenu.Item>
        </ContextMenu.Group>
        <ContextMenu.Separator />
        <ContextMenu.Item onClick={props.onSelect}>Duplicate</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>
  )
}

function ControlledContextMenu({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true)
        }}
      >
        Open externally
      </button>
      <ContextMenu
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen)
          onOpenChange(nextOpen)
        }}
      >
        <ContextMenu.Trigger>
          <p>Workspace surface</p>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item>Rename</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    </>
  )
}

function CheckableContextMenu() {
  const [wrap, setWrap] = useState(false)
  const [density, setDensity] = useState('comfortable')

  return (
    <ContextMenu>
      <ContextMenu.Trigger>
        <p>Editor surface</p>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.CheckboxItem checked={wrap} onCheckedChange={setWrap}>
          Wrap lines
        </ContextMenu.CheckboxItem>
        <ContextMenu.RadioGroup value={density} onValueChange={setDensity}>
          <ContextMenu.RadioItem value="comfortable">Comfortable</ContextMenu.RadioItem>
          <ContextMenu.RadioItem value="compact">Compact</ContextMenu.RadioItem>
        </ContextMenu.RadioGroup>
        <ContextMenu.Submenu>
          <ContextMenu.SubmenuTrigger>Export</ContextMenu.SubmenuTrigger>
          <ContextMenu.Content>
            <ContextMenu.Item>Markdown</ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Submenu>
      </ContextMenu.Content>
    </ContextMenu>
  )
}

function openWithRightClick(target: HTMLElement, x = 120, y = 80) {
  fireEvent.contextMenu(target, { clientX: x, clientY: y })
}

afterEach(() => {
  cleanup()
})

describe('ContextMenu', () => {
  it('opens the menu on right click and lists its items', async () => {
    render(<BasicContextMenu />)
    openWithRightClick(screen.getByText('Workspace surface'))
    expect(await screen.findByRole('menu')).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: /Rename/ })).toBeVisible()
    expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toBeVisible()
  })

  it('moves the open menu to a new pointer position instead of reopening it', async () => {
    render(<BasicContextMenu />)
    const surface = screen.getByText('Workspace surface')
    openWithRightClick(surface, 120, 80)

    const menu = await screen.findByRole('menu')
    const positioner = menu.closest('.m4x-menu__positioner')
    expect(positioner).not.toHaveAttribute('data-travel')

    openWithRightClick(surface, 300, 200)

    expect(await screen.findByRole('menu')).toBe(menu)
    expect(positioner).toHaveAttribute('data-travel')
  })

  it('travels between grouped areas and swaps their different options in place', async () => {
    render(
      <ContextMenu.Areas>
        <ContextMenu>
          <ContextMenu.Trigger>
            <p>Notes area</p>
          </ContextMenu.Trigger>
          <ContextMenu.Content>
            <ContextMenu.Item>Rename note</ContextMenu.Item>
            <ContextMenu.Submenu>
              <ContextMenu.SubmenuTrigger>Move note</ContextMenu.SubmenuTrigger>
              <ContextMenu.Content>
                <ContextMenu.Item>Archive note</ContextMenu.Item>
              </ContextMenu.Content>
            </ContextMenu.Submenu>
          </ContextMenu.Content>
        </ContextMenu>
        <ContextMenu>
          <ContextMenu.Trigger>
            <p>Tasks area</p>
          </ContextMenu.Trigger>
          <ContextMenu.Content>
            <ContextMenu.Item>Complete task</ContextMenu.Item>
            <ContextMenu.Item>Assign task</ContextMenu.Item>
            <ContextMenu.Submenu>
              <ContextMenu.SubmenuTrigger>Schedule task</ContextMenu.SubmenuTrigger>
              <ContextMenu.Content>
                <ContextMenu.Item>Schedule today</ContextMenu.Item>
              </ContextMenu.Content>
            </ContextMenu.Submenu>
          </ContextMenu.Content>
        </ContextMenu>
      </ContextMenu.Areas>,
    )
    openWithRightClick(screen.getByText('Notes area'), 120, 80)

    const menu = await screen.findByRole('menu')
    expect(screen.getByRole('menuitem', { name: 'Rename note' })).toBeVisible()
    expect(screen.getByRole('menuitem', { name: 'Move note' })).toBeVisible()

    openWithRightClick(screen.getByText('Tasks area'), 420, 200)

    expect(await screen.findByRole('menuitem', { name: 'Complete task' })).toBeVisible()
    expect(screen.getByRole('menuitem', { name: 'Assign task' })).toBeVisible()
    expect(screen.getByRole('menuitem', { name: 'Schedule task' })).toBeVisible()
    expect(screen.queryByRole('menuitem', { name: 'Rename note' })).not.toBeInTheDocument()
    expect(screen.getByRole('menu')).toBe(menu)
    expect(menu.closest('.m4x-menu__positioner')).toHaveAttribute('data-travel')
    expect(document.querySelector('.m4x-context-menu__content--leaving')).not.toBeNull()
  })

  it('clips the morphing content so no scrollbar shows while the size changes', () => {
    const styles = readFileSync(
      path.join(
        import.meta.dirname,
        '../../../../source/components/internal/primitives/menu/menu.css',
      ),
      'utf8',
    )

    expect(styles).toMatch(/\.m4x-context-menu__size\s*\{\s*overflow:\s*hidden;/)
  })

  it('does not open the menu on a regular click', async () => {
    render(<BasicContextMenu />)
    await userEvent.click(screen.getByText('Workspace surface'))
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('renders group labels and separators', async () => {
    render(<BasicContextMenu />)
    openWithRightClick(screen.getByText('Workspace surface'))
    expect(await screen.findByText('File')).toBeVisible()
    expect(screen.getByRole('separator')).toBeInTheDocument()
  })

  it('calls the item handler and closes the menu when an item is activated', async () => {
    const onSelect = vi.fn()
    render(<BasicContextMenu onSelect={onSelect} />)
    openWithRightClick(screen.getByText('Workspace surface'))
    const duplicate = await screen.findByRole('menuitem', {
      name: 'Duplicate',
    })
    await userEvent.click(duplicate)
    expect(onSelect).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
  })

  it('does not activate a disabled item', async () => {
    const onSelect = vi.fn()
    render(<BasicContextMenu onSelect={onSelect} />)
    openWithRightClick(screen.getByText('Workspace surface'))
    const deleteItem = await screen.findByRole('menuitem', { name: 'Delete' })
    await userEvent.click(deleteItem)
    expect(onSelect).not.toHaveBeenCalled()
    expect(screen.getByRole('menu')).toBeInTheDocument()
  })

  it('closes the menu when Escape is pressed', async () => {
    const onOpenChange = vi.fn()
    render(<BasicContextMenu onOpenChange={onOpenChange} />)
    openWithRightClick(screen.getByText('Workspace surface'))
    await screen.findByRole('menu')
    await userEvent.keyboard('{Escape}')
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
  })

  it('reports open state changes through onOpenChange', async () => {
    const onOpenChange = vi.fn()
    render(<BasicContextMenu onOpenChange={onOpenChange} />)
    openWithRightClick(screen.getByText('Workspace surface'))
    expect(await screen.findByRole('menu')).toBeInTheDocument()
    expect(onOpenChange).toHaveBeenCalledWith(true)
  })

  it('closes a controlled menu and reports the request through onOpenChange', async () => {
    const onOpenChange = vi.fn()
    render(<ControlledContextMenu onOpenChange={onOpenChange} />)
    openWithRightClick(screen.getByText('Workspace surface'))
    await screen.findByRole('menu')
    await userEvent.click(screen.getByRole('menuitem', { name: 'Rename' }))
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
  })

  it('toggles a checkbox item without closing the menu', async () => {
    render(<CheckableContextMenu />)
    openWithRightClick(screen.getByText('Editor surface'))
    const wrap = await screen.findByRole('menuitemcheckbox', {
      name: 'Wrap lines',
    })
    await userEvent.click(wrap)
    expect(wrap).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('menu')).toBeInTheDocument()
  })

  it('selects a radio item and reflects the selected value', async () => {
    render(<CheckableContextMenu />)
    openWithRightClick(screen.getByText('Editor surface'))
    const compact = await screen.findByRole('menuitemradio', {
      name: 'Compact',
    })
    await userEvent.click(compact)
    expect(compact).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('menuitemradio', { name: 'Comfortable' })).toHaveAttribute(
      'aria-checked',
      'false',
    )
  })

  it('opens a submenu from its trigger', async () => {
    render(<CheckableContextMenu />)
    openWithRightClick(screen.getByText('Editor surface'))
    const exportTrigger = await screen.findByRole('menuitem', {
      name: 'Export',
    })
    await userEvent.click(exportTrigger)
    expect(await screen.findByRole('menuitem', { name: 'Markdown' })).toBeVisible()
  })
})
