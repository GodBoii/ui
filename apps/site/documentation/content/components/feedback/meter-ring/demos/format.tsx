import { MeterRing } from '@dotm4x/ui'

export default function Format() {
  return (
    <MeterRing
      showValue
      format={{ style: 'unit', unit: 'gigabyte' }}
      label="Storage used"
      max={128}
      value={48}
    />
  )
}
