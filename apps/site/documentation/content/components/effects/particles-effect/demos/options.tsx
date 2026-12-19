import { Button, Inline, ParticlesEffect } from '@dotm4x/ui'
import { Heart, Sparkles, Star } from '@dotm4x/ui/icons'

export default function Options() {
  return (
    <Inline gap={4}>
      <ParticlesEffect count={6} radius={32}>
        <Button variant="outline">
          <Heart />A few, close
        </Button>
      </ParticlesEffect>
      <ParticlesEffect count={28} radius={90}>
        <Button variant="outline">
          <Sparkles />
          Many, far
        </Button>
      </ParticlesEffect>
      <ParticlesEffect colors={['#f59e0b', '#ef4444', '#ec4899']}>
        <Button variant="outline">
          <Star />
          Warm colors
        </Button>
      </ParticlesEffect>
    </Inline>
  )
}
