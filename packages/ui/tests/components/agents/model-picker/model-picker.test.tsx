import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ModelPicker } from '../../../../source/components/agents/model-picker/index.js'

const models = [
  { value: 'fast', label: 'Fast', provider: 'Acme', description: 'Quick answers' },
  { value: 'deep', label: 'Deep', provider: 'Acme', description: 'Hard problems' },
  { value: 'local', label: 'Local', provider: 'Self-hosted' },
]

describe('ModelPicker', () => {
  it('is a button named Model that shows a hint while nothing is chosen', () => {
    render(<ModelPicker models={models} />)

    expect(screen.getByRole('combobox', { name: 'Model' })).toHaveTextContent('Select a model')
  })

  it('shows the name of the chosen model', () => {
    render(<ModelPicker defaultValue="deep" models={models} />)

    expect(screen.getByRole('combobox', { name: 'Model' })).toHaveTextContent('Deep')
  })

  it('lists the models grouped by provider, each with its line', async () => {
    const user = userEvent.setup()
    render(<ModelPicker models={models} />)

    await user.click(screen.getByRole('combobox'))

    expect(await screen.findByText('Acme')).toBeInTheDocument()
    expect(screen.getByText('Self-hosted')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: /Fast/ })).toBeInTheDocument()
    expect(screen.getByText('Hard problems')).toBeInTheDocument()
  })

  it('reports the model that is chosen', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<ModelPicker models={models} onValueChange={onValueChange} />)

    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: /Local/ }))

    expect(onValueChange).toHaveBeenCalledWith('local')
  })

  it('lets the name and the hint change', () => {
    render(<ModelPicker label="Assistant" models={models} placeholder="Pick one" />)

    expect(screen.getByRole('combobox', { name: 'Assistant' })).toHaveTextContent('Pick one')
  })
})
