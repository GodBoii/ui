import { Dial } from '@dotm4x/ui'

export default function Disabled() {
  return <Dial label="Managed volume" defaultValue={60} disabled showValue />
}
