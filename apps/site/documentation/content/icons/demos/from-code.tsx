import { Button } from '@dotm4x/ui'
import { Bell, useIconAnimation } from '@dotm4x/ui/icons'

export default function FromCode() {
  const bell = useIconAnimation()

  return (
    <>
      <Bell controls={bell} size={32} />
      <Button
        variant="outline"
        onClick={() => {
          bell.play().catch(() => undefined)
        }}
      >
        Receive a notification
      </Button>
    </>
  )
}
