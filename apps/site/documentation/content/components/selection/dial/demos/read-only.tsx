import { Dial } from '@dotm4x/ui'

export default function ReadOnly() {
  return (
    <Dial
      label="Fixed playback speed"
      min={0.5}
      max={2}
      step={0.25}
      defaultValue={1}
      readOnly
      showValue
    />
  )
}
