import { Tree } from '@dotm4x/ui'

const items = [
  {
    id: 'root',
    label: 'Root',
    children: [
      { id: 'camera', label: 'Camera' },
      { id: 'light', label: 'Light' },
      { id: 'box', label: 'Box' },
      { id: 'plane', label: 'Plane' },
    ],
  },
]

export default function Lines() {
  return <Tree aria-label="Scene" defaultExpandedIds={['root']} items={items} showLines />
}
