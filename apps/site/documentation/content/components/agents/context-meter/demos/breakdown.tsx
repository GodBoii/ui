import { ContextMeter } from '@dotm4x/ui'

export default function Breakdown() {
  return (
    <div style={{ width: 'min(20rem, 100%)' }}>
      <ContextMeter
        breakdown={[
          { label: 'Messages', value: 41200 },
          { label: 'Tools', value: 12700 },
          { label: 'Files', value: 8500 },
        ]}
        max={200000}
        used={62400}
      />
    </div>
  )
}
