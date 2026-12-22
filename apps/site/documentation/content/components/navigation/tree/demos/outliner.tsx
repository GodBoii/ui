import { Button, moveTreeNode, Paragraph, Tree } from '@dotm4x/ui'
import type { TreeNode } from '@dotm4x/ui'
import { Box, Camera, Circle, Eye, EyeOff, Lightbulb, Plane } from '@dotm4x/ui/icons'
import { useState } from 'react'

const objectIcons = {
  camera: <Camera aria-hidden="true" />,
  light: <Lightbulb aria-hidden="true" />,
  box: <Box aria-hidden="true" />,
  plane: <Plane aria-hidden="true" />,
}

const initialItems: TreeNode[] = [
  {
    id: 'root',
    label: 'Root',
    icon: <Circle aria-hidden="true" />,
    children: [
      { id: 'camera', label: 'Camera', icon: objectIcons.camera },
      { id: 'light', label: 'Light', icon: objectIcons.light },
      { id: 'box', label: 'Box', icon: objectIcons.box },
      { id: 'plane', label: 'Plane', icon: objectIcons.plane },
    ],
  },
]

export default function Outliner() {
  const [items, setItems] = useState(initialItems)
  const [selected, setSelected] = useState<string[]>(['camera'])
  const [hidden, setHidden] = useState<{ [key: string]: boolean }>({})

  function withActions(nodes: TreeNode[]): TreeNode[] {
    return nodes.map((node) => {
      if (node.children) {
        return { ...node, children: withActions(node.children) }
      }

      const isHidden = hidden[node.id] ?? false
      const label = typeof node.label === 'string' ? node.label : node.id

      return {
        ...node,
        actions: (
          <Button
            aria-label={isHidden ? `Show ${label}` : `Hide ${label}`}
            aria-pressed={isHidden}
            data-icon-hover=""
            size="icon-small"
            variant="ghost"
            onClick={() => {
              setHidden((current) => ({ ...current, [node.id]: !isHidden }))
            }}
          >
            {isHidden ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </Button>
        ),
      }
    })
  }

  return (
    <>
      <Tree
        aria-label="Scene objects"
        defaultExpandedIds={['root']}
        items={withActions(items)}
        selectedIds={selected}
        selectionMode="multiple"
        showLines
        onMove={(move) => {
          setItems((current) => moveTreeNode(current, move))
        }}
        onSelectionChange={setSelected}
      />
      <Paragraph>Selected: {selected.length > 0 ? selected.join(', ') : 'none'}</Paragraph>
    </>
  )
}
