import { Dial } from '@dotm4x/ui'

export default function WithDescription() {
  return (
    <Dial
      label="Volume"
      description="Adjust the output level of the selected device."
      defaultValue={55}
      showValue
    />
  )
}
