import type { Meta, StoryObj } from '@storybook/react-vite'

import { TerminalOutput } from './terminal-output.js'

const esc = String.fromCharCode(27)

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The output of a command, with the command above it. It reads ANSI colors and follows the end of the output while the command runs.',
      },
    },
  },
  title: 'Components/Agents/Terminal Output',
  component: TerminalOutput,
  tags: ['autodocs'],
  argTypes: {
    streaming: { control: 'boolean', description: 'Whether the command is still running.' },
    exitCode: { control: 'number', description: 'How the command ended.' },
  },
  args: {
    command: 'pnpm test',
    output: `${esc}[1m RUN ${esc}[22m v5.1.0\n\n ${esc}[32m✓${esc}[39m header.test.tsx ${esc}[2m(12 tests)${esc}[22m\n ${esc}[32m✓${esc}[39m footer.test.tsx ${esc}[2m(4 tests)${esc}[22m\n\n${esc}[32m Tests  16 passed${esc}[39m`,
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(36rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TerminalOutput>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  args: { exitCode: 0 },
  parameters: {
    docs: {
      description: {
        story: 'A command that ended well: colors are read, and the exit code is shown.',
      },
    },
  },
}

export const Failed: StoryCase = {
  args: {
    command: 'pnpm build',
    exitCode: 1,
    output: `${esc}[31merror${esc}[39m TS2322: Type 'string' is not assignable to type 'number'.\n  at header.tsx:12`,
  },
  parameters: {
    docs: {
      description: {
        story: 'A command that failed: the window takes the color of danger.',
      },
    },
  },
}

export const Running: StoryCase = {
  args: { output: 'Building…\nCompiling 240 modules…', streaming: true },
  parameters: {
    docs: {
      description: {
        story: 'While it runs, a spinner is shown and the view follows the last line.',
      },
    },
  },
}
