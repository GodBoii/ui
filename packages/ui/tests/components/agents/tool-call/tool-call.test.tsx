import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { ToolCall } from '../../../../source/components/agents/tool-call/index.js'

describe('ToolCall', () => {
  it('shows the name, the status, and how long it took', () => {
    render(<ToolCall duration={1.5} name="search_web" status="complete" />)

    expect(screen.getByRole('button', { name: /search_web/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Complete' })).toBeInTheDocument()
    expect(screen.getByText('1.5s')).toBeInTheDocument()
  })

  it('is running by default', () => {
    render(<ToolCall name="search_web" />)

    expect(screen.getByRole('img', { name: 'Running' })).toBeInTheDocument()
  })

  it('shows the input and the output when opened, objects as JSON and texts as they are', async () => {
    const user = userEvent.setup()
    render(
      <ToolCall
        input={{ query: 'dotm4x' }}
        name="search_web"
        output="3 results"
        status="complete"
      />,
    )

    await user.click(screen.getByRole('button', { name: /search_web/ }))

    expect(screen.getByRole('heading', { name: 'Input' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Output' })).toBeInTheDocument()
    expect(screen.getByText(/"query"/)).toBeInTheDocument()
    expect(screen.getByText('3 results')).toBeInTheDocument()
  })

  it('shows the error in place of the output, and marks the call as failed', () => {
    render(<ToolCall error="Timed out" name="search_web" output="ignored" />)

    expect(screen.getByRole('alert')).toHaveTextContent('Timed out')
    expect(screen.getByRole('img', { name: 'Failed' })).toBeInTheDocument()
    expect(screen.queryByText('ignored')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Output' })).not.toBeInTheDocument()
  })

  it('shows nothing for an input it was not given', () => {
    render(<ToolCall name="ping" status="complete" />)

    expect(screen.queryByRole('heading', { name: 'Input' })).not.toBeInTheDocument()
  })

  it('shows a value that cannot become JSON as text', async () => {
    const user = userEvent.setup()
    const circular: { self?: unknown } = {}

    circular.self = circular
    render(<ToolCall input={circular} name="loop" status="complete" />)

    await user.click(screen.getByRole('button', { name: /loop/ }))

    expect(screen.getByRole('heading', { name: 'Input' })).toBeInTheDocument()
  })

  it('shows more content after the input and the output', () => {
    render(
      <ToolCall name="render" status="complete">
        <p>A preview</p>
      </ToolCall>,
    )

    expect(screen.getByText('A preview')).toBeInTheDocument()
  })
})
