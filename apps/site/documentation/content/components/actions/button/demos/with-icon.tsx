import { Button } from '@dotm4x/ui'
import { ArrowRight, Plus } from '@dotm4x/ui/icons'

export default function WithIcon() {
  return (
    <>
      <Button>
        <Plus aria-hidden="true" />
        New file
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRight aria-hidden="true" />
      </Button>
    </>
  )
}
