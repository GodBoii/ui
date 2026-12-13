import { Menubar } from '@dotm4x/ui'

export default function Fill() {
  return (
    <Menubar aria-label="Editor" fill>
      <Menubar.Menu label="File">
        <Menubar.Item>New file</Menubar.Item>
        <Menubar.Item>Open</Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="Edit">
        <Menubar.Item>Undo</Menubar.Item>
        <Menubar.Item>Redo</Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="View">
        <Menubar.Item>Zoom in</Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="Help">
        <Menubar.Item>Documentation</Menubar.Item>
      </Menubar.Menu>
    </Menubar>
  )
}
