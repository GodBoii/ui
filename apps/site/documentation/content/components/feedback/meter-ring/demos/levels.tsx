import { MeterRing } from '@dotm4x/ui'

export default function Levels() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--m4x-spacing-6)',
      }}
    >
      <MeterRing showValue label="Load" value={42} />
      <MeterRing showValue label="Battery" value={86} variant="success" />
      <MeterRing showValue label="Disk" value={94} variant="danger" />
    </div>
  )
}
