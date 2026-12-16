import { Button } from '@dotm4x/ui'
import { LoaderCircle } from '@dotm4x/ui/icons'

export default function Progress() {
  return (
    <Button disabled variant="outline">
      <LoaderCircle animate aria-hidden="true" />
      Saving
    </Button>
  )
}
