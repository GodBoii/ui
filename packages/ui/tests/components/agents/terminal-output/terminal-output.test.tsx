import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { TerminalOutput } from '../../../../source/components/agents/terminal-output/index.js'

const esc = String.fromCharCode(27)

describe('TerminalOutput', () => {
  it('shows the command after a prompt, and what it wrote', () => {
    render(<TerminalOutput command="pnpm test" output={'PASS a\nPASS b'} />)

    expect(screen.getByText('pnpm test')).toBeInTheDocument()
    expect(screen.getByText('PASS a')).toBeInTheDocument()
    expect(screen.getByText('PASS b')).toBeInTheDocument()
  })

  it('is named Terminal when there is no command', () => {
    render(<TerminalOutput output="hi" />)

    expect(screen.getByText('Terminal')).toBeInTheDocument()
  })

  it('shows colors and keeps the escape sequences out of the text', () => {
    render(<TerminalOutput output={`${esc}[31mFAILED${esc}[0m`} />)

    const failed = screen.getByText('FAILED')

    expect(failed).toHaveAttribute('data-color', 'red')
    expect(failed.closest('pre')).not.toHaveTextContent('[31m')
  })

  it('says how the command ended, and marks a failure', () => {
    const { container, rerender } = render(<TerminalOutput exitCode={0} output="ok" />)

    expect(screen.getByText('Exit code 0')).toBeInTheDocument()
    expect(container.querySelector('[data-variant="danger"], .m4x-code-block--danger')).toBeNull()

    rerender(<TerminalOutput exitCode={2} output="boom" />)

    expect(screen.getByText('Exit code 2')).toBeInTheDocument()
    expect(
      container.querySelector('.m4x-code-block--danger, [data-variant="danger"]'),
    ).not.toBeNull()
  })

  it('is busy, with a spinner, while the command runs', () => {
    const { container } = render(<TerminalOutput output="building" streaming />)

    expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status', { name: 'Terminal' })).toBeInTheDocument()
  })

  it('has a button to copy the output', () => {
    render(<TerminalOutput output="x" />)

    expect(screen.getByRole('button', { name: /copy/i })).toBeInTheDocument()
  })
})
