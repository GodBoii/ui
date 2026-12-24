import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'

import { Button } from '../../actions/button/button.js'

import { Markdown } from './markdown.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Shows Markdown with the components of the library. It reads the text itself and never writes HTML, so raw HTML stays text and addresses that run code are refused.',
      },
    },
  },
  title: 'Components/Content/Markdown',
  component: Markdown,
  tags: ['autodocs'],
  argTypes: {
    streaming: {
      control: 'boolean',
      description: 'Whether the text is still arriving. What is open at the end is shown closed.',
    },
    breaks: {
      control: 'boolean',
      description: 'Whether a line break inside a paragraph is shown as a break.',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(36rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Markdown>

export default meta

type StoryCase = StoryObj<typeof meta>

const document = `# Release notes

This release changes **three things**: the *header*, the ~~old~~ footer, and the order of the \`cards\`. See [the guide](https://example.com/guide) for more.

## What to do

1. Update the package
2. Run the migration:

   \`\`\`sh
   pnpm dlx migrate --all
   \`\`\`

3. Check the list
   - [x] Header
   - [ ] Footer

> Nothing else moved, and the tokens are the same.

| Area   | Before | After |
| :----- | -----: | ----: |
| Header |     48 |    56 |
| Footer |     32 |    40 |

---

\`\`\`tsx
export function Example() {
  return <Button>Save</Button>
}
\`\`\``

export const Default: StoryCase = {
  args: { children: document },
  parameters: {
    docs: {
      description: {
        story:
          'Headings, emphasis, links, ordered and nested lists with tasks, a quote, a table, a rule, and highlighted code.',
      },
    },
  },
}

const answer =
  'Here is the **short version**: the `Message` component shows [its parts](https://example.com/parts) by their type.\n\n```ts\nconst part = { type: "text", text: "Hi" }\n```\n\nTry it with **your own** types.'

export const Streaming: StoryCase = {
  args: { children: '' },
  parameters: {
    docs: {
      description: {
        story:
          'The text arrives a few characters at a time. While it does, bold text, code, and links that are still open are shown closed instead of as symbols.',
      },
    },
  },
  render: (args) => {
    const [length, setLength] = useState(0)
    const [running, setRunning] = useState(false)

    useEffect(() => {
      if (!running) {
        return undefined
      }

      const timer = setInterval(() => {
        setLength((current) => {
          if (current >= answer.length) {
            setRunning(false)

            return current
          }

          return current + 3
        })
      }, 60)

      return () => {
        clearInterval(timer)
      }
    }, [running])

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <Button
            size="small"
            variant="outline"
            onClick={() => {
              setLength(0)
              setRunning(true)
            }}
          >
            {running ? 'Streaming…' : 'Stream'}
          </Button>
        </div>
        <Markdown {...args} streaming={running}>
          {answer.slice(0, length)}
        </Markdown>
      </div>
    )
  },
}

export const Components: StoryCase = {
  args: {
    children:
      '## A custom heading\n\nLinks open [in a card](https://example.com), and code is not highlighted.\n\n```sh\nls -la\n```',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Pass `components` to show an element your way, such as a heading, a link, or the whole code block.',
      },
    },
  },
  render: (args) => (
    <Markdown
      {...args}
      components={{
        heading: ({ children, level }) => (
          <p style={{ margin: 0, fontWeight: 600 }}>
            {`${'#'.repeat(level)} `}
            {children}
          </p>
        ),
        link: ({ children, href }) => (
          <a href={href} style={{ textDecoration: 'underline dotted' }}>
            {children} ↗
          </a>
        ),
        codeBlock: ({ code, language }) => (
          <pre style={{ margin: 0, padding: 12, border: '1px dashed currentColor' }}>
            {language}: {code}
          </pre>
        ),
      }}
    />
  ),
}

export const Safe: StoryCase = {
  args: {
    children:
      '[A link that runs code](javascript:alert(1)) shows its text alone. <script>alert(1)</script> and <b>HTML</b> stay text.',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Addresses that run code are refused and raw HTML is never written, so a text from anyone can be shown.',
      },
    },
  },
}
