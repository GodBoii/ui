import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, type MouseEvent, type SyntheticEvent, useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Button } from '../../../../source/components/actions/button/button.js'
import { Dialog, type DialogProps } from '../../../../source/components/overlays/dialog/index.js'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function renderDialog(props: Partial<DialogProps> = {}) {
  return render(
    <Dialog {...props}>
      <Dialog.Trigger>
        <Button>Open dialog</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Delete project?</Dialog.Title>
          <Dialog.Description>This action cannot be undone.</Dialog.Description>
        </Dialog.Header>
        <p>Body text</p>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
          <Button variant="danger">Delete</Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>,
  )
}

function ControlledDialog({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        onOpenChange?.(nextOpen)
        setOpen(nextOpen)
      }}
    >
      <Dialog.Trigger>
        <Button>Open dialog</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Controlled</Dialog.Title>
        <Dialog.Close>Close</Dialog.Close>
      </Dialog.Content>
    </Dialog>
  )
}

function getBackdrop(): HTMLElement {
  const backdrop = document.querySelector<HTMLElement>('.m4x-dialog__backdrop')

  if (!backdrop) {
    throw new Error('Expected the dialog backdrop to be rendered.')
  }

  return backdrop
}

describe('Dialog', () => {
  it('forwards its ref to the dialog popup element', async () => {
    const user = userEvent.setup()
    const contentRef = createRef<HTMLDivElement>()

    render(
      <Dialog>
        <Dialog.Trigger>
          <Button>Open dialog</Button>
        </Dialog.Trigger>
        <Dialog.Content ref={contentRef}>
          <Dialog.Title>Ref check</Dialog.Title>
        </Dialog.Content>
      </Dialog>,
    )

    await user.click(screen.getByRole('button', { name: 'Open dialog' }))

    expect(await screen.findByRole('dialog')).toBe(contentRef.current)
  })

  describe('state', () => {
    it('opens from the trigger and closes from Close in uncontrolled mode', async () => {
      const user = userEvent.setup()
      renderDialog()
      await user.click(screen.getByRole('button', { name: 'Open dialog' }))
      expect(screen.getByRole('dialog')).toBeInTheDocument()
      await user.click(screen.getByRole('button', { name: 'Cancel' }))
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })

    it('renders open on mount when defaultOpen is set', () => {
      renderDialog({ defaultOpen: true })
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('calls onOpenChange with the requested state in uncontrolled mode', async () => {
      const user = userEvent.setup()
      const onOpenChange = vi.fn()
      renderDialog({ onOpenChange })
      await user.click(screen.getByRole('button', { name: 'Open dialog' }))
      expect(onOpenChange).toHaveBeenCalledTimes(1)
      expect(onOpenChange).toHaveBeenLastCalledWith(true)
      await user.click(screen.getByRole('button', { name: 'Cancel' }))
      expect(onOpenChange).toHaveBeenCalledTimes(2)
      expect(onOpenChange).toHaveBeenLastCalledWith(false)
    })

    it('keeps the dialog closed when a controlled parent ignores onOpenChange', async () => {
      const user = userEvent.setup()
      const onOpenChange = vi.fn()
      render(
        <Dialog open={false} onOpenChange={onOpenChange}>
          <Dialog.Trigger>
            <Button>Open dialog</Button>
          </Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Title>Controlled</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      await user.click(screen.getByRole('button', { name: 'Open dialog' }))
      expect(onOpenChange).toHaveBeenCalledWith(true)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('follows the open prop when a controlled parent updates it', async () => {
      const { rerender } = render(
        <Dialog open={false}>
          <Dialog.Content>
            <Dialog.Title>Controlled</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      rerender(
        <Dialog open>
          <Dialog.Content>
            <Dialog.Title>Controlled</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      expect(screen.getByRole('dialog')).toBeInTheDocument()
      rerender(
        <Dialog open={false}>
          <Dialog.Content>
            <Dialog.Title>Controlled</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })

    it('works with controlled state managed by a parent component', async () => {
      const user = userEvent.setup()
      const onOpenChange = vi.fn()
      render(<ControlledDialog onOpenChange={onOpenChange} />)
      await user.click(screen.getByRole('button', { name: 'Open dialog' }))
      expect(screen.getByRole('dialog')).toBeInTheDocument()
      expect(onOpenChange).toHaveBeenLastCalledWith(true)
      await user.click(screen.getByRole('button', { name: 'Close' }))
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
      expect(onOpenChange).toHaveBeenLastCalledWith(false)
    })
  })

  describe('keyboard', () => {
    it('closes on Escape and reports the close once', async () => {
      const user = userEvent.setup()
      const onOpenChange = vi.fn()
      renderDialog({ defaultOpen: true, onOpenChange })
      await user.keyboard('{Escape}')
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
      expect(onOpenChange).toHaveBeenCalledTimes(1)
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })

    it('keeps a controlled dialog open on Escape when the parent ignores the request', async () => {
      const user = userEvent.setup()
      render(
        <Dialog open onOpenChange={vi.fn()}>
          <Dialog.Content>
            <Dialog.Title>Controlled</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      await user.keyboard('{Escape}')
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('moves focus into the dialog when it opens and restores it on close', async () => {
      const user = userEvent.setup()
      renderDialog()
      const trigger = screen.getByRole('button', { name: 'Open dialog' })
      await user.click(trigger)
      await waitFor(() => {
        expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement)
      })
      await user.keyboard('{Escape}')
      await waitFor(() => {
        expect(trigger).toHaveFocus()
      })
    })
  })

  describe('Dialog.Trigger', () => {
    it('wraps non-element children in a Button and exposes dialog ARIA state', async () => {
      const user = userEvent.setup()
      render(
        <Dialog>
          <Dialog.Trigger>Open text</Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      const trigger = screen.getByRole('button', { name: 'Open text' })
      expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
      expect(trigger).toHaveAttribute('aria-expanded', 'false')
      await user.click(trigger)
      expect(trigger).toHaveAttribute('aria-expanded', 'true')
    })

    it('preserves the child element attributes and onClick handler', async () => {
      const user = userEvent.setup()
      const onClick = vi.fn()
      render(
        <Dialog>
          <Dialog.Trigger>
            <Button className="open-button" onClick={onClick}>
              Open
            </Button>
          </Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      const trigger = screen.getByRole('button', { name: 'Open' })
      await user.click(trigger)
      expect(onClick).toHaveBeenCalledTimes(1)
      expect(trigger).toHaveClass('open-button')
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('does not open when the child onClick calls preventDefault', async () => {
      const user = userEvent.setup()
      render(
        <Dialog>
          <Dialog.Trigger>
            <Button
              onClick={(event: MouseEvent<HTMLButtonElement>) => {
                event.preventDefault()
              }}
            >
              Blocked
            </Button>
          </Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      await user.click(screen.getByRole('button', { name: 'Blocked' }))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  describe('Dialog.Close', () => {
    it('renders as type="button" so it never submits a surrounding form', async () => {
      const user = userEvent.setup()
      const onSubmit = vi.fn((event: SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault()
      })
      render(
        <form onSubmit={onSubmit}>
          <Dialog defaultOpen>
            <Dialog.Content>
              <Dialog.Title>Form</Dialog.Title>
              <Dialog.Close>Dismiss</Dialog.Close>
            </Dialog.Content>
          </Dialog>
        </form>,
      )
      const dismiss = screen.getByRole('button', { name: 'Dismiss' })
      expect(dismiss).toHaveAttribute('type', 'button')
      await user.click(dismiss)
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('renders custom children and uses the outline variant by default', () => {
      render(
        <Dialog defaultOpen>
          <Dialog.Content>
            <Dialog.Title>Notice</Dialog.Title>
            <Dialog.Close>Not now</Dialog.Close>
          </Dialog.Content>
        </Dialog>,
      )
      expect(screen.getByRole('button', { name: 'Not now' })).toHaveClass('m4x-button--outline')
    })

    it('does not close when its onClick calls preventDefault', async () => {
      const user = userEvent.setup()
      render(
        <Dialog defaultOpen>
          <Dialog.Content>
            <Dialog.Title>Notice</Dialog.Title>
            <Dialog.Close
              onClick={(event: MouseEvent<HTMLButtonElement>) => {
                event.preventDefault()
              }}
            >
              Stay
            </Dialog.Close>
          </Dialog.Content>
        </Dialog>,
      )
      await user.click(screen.getByRole('button', { name: 'Stay' }))
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })
  })

  describe('Dialog.Content close button', () => {
    it('renders an accessible close button by default that closes the dialog', async () => {
      const user = userEvent.setup()
      renderDialog({ defaultOpen: true })
      await user.click(screen.getByRole('button', { name: 'Close dialog' }))
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })

    it('hides the close button when showCloseButton is false', () => {
      render(
        <Dialog defaultOpen>
          <Dialog.Content showCloseButton={false}>
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      expect(screen.queryByRole('button', { name: 'Close dialog' })).not.toBeInTheDocument()
    })
  })

  describe('backdrop dismissal', () => {
    it('closes when the backdrop is clicked', async () => {
      const user = userEvent.setup()
      renderDialog({ defaultOpen: true })
      await user.click(getBackdrop())
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })

    it('does not close when clicking inside the content', async () => {
      const user = userEvent.setup()
      renderDialog({ defaultOpen: true })
      await user.click(screen.getByText('Body text'))
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('does not close on backdrop click when closeOnBackdropClick is false', async () => {
      const user = userEvent.setup()
      render(
        <Dialog defaultOpen>
          <Dialog.Content closeOnBackdropClick={false}>
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      await user.click(getBackdrop())
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('still closes with Escape when closeOnBackdropClick is false', async () => {
      const user = userEvent.setup()
      render(
        <Dialog defaultOpen>
          <Dialog.Content closeOnBackdropClick={false}>
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      await user.keyboard('{Escape}')
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
    })

    it('does not close when a pointer press starts inside the content and ends on the backdrop', () => {
      renderDialog({ defaultOpen: true })
      const body = screen.getByText('Body text')
      fireEvent.pointerDown(body)
      fireEvent.pointerUp(getBackdrop())
      fireEvent.click(getBackdrop())
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('names the dialog from Dialog.Title and describes it from Dialog.Description', () => {
      renderDialog({ defaultOpen: true })
      const dialog = screen.getByRole('dialog')
      expect(dialog).toHaveAccessibleName('Delete project?')
      expect(dialog).toHaveAccessibleDescription('This action cannot be undone.')
    })

    it('omits the description reference when no Dialog.Description is rendered', () => {
      render(
        <Dialog defaultOpen>
          <Dialog.Content>
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      expect(screen.getByRole('dialog')).not.toHaveAttribute('aria-describedby')
    })

    it('labels the close button and leaves its icon hidden from assistive technology', () => {
      renderDialog({ defaultOpen: true })
      const closeButton = screen.getByRole('button', { name: 'Close dialog' })
      expect(closeButton.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('Dialog.Content props', () => {
    it.each([
      ['small', 'm4x-dialog--small'],
      ['medium', 'm4x-dialog--medium'],
      ['large', 'm4x-dialog--large'],
    ] as const)('applies the %s size class', (size, className) => {
      render(
        <Dialog defaultOpen>
          <Dialog.Content size={size}>
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      expect(screen.getByRole('dialog')).toHaveClass('m4x-dialog', className)
    })

    it('defaults to the medium size', () => {
      renderDialog({ defaultOpen: true })
      expect(screen.getByRole('dialog')).toHaveClass('m4x-dialog--medium')
    })

    it('merges className and forwards HTML attributes to the popup element', () => {
      render(
        <Dialog defaultOpen>
          <Dialog.Content
            className="custom-dialog"
            id="delete-dialog"
            data-testid="delete-dialog"
            aria-label="Delete confirmation"
          >
            <Dialog.Title>Notice</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      const dialog = screen.getByTestId('delete-dialog')
      expect(dialog).toHaveClass('m4x-dialog', 'custom-dialog')
      expect(dialog).toHaveAttribute('id', 'delete-dialog')
      expect(dialog).toHaveAttribute('aria-label', 'Delete confirmation')
      expect(dialog).toHaveAccessibleName('Notice')
    })
  })

  describe('layout parts', () => {
    it('forwards className and HTML attributes from Header, Title, Description, and Footer', () => {
      render(
        <Dialog defaultOpen>
          <Dialog.Content>
            <Dialog.Header className="header" data-testid="header">
              <Dialog.Title className="title" data-testid="title">
                Notice
              </Dialog.Title>
              <Dialog.Description className="description" data-testid="description">
                Details
              </Dialog.Description>
            </Dialog.Header>
            <Dialog.Footer className="footer" data-testid="footer">
              <Dialog.Close>Done</Dialog.Close>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>,
      )
      expect(screen.getByTestId('header')).toHaveClass('m4x-dialog__header', 'header')
      expect(screen.getByTestId('title').tagName).toBe('H2')
      expect(screen.getByTestId('title')).toHaveClass('m4x-dialog__title', 'title')
      expect(screen.getByTestId('description').tagName).toBe('P')
      expect(screen.getByTestId('description')).toHaveClass(
        'm4x-dialog__description',
        'description',
      )
      expect(screen.getByTestId('footer')).toHaveClass('m4x-dialog__footer', 'footer')
    })
  })

  describe('morph', () => {
    function mockPopupSize(): void {
      vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockImplementation(function (
        this: HTMLElement,
      ) {
        return this.classList.contains('m4x-dialog') ? 400 : 0
      })
      vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (
        this: HTMLElement,
      ) {
        return this.classList.contains('m4x-dialog') ? 300 : 0
      })
    }

    function mockBoxes(): void {
      mockPopupSize()
      vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: Element,
      ) {
        if (this.classList.contains('trigger-a')) {
          return DOMRect.fromRect({ x: 100, y: 50, width: 100, height: 40 })
        }

        if (this.classList.contains('trigger-b')) {
          return DOMRect.fromRect({ x: 800, y: 600, width: 60, height: 60 })
        }

        if (this.classList.contains('m4x-dialog')) {
          return DOMRect.fromRect({ x: 300, y: 200, width: 400, height: 300 })
        }

        return DOMRect.fromRect({ x: 0, y: 0, width: 0, height: 0 })
      })
    }

    it('starts from the clicked trigger center and clamps the scale', async () => {
      const user = userEvent.setup()
      mockBoxes()
      render(
        <Dialog>
          <Dialog.Trigger>
            <Button className="trigger-a">Open first</Button>
          </Dialog.Trigger>
          <Dialog.Trigger>
            <Button className="trigger-b">Open second</Button>
          </Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Title>Morph</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )

      await user.click(screen.getByRole('button', { name: 'Open first' }))

      const dialog = screen.getByRole('dialog')
      expect(dialog.style.getPropertyValue('--_morph-x')).toBe('-350px')
      expect(dialog.style.getPropertyValue('--_morph-y')).toBe('-280px')
      expect(dialog.style.getPropertyValue('--_morph-sx')).toBe('0.25')
      expect(dialog.style.getPropertyValue('--_morph-sy')).toBe('0.15')
    })

    it('leaves the trigger inline style untouched', async () => {
      const user = userEvent.setup()
      render(
        <Dialog>
          <Dialog.Trigger>
            <Button style={{ opacity: 0.6 }}>Open dialog</Button>
          </Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Title>Style</Dialog.Title>
          </Dialog.Content>
        </Dialog>,
      )
      const trigger = screen.getByRole('button', { name: 'Open dialog' })

      await user.click(trigger)
      expect(trigger.style.opacity).toBe('0.6')

      await user.keyboard('{Escape}')
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })
      expect(trigger.style.opacity).toBe('0.6')
    })

    it('fades the trigger out and back with the motion tokens', async () => {
      const user = userEvent.setup()
      mockBoxes()
      const animations: {
        element: HTMLElement
        keyframes: Keyframe[]
        options: KeyframeAnimationOptions
      }[] = []
      const originalAnimate = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'animate')
      Object.defineProperty(HTMLElement.prototype, 'animate', {
        configurable: true,
        writable: true,
        value(this: HTMLElement, keyframes: Keyframe[], options: KeyframeAnimationOptions) {
          animations.push({ element: this, keyframes, options })

          return { cancel: vi.fn() }
        },
      })
      document.documentElement.style.setProperty('--m4x-duration-enter', '300ms')
      document.documentElement.style.setProperty('--m4x-easing-emphasized-decelerate', 'ease-out')
      document.documentElement.style.setProperty('--m4x-duration-exit', '120ms')
      document.documentElement.style.setProperty('--m4x-easing-emphasized-accelerate', 'ease-in')

      try {
        render(
          <Dialog>
            <Dialog.Trigger>
              <Button className="trigger-a">Open dialog</Button>
            </Dialog.Trigger>
            <Dialog.Content>
              <Dialog.Title>Morph</Dialog.Title>
            </Dialog.Content>
          </Dialog>,
        )
        const trigger = screen.getByRole('button', { name: 'Open dialog' })

        await user.click(trigger)
        expect(animations).toHaveLength(1)
        expect(animations[0]?.element).toBe(trigger)
        expect(animations[0]?.keyframes).toEqual([{ opacity: '1' }, { opacity: '0' }])
        expect(animations[0]?.options).toMatchObject({
          duration: 300,
          easing: 'ease-out',
          fill: 'forwards',
        })

        await user.keyboard('{Escape}')
        await waitFor(() => {
          expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
        })
        expect(animations).toHaveLength(2)
        expect(animations[1]?.element).toBe(trigger)
        expect(animations[1]?.keyframes.at(-1)).toEqual({ opacity: '1' })
        expect(animations[1]?.options).toMatchObject({
          duration: 120,
          easing: 'ease-in',
          fill: 'none',
        })
      } finally {
        if (originalAnimate) {
          Object.defineProperty(HTMLElement.prototype, 'animate', originalAnimate)
        } else {
          delete (HTMLElement.prototype as { animate?: unknown }).animate
        }

        document.documentElement.style.removeProperty('--m4x-duration-enter')
        document.documentElement.style.removeProperty('--m4x-easing-emphasized-decelerate')
        document.documentElement.style.removeProperty('--m4x-duration-exit')
        document.documentElement.style.removeProperty('--m4x-easing-emphasized-accelerate')
      }
    })

    it('keeps the measurement when the parent renders with a new callback ref', async () => {
      const user = userEvent.setup()
      mockPopupSize()
      let triggerRect = DOMRect.fromRect({ x: 100, y: 50, width: 100, height: 40 })
      vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: Element,
      ) {
        if (this.classList.contains('trigger-a')) {
          return triggerRect
        }

        if (this.classList.contains('m4x-dialog')) {
          return DOMRect.fromRect({ x: 300, y: 200, width: 400, height: 300 })
        }

        return DOMRect.fromRect({ x: 0, y: 0, width: 0, height: 0 })
      })

      function Harness() {
        const [count, setCount] = useState(0)

        return (
          <Dialog>
            <Dialog.Trigger>
              <Button className="trigger-a">Open dialog</Button>
            </Dialog.Trigger>
            <Dialog.Content ref={() => undefined}>
              <Dialog.Title>Ref</Dialog.Title>
              <button
                type="button"
                onClick={() => {
                  setCount((value) => value + 1)
                }}
              >
                Rerender {count}
              </button>
            </Dialog.Content>
          </Dialog>
        )
      }

      render(<Harness />)
      await user.click(screen.getByRole('button', { name: 'Open dialog' }))
      const dialog = screen.getByRole('dialog')
      expect(dialog.style.getPropertyValue('--_morph-x')).toBe('-350px')

      triggerRect = DOMRect.fromRect({ x: 0, y: 50, width: 100, height: 40 })
      await user.click(screen.getByRole('button', { name: /Rerender/ }))
      expect(dialog.style.getPropertyValue('--_morph-x')).toBe('-350px')
    })

    it('does not morph from a trigger that has unmounted', async () => {
      const user = userEvent.setup()
      mockBoxes()

      function Harness() {
        const [showTrigger, setShowTrigger] = useState(true)

        return (
          <>
            <button
              type="button"
              onClick={() => {
                setShowTrigger(false)
              }}
            >
              Remove trigger
            </button>
            <Dialog open={!showTrigger}>
              {showTrigger && (
                <Dialog.Trigger>
                  <Button className="trigger-a">Open dialog</Button>
                </Dialog.Trigger>
              )}
              <Dialog.Content>
                <Dialog.Title>Morph</Dialog.Title>
              </Dialog.Content>
            </Dialog>
          </>
        )
      }

      render(<Harness />)
      await user.click(screen.getByRole('button', { name: 'Remove trigger' }))

      const dialog = screen.getByRole('dialog')
      expect(dialog.style.getPropertyValue('--_morph-x')).toBe('')
      expect(dialog.style.getPropertyValue('--_morph-sx')).toBe('')
    })

    it('clears the morph when the trigger unmounts while the dialog is open', async () => {
      const user = userEvent.setup()
      mockBoxes()

      function Harness() {
        const [open, setOpen] = useState(false)
        const [showTrigger, setShowTrigger] = useState(true)

        return (
          <Dialog open={open} onOpenChange={setOpen}>
            {showTrigger && (
              <Dialog.Trigger>
                <Button className="trigger-a">Open dialog</Button>
              </Dialog.Trigger>
            )}
            <Dialog.Content>
              <Button
                onClick={() => {
                  setShowTrigger(false)
                }}
              >
                Remove trigger
              </Button>
            </Dialog.Content>
          </Dialog>
        )
      }

      render(<Harness />)
      await user.click(screen.getByRole('button', { name: 'Open dialog' }))
      const dialog = screen.getByRole('dialog')
      expect(dialog.style.getPropertyValue('--_morph-x')).toBe('-350px')

      await user.click(screen.getByRole('button', { name: 'Remove trigger' }))
      await user.keyboard('{Escape}')
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      })

      expect(dialog.style.getPropertyValue('--_morph-x')).toBe('')
      expect(dialog.style.getPropertyValue('--_morph-sx')).toBe('')
    })

    it('falls back to the remaining trigger when another unmounts', async () => {
      const user = userEvent.setup()
      mockBoxes()

      function Harness() {
        const [open, setOpen] = useState(false)
        const [showSecond, setShowSecond] = useState(true)

        return (
          <>
            <button
              type="button"
              onClick={() => {
                setOpen(true)
              }}
            >
              Open controlled
            </button>
            <button
              type="button"
              onClick={() => {
                setShowSecond(false)
              }}
            >
              Remove second trigger
            </button>
            <Dialog open={open} onOpenChange={setOpen}>
              <Dialog.Trigger>
                <Button className="trigger-a">First trigger</Button>
              </Dialog.Trigger>
              {showSecond && (
                <Dialog.Trigger>
                  <Button className="trigger-b">Second trigger</Button>
                </Dialog.Trigger>
              )}
              <Dialog.Content>
                <Dialog.Title>Morph</Dialog.Title>
              </Dialog.Content>
            </Dialog>
          </>
        )
      }

      render(<Harness />)
      await user.click(screen.getByRole('button', { name: 'Remove second trigger' }))
      await user.click(screen.getByRole('button', { name: 'Open controlled' }))

      const dialog = screen.getByRole('dialog')
      expect(dialog.style.getPropertyValue('--_morph-x')).toBe('-350px')
      expect(dialog.style.getPropertyValue('--_morph-y')).toBe('-280px')
    })
  })

  describe('compound component context', () => {
    it.each([
      ['Dialog.Trigger', () => <Dialog.Trigger>Open</Dialog.Trigger>],
      [
        'Dialog.Content',
        () => (
          <Dialog.Content>
            <p>Body</p>
          </Dialog.Content>
        ),
      ],
      ['Dialog.Title', () => <Dialog.Title>Title</Dialog.Title>],
      ['Dialog.Description', () => <Dialog.Description>Description</Dialog.Description>],
      ['Dialog.Close', () => <Dialog.Close>Close</Dialog.Close>],
    ])('throws when %s is used outside Dialog', (name, renderPart) => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)
      expect(() => render(renderPart())).toThrow(`${name} must be used within Dialog.`)

      consoleError.mockRestore()
    })
  })
  it('puts the focus on the element that initialFocus names', async () => {
    render(
      <Dialog defaultOpen>
        <Dialog.Content initialFocus={() => document.getElementById('second')}>
          <Dialog.Title>Pick</Dialog.Title>
          <button id="first" type="button">
            First
          </button>
          <button id="second" type="button">
            Second
          </button>
        </Dialog.Content>
      </Dialog>,
    )

    await waitFor(() => {
      expect(document.activeElement).toBe(document.getElementById('second'))
    })
  })
})

describe('Dialog close icon', () => {
  it('moves on hover, since a press takes it away', async () => {
    const user = userEvent.setup()
    render(
      <Dialog>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Content title="Title" />
      </Dialog>,
    )
    await user.click(screen.getByRole('button', { name: 'Open' }))

    expect(await screen.findByRole('button', { name: /close/i })).toHaveAttribute('data-icon-hover')
  })
})
