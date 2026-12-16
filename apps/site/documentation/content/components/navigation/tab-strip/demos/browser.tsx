import { TabStrip } from '@dotm4x/ui'
import { File, FileCode, FileText, Palette } from '@dotm4x/ui/icons'
import { type ReactElement, useState } from 'react'

const icons: { [name: string]: ReactElement } = {
  Overview: <File />,
  Inbox: <FileText />,
  Reports: <FileCode />,
  Settings: <Palette />,
}

const previews: { [name: string]: string } = {
  Overview: 'Workspace activity and summary',
  Inbox: 'Recent messages and mentions',
  Reports: 'Reports for this workspace',
  Settings: 'Workspace preferences',
}

export default function Browser() {
  const [order, setOrder] = useState(['Overview', 'Inbox', 'Reports', 'Settings'])
  const [value, setValue] = useState<string | null>('Overview')
  const [count, setCount] = useState(1)

  function close(values: string[]) {
    const next = order.filter((tab) => !values.includes(tab))
    setOrder(next)

    if (value !== null && values.includes(value)) {
      setValue(next[0] ?? null)
    }
  }

  return (
    <TabStrip
      aria-label="Workspace pages"
      addLabel="Open tab"
      order={order}
      value={value}
      onAdd={() => {
        const name = `New page ${String(count)}`
        setCount(count + 1)
        setOrder([...order, name])
        setValue(name)
      }}
      onClose={close}
      onOrderChange={setOrder}
      onValueChange={setValue}
    >
      {order.map((name) => (
        <TabStrip.Tab
          key={name}
          icon={icons[name] ?? <File />}
          label={name}
          preview={previews[name] ?? 'New page'}
          value={name}
        />
      ))}
    </TabStrip>
  )
}
