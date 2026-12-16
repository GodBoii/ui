import { TabStrip, type TabStripGroup } from '@dotm4x/ui'
import { File, FileCode, FileJson, FileText, Palette } from '@dotm4x/ui/icons'
import { type ReactElement, useState } from 'react'

const icons: { [name: string]: ReactElement } = {
  'index.tsx': <FileCode />,
  'styles.css': <Palette />,
  'readme.md': <FileText />,
  'package.json': <FileJson />,
}

const descriptions: { [name: string]: string } = {
  'index.tsx': 'Application entry point',
  'styles.css': 'Shared application styles',
  'readme.md': 'Project documentation',
  'package.json': 'Package metadata and dependencies',
}

export default function Editor() {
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
        <TabStrip.Tab
          key={name}
          icon={icons[name] ?? <File />}
          label={name}
          preview={descriptions[name] ?? 'New file'}
          value={name}
        />
      ))}
    </TabStrip>
  )
}
