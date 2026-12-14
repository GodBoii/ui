import { Badge } from '@dotm4x/ui'
import { Check } from '@dotm4x/ui/icons'

export default function WithIcon() {
  return (
    <Badge variant="success">
      <Check aria-hidden="true" />
      Verified
    </Badge>
  )
}
