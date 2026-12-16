import { Inspector, NumberField } from '@dotm4x/ui'

export default function Example() {
  return (
    <Inspector.Root aria-label="Properties">
      <Inspector.Section title="Geometry">
        <NumberField label="Width" defaultValue={240} min={1} />
        <NumberField label="Height" defaultValue={120} min={1} />
      </Inspector.Section>
    </Inspector.Root>
  )
}
