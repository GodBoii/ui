import { MeterRing } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--m4x-spacing-6)',
      }}
    >
      <MeterRing showValue aria-label="Small" size="small" value={30} />
      <MeterRing showValue aria-label="Medium" size="medium" value={60} />
      <MeterRing showValue aria-label="Large" size="large" value={90} />
    </div>
  )
}
