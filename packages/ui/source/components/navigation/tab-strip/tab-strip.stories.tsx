import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { File, FileCode, FileJson, FileText, Palette } from '../../../icons/index.js'

import { TabStrip, type TabStripGroup } from './tab-strip.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A row of tabs that people put in order, close, and open a menu on, with a button to create more.',
      },
    },
  },
  title: 'Components/Tab Strip',
  component: TabStrip,
  tags: ['autodocs'],
  args: {
    order: ['index.tsx', 'styles.css', 'readme.md'],
    onOrderChange: () => undefined,
  },
} satisfies Meta<typeof TabStrip>

export default meta

type StoryCase = StoryObj<typeof meta>

const icons: { [name: string]: ReactElement } = {
  'index.tsx': <FileCode />,
  'styles.css': <Palette />,
  'readme.md': <FileText />,
  'package.json': <FileJson />,
}

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Drag a tab to move it, or press Alt and the arrow keys while it has the focus.',
      },
    },
  },
  render: () => {
    const [order, setOrder] = useState(['index.tsx', 'styles.css', 'readme.md'])

    return (
      <TabStrip aria-label="Files" defaultValue="index.tsx" order={order} onOrderChange={setOrder}>
        {order.map((name) => (
          <TabStrip.Tab key={name} icon={icons[name]} label={name} value={name} />
        ))}
      </TabStrip>
    )
  },
}

export const Editor: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Tabs that close, pin, and join groups from their context menu, with a button that creates a new one.',
      },
    },
  },
  render: () => {
    const [order, setOrder] = useState(['package.json', 'index.tsx', 'styles.css', 'readme.md'])
    const [value, setValue] = useState<string | null>('index.tsx')
    const [pinned, setPinned] = useState<string[]>(['package.json'])
    const [groups, setGroups] = useState<TabStripGroup[]>([])
    const [count, setCount] = useState(1)

    function close(values: string[]) {
      const next = order.filter((current) => !values.includes(current))
      setOrder(next)
      setPinned(pinned.filter((current) => !values.includes(current)))
      setGroups(
        groups
          .map((group) => ({ ...group, tabs: group.tabs.filter((tab) => !values.includes(tab)) }))
          .filter((group) => group.tabs.length > 0),
      )
      if (value !== null && values.includes(value)) {
        setValue(next[0] ?? null)
      }
    }

    return (
      <TabStrip
        aria-label="Files"
        groups={groups}
        order={order}
        pinned={pinned}
        value={value}
        onAdd={() => {
          const name = `untitled-${String(count)}.txt`
          setCount(count + 1)
          setOrder([...order, name])
          setValue(name)
        }}
        onClose={close}
        onGroupsChange={setGroups}
        onOrderChange={setOrder}
        onPinnedChange={setPinned}
        onValueChange={setValue}
      >
        {order.map((name) => (
          <TabStrip.Tab key={name} icon={icons[name] ?? <File />} label={name} value={name} />
        ))}
      </TabStrip>
    )
  },
}
