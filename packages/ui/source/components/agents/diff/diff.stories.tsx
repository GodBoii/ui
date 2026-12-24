import type { Meta, StoryObj } from '@storybook/react-vite'

import { Diff } from './diff.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A change to a text, line by line, from a unified diff or from two texts to compare.',
      },
    },
  },
  title: 'Components/Agents/Diff',
  component: Diff,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(36rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Diff>

export default meta

type StoryCase = StoryObj<typeof meta>

const before = `export function Header() {
  return (
    <header className="header">
      <h1>Welcome</h1>
    </header>
  )
}`

const after = `export function Header({ title }: { title: string }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <nav />
    </header>
  )
}`

export const Default: StoryCase = {
  args: { after, before, filename: 'header.tsx' },
  parameters: {
    docs: {
      description: {
        story: 'Two texts to compare. Each line has a sign as well as a color.',
      },
    },
  },
}

export const Patch: StoryCase = {
  args: {
    filename: 'package.json',
    patch: [
      '--- a/package.json',
      '+++ b/package.json',
      '@@ -3,5 +3,5 @@',
      '   "name": "app",',
      '-  "version": "1.0.0",',
      '+  "version": "1.1.0",',
      '   "private": true,',
    ].join('\n'),
  },
  parameters: {
    docs: {
      description: {
        story:
          'A unified diff, such as the output of `git diff`, with the headers of the file left out.',
      },
    },
  },
}
