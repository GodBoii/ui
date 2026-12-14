import { Button, ParticlesEffect } from '@dotm4x/ui'
import { Heart } from '@dotm4x/ui/icons'

export default function Default() {
  return (
    <ParticlesEffect>
      <Button variant="outline">
        <Heart />
        Like
      </Button>
    </ParticlesEffect>
  )
}
