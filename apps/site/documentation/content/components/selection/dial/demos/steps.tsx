import { Dial } from '@dotm4x/ui'

export default function Steps() {
  return (
    <Dial
      label="Temperature"
      description="Choose a value in two-degree increments."
      min={10}
      max={30}
      step={2}
      largeStep={4}
      defaultValue={18}
      showValue
    />
  )
}
