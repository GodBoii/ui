import { TabStrip } from '@dotm4x/ui'
import { FileCode, FileText, Palette } from '@dotm4x/ui/icons'
import { type ReactElement, useState } from 'react'

const icons: { [name: string]: ReactElement } = {
  'index.tsx': <FileCode />,
  'styles.css': <Palette />,
  'readme.md': <FileText />,
}

export default function Default() {
  const [order, setOrder] = useState(['index.tsx', 'styles.css', 'readme.md'])

  return (
    <TabStrip aria-label="Files" defaultValue="index.tsx" order={order} onOrderChange={setOrder}>
      {order.map((name) => (
        <TabStrip.Tab key={name} icon={icons[name]} label={name} value={name} />
      ))}
    </TabStrip>
  )
}
