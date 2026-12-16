import { Button, Tooltip } from '@dotm4x/ui'
import { Plus } from '@dotm4x/ui/icons'

export default function IconOnly() {
  return (
    <Tooltip content="Add item">
      <Button size="icon" aria-label="Add item">
        <Plus aria-hidden="true" />
      </Button>
    </Tooltip>
  )
}
