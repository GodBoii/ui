import { PinPad } from '@dotm4x/ui'

export default function Unmasked() {
  return <PinPad label="Enter PIN" mask={false} defaultValue="12" />
}
