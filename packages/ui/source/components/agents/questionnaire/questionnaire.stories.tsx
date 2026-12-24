import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Questionnaire, type QuestionnaireAnswer } from './questionnaire.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Questions that an assistant needs answered before it goes on: one of some options, several of them, or a text.',
      },
    },
  },
  title: 'Components/Agents/Questionnaire',
  component: Questionnaire,
  tags: ['autodocs'],
  args: { onSubmit: () => undefined },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(32rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Questionnaire>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Answer the required question to enable the button. The answers are given by the name of each question.',
      },
    },
  },
  render: (args) => {
    const [sent, setSent] = useState<{ [name: string]: QuestionnaireAnswer } | null>(null)

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Questionnaire
          {...args}
          description="It changes how I write the code."
          disabled={sent !== null}
          title="A few questions before I start"
          onSkip={() => undefined}
          onSubmit={setSent}
        >
          <Questionnaire.Question label="Which framework do you use?" name="framework" required>
            <Questionnaire.Option description="Server and client" label="React" value="react" />
            <Questionnaire.Option description="Single-file components" label="Vue" value="vue" />
            <Questionnaire.Option label="Something else" value="other" />
          </Questionnaire.Question>
          <Questionnaire.Question kind="multiple" label="Which checks should I run?" name="checks">
            <Questionnaire.Option label="Lint" value="lint" />
            <Questionnaire.Option label="Tests" value="tests" />
            <Questionnaire.Option label="Types" value="types" />
          </Questionnaire.Question>
          <Questionnaire.Question
            kind="text"
            label="Anything else I should know?"
            name="notes"
            placeholder="Optional"
          />
        </Questionnaire>
        {sent !== null && <pre style={{ margin: 0 }}>{JSON.stringify(sent, null, 2)}</pre>}
      </div>
    )
  },
}
