import { TabStrip, type TabStripGroup } from '@dotm4x/ui'
import { FileCode, FileText, Palette } from '@dotm4x/ui/icons'
import { type ReactElement, useState } from 'react'

const icons: { [name: string]: ReactElement } = {
  'readme.md': <FileText />,
  'components.tsx': <FileCode />,
  'tokens.css': <Palette />,
  'theme.css': <Palette />,
}

const previews: { [name: string]: string } = {
  'readme.md': 'Project overview',
  'components.tsx': 'Component definitions',
  'tokens.css': 'Design tokens',
  'theme.css': 'Theme styles',
}

export default function Groups() {
  const [order, setOrder] = useState(['readme.md', 'components.tsx', 'tokens.css', 'theme.css'])
  const [value, setValue] = useState<string | null>('components.tsx')
  const [pinned, setPinned] = useState(['readme.md'])
  const [groups, setGroups] = useState<TabStripGroup[]>([
    { label: 'Source', tabs: ['components.tsx'], value: 'source', color: 'info' },
    { label: 'Theme', tabs: ['tokens.css', 'theme.css'], value: 'theme', color: 'success' },
  ])

  function close(values: string[]) {
    const next = order.filter((tab) => !values.includes(tab))
    setOrder(next)
    setPinned(pinned.filter((tab) => !values.includes(tab)))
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
      aria-label="Project files"
      groups={groups}
      order={order}
      pinned={pinned}
      value={value}
      onClose={close}
      onGroupsChange={setGroups}
      onOrderChange={setOrder}
      onPinnedChange={setPinned}
      onValueChange={setValue}
    >
      {order.map((name) => (
        <TabStrip.Tab
          key={name}
          icon={icons[name]}
          label={name}
          preview={previews[name]}
          value={name}
        />
      ))}
    </TabStrip>
  )
}
