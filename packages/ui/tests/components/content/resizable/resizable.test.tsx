import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Resizable } from '../../../../source/components/content/resizable/index.js'

function renderGroup(props: Parameters<typeof Resizable>[0] = {}) {
  return render(
    <Resizable aria-label="Workspace" {...props}>
      <Resizable.Panel id="one" defaultSize={50} minSize={20} data-testid="one">
        One
      </Resizable.Panel>
      <Resizable.Handle id="handle" />
      <Resizable.Panel id="two" defaultSize={50} minSize={20} data-testid="two">
        Two
      </Resizable.Panel>
    </Resizable>,
  )
}

describe('Resizable', () => {
  it('renders panels with a separator between them', () => {
    renderGroup()

    expect(screen.getByText('One')).toBeInTheDocument()
    expect(screen.getByText('Two')).toBeInTheDocument()
    expect(screen.getByRole('separator')).toBeInTheDocument()
  })

  it('lays panels out in a row by default and in a column when vertical', () => {
    const { rerender } = renderGroup()

    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical')

    rerender(
      <Resizable orientation="vertical">
        <Resizable.Panel defaultSize={50}>One</Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel defaultSize={50}>Two</Resizable.Panel>
      </Resizable>,
    )

    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'horizontal')
  })

  it('applies the component classes and keeps consumer classes', () => {
    const { container } = renderGroup({ className: 'custom' })

    expect(container.querySelector('.m4x-resizable.custom')).toBeInTheDocument()
    expect(container.querySelectorAll('.m4x-resizable__panel')).toHaveLength(2)
    expect(container.querySelector('.m4x-resizable__handle')).toBeInTheDocument()
  })

  it('shows a decorative grip only when requested', () => {
    const { container, rerender } = renderGroup()

    expect(container.querySelector('.m4x-resizable__grip')).not.toBeInTheDocument()

    rerender(
      <Resizable>
        <Resizable.Panel defaultSize={50}>One</Resizable.Panel>
        <Resizable.Handle grip />
        <Resizable.Panel defaultSize={50}>Two</Resizable.Panel>
      </Resizable>,
    )

    expect(container.querySelector('.m4x-resizable__grip')).toHaveAttribute('aria-hidden', 'true')
  })

  it('marks a disabled handle as disabled', () => {
    render(
      <Resizable>
        <Resizable.Panel defaultSize={50}>One</Resizable.Panel>
        <Resizable.Handle disabled />
        <Resizable.Panel defaultSize={50}>Two</Resizable.Panel>
      </Resizable>,
    )

    const handle = screen.getByRole('separator')
    expect(handle).toHaveAttribute('aria-disabled', 'true')
  })

  it('disables every handle when the whole group is disabled', () => {
    renderGroup({ disabled: true })

    const handle = screen.getByRole('separator')
    expect(handle).toHaveAttribute('aria-disabled', 'true')
    expect(handle).not.toHaveAttribute('tabindex')
  })

  it('forwards refs and native attributes to the elements', () => {
    const rootRef = createRef<HTMLDivElement>()
    const panelRef = createRef<HTMLDivElement>()
    const handleRef = createRef<HTMLDivElement>()
    render(
      <Resizable ref={rootRef} aria-label="Editor">
        <Resizable.Panel ref={panelRef} defaultSize={50} data-testid="panel">
          One
        </Resizable.Panel>
        <Resizable.Handle ref={handleRef} aria-label="Resize editor" />
        <Resizable.Panel defaultSize={50}>Two</Resizable.Panel>
      </Resizable>,
    )

    expect(rootRef.current).toHaveAttribute('aria-label', 'Editor')
    expect(panelRef.current).toBe(screen.getByTestId('panel'))
    expect(handleRef.current).toBe(screen.getByRole('separator', { name: 'Resize editor' }))
  })

  it('treats a number size as a percentage', () => {
    renderGroup()

    expect(screen.getByRole('separator')).toHaveAttribute('aria-valuenow', '50')
  })
})

/** A group 1000 pixels wide, where a panel is as wide as its share of it. */
function measure() {
  const widthOf = (element: Element) =>
    element instanceof HTMLElement && element.hasAttribute('data-panel')
      ? Number.parseFloat(element.style.flexGrow || '50') * 10
      : 0

  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function rect(
    this: HTMLElement,
  ) {
    const width = widthOf(this)

    return { bottom: 0, height: width, left: 0, right: width, top: 0, width, x: 0, y: 0 } as DOMRect
  })
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockImplementation(function width(
    this: HTMLElement,
  ) {
    return widthOf(this)
  })
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function height(
    this: HTMLElement,
  ) {
    return widthOf(this)
  })
}

function layoutOf() {
  return screen.getAllByTestId(/^panel-/).map((panel) => Number.parseFloat(panel.style.flexGrow))
}

describe('Resizable resizing', () => {
  beforeEach(() => {
    measure()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  function renderMeasured(
    onLayoutChange = vi.fn(),
    orientation: 'horizontal' | 'vertical' = 'horizontal',
  ) {
    render(
      <Resizable orientation={orientation} onLayoutChange={onLayoutChange}>
        <Resizable.Panel id="one" data-testid="panel-one" defaultSize={50} minSize={20} />
        <Resizable.Handle id="handle" aria-label="Resize" />
        <Resizable.Panel id="two" data-testid="panel-two" defaultSize={50} minSize="200px" />
      </Resizable>,
    )

    return { handle: screen.getByRole('separator'), onLayoutChange }
  }

  it('reports the layout when the panels are placed, with the limits of the handle', () => {
    const { handle, onLayoutChange } = renderMeasured()

    expect(onLayoutChange).toHaveBeenCalledWith({ one: 50, two: 50 })
    expect(layoutOf()).toEqual([50, 50])
    expect(handle).toHaveAttribute('aria-valuenow', '50')
    expect(handle).toHaveAttribute('aria-valuemin', '20')
    expect(handle).toHaveAttribute('aria-valuemax', '80')
    expect(handle).toHaveAttribute('aria-controls', 'one')
  })

  it('moves with the arrow keys, Home, and End', () => {
    const { handle, onLayoutChange } = renderMeasured()

    fireEvent.keyDown(handle, { key: 'ArrowRight' })
    expect(layoutOf()).toEqual([55, 45])
    expect(onLayoutChange).toHaveBeenLastCalledWith({ one: 55, two: 45 })

    fireEvent.keyDown(handle, { key: 'ArrowLeft' })
    fireEvent.keyDown(handle, { key: 'ArrowLeft' })
    expect(layoutOf()).toEqual([45, 55])

    fireEvent.keyDown(handle, { key: 'Home' })
    expect(layoutOf()).toEqual([20, 80])

    fireEvent.keyDown(handle, { key: 'End' })
    expect(layoutOf()).toEqual([80, 20])
  })

  it('moves with the up and down arrows only when vertical', () => {
    const { handle } = renderMeasured(vi.fn(), 'vertical')

    fireEvent.keyDown(handle, { key: 'ArrowRight' })
    expect(layoutOf()).toEqual([50, 50])

    fireEvent.keyDown(handle, { key: 'ArrowDown' })
    expect(layoutOf()).toEqual([55, 45])
  })

  it('follows the pointer while it drags, and reports the layout when it is released', () => {
    const { handle, onLayoutChange } = renderMeasured()
    onLayoutChange.mockClear()

    fireEvent.pointerDown(handle, { button: 0, clientX: 500, clientY: 0, pointerId: 1 })
    expect(handle).toHaveAttribute('data-separator', 'active')
    expect(document.head.querySelector('style')?.textContent).toContain('ew-resize')

    fireEvent.pointerMove(handle, { clientX: 600, clientY: 0, pointerId: 1 })
    expect(layoutOf()).toEqual([60, 40])
    expect(onLayoutChange).not.toHaveBeenCalled()

    fireEvent.pointerUp(handle, { clientX: 650, clientY: 0, pointerId: 1 })
    expect(layoutOf()).toEqual([65, 35])
    expect(onLayoutChange).toHaveBeenCalledTimes(1)
    expect(onLayoutChange).toHaveBeenLastCalledWith({ one: 65, two: 35 })
    expect(handle).not.toHaveAttribute('data-separator', 'active')
    expect(document.head.querySelector('style')).not.toBeInTheDocument()
  })

  it('stops at the limits of the panels and shows which way it cannot go', () => {
    const { handle } = renderMeasured()

    fireEvent.pointerDown(handle, { button: 0, clientX: 500, clientY: 0, pointerId: 1 })
    fireEvent.pointerMove(handle, { clientX: 1500, clientY: 0, pointerId: 1 })

    expect(layoutOf()).toEqual([80, 20])
    expect(document.head.querySelector('style')?.textContent).toContain('w-resize')

    fireEvent.pointerCancel(handle, { pointerId: 1 })
    expect(document.head.querySelector('style')).not.toBeInTheDocument()
  })

  it('ignores a press of another button', () => {
    const { handle } = renderMeasured()

    fireEvent.pointerDown(handle, {
      button: 2,
      clientX: 500,
      clientY: 0,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(handle, { clientX: 600, clientY: 0, pointerId: 1 })

    expect(layoutOf()).toEqual([50, 50])
  })

  it('puts the panel back at its default size on a double click', () => {
    const { handle } = renderMeasured()

    fireEvent.keyDown(handle, { key: 'ArrowRight' })
    fireEvent.doubleClick(handle)

    expect(layoutOf()).toEqual([50, 50])
  })

  it('does not move when the handle or the group is disabled', () => {
    const { rerender } = render(
      <Resizable>
        <Resizable.Panel data-testid="panel-one" defaultSize={50} id="one" />
        <Resizable.Handle disabled />
        <Resizable.Panel data-testid="panel-two" defaultSize={50} id="two" />
      </Resizable>,
    )
    const handle = screen.getByRole('separator')

    fireEvent.keyDown(handle, { key: 'ArrowRight' })
    expect(layoutOf()).toEqual([50, 50])
    expect(handle).toHaveAttribute('data-separator', 'disabled')
    expect(handle).not.toHaveAttribute('tabindex')

    rerender(
      <Resizable disabled>
        <Resizable.Panel data-testid="panel-one" defaultSize={50} id="one" />
        <Resizable.Handle />
        <Resizable.Panel data-testid="panel-two" defaultSize={50} id="two" />
      </Resizable>,
    )
    fireEvent.keyDown(screen.getByRole('separator'), { key: 'ArrowRight' })

    expect(layoutOf()).toEqual([50, 50])
  })

  it('collapses a panel, and puts it back at the size it had', () => {
    render(
      <Resizable>
        <Resizable.Panel
          data-testid="panel-one"
          defaultSize={30}
          minSize={20}
          collapsible
          id="one"
        />
        <Resizable.Handle />
        <Resizable.Panel data-testid="panel-two" defaultSize={70} id="two" />
      </Resizable>,
    )
    const handle = screen.getByRole('separator')

    fireEvent.keyDown(handle, { key: 'Home' })
    expect(layoutOf()).toEqual([0, 100])

    fireEvent.keyDown(handle, { key: 'Enter' })
    expect(layoutOf()).toEqual([30, 70])

    fireEvent.keyDown(handle, { key: 'Enter' })
    expect(layoutOf()).toEqual([0, 100])
  })

  it('moves the focus to the next handle with F6', () => {
    render(
      <Resizable>
        <Resizable.Panel defaultSize={30} id="one" />
        <Resizable.Handle aria-label="First" />
        <Resizable.Panel defaultSize={30} id="two" />
        <Resizable.Handle aria-label="Second" />
        <Resizable.Panel defaultSize={40} id="three" />
      </Resizable>,
    )
    const first = screen.getByRole('separator', { name: 'First' })
    const second = screen.getByRole('separator', { name: 'Second' })

    fireEvent.keyDown(first, { key: 'F6' })
    expect(second).toHaveFocus()

    fireEvent.keyDown(second, { key: 'F6' })
    expect(first).toHaveFocus()

    fireEvent.keyDown(first, { key: 'F6', shiftKey: true })
    expect(second).toHaveFocus()
  })

  it('reports the size of a panel when it changes', () => {
    const onResize = vi.fn()
    render(
      <Resizable>
        <Resizable.Panel defaultSize={50} id="one" onResize={onResize} />
        <Resizable.Handle />
        <Resizable.Panel defaultSize={50} id="two" />
      </Resizable>,
    )

    expect(onResize).toHaveBeenLastCalledWith(50)

    fireEvent.keyDown(screen.getByRole('separator'), { key: 'ArrowRight' })

    expect(onResize).toHaveBeenLastCalledWith(55)
  })

  it('starts from the layout it is given, and keeps the panels inside their limits', () => {
    render(
      <Resizable defaultLayout={{ one: 10, two: 90 }}>
        <Resizable.Panel data-testid="panel-one" id="one" minSize={25} />
        <Resizable.Handle />
        <Resizable.Panel data-testid="panel-two" id="two" />
      </Resizable>,
    )

    expect(layoutOf()).toEqual([25, 75])
  })

  it('sizes panels from rem and viewport units', () => {
    render(
      <Resizable>
        <Resizable.Panel data-testid="panel-one" id="one" defaultSize="10rem" />
        <Resizable.Handle />
        <Resizable.Panel data-testid="panel-two" id="two" defaultSize={84} />
      </Resizable>,
    )

    // 10rem is 160 pixels of a thousand, as the panels started at an equal share.
    expect(layoutOf()[0]).toBe(16)
  })
})
