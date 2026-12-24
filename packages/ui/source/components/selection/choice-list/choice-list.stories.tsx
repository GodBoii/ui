import type { Meta, StoryObj } from '@storybook/react-vite'

import { ChoiceList } from './choice-list.js'

const meta = {
  title: 'Components/Selection/ChoiceList',
  component: ChoiceList,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Rows to choose one of.' } },
  },
} satisfies Meta<typeof ChoiceList>

export default meta

export const Default: StoryObj = {
  render: () => (
    <ChoiceList aria-label="Delivery" defaultValue="standard">
      <ChoiceList.Item value="standard">
        <ChoiceList.Title>Standard</ChoiceList.Title>
        <ChoiceList.Description>5 days, free</ChoiceList.Description>
      </ChoiceList.Item>
      <ChoiceList.Item value="express">
        <ChoiceList.Title>Express</ChoiceList.Title>
        <ChoiceList.Description>2 days, $12.00</ChoiceList.Description>
      </ChoiceList.Item>
    </ChoiceList>
  ),
}
