import { Button, Inline, MagneticEffect } from '@dotm4x/ui'

export default function Strength() {
  return (
    <Inline gap={8}>
      {[0.15, 0.35, 0.7].map((strength) => (
        <MagneticEffect key={strength} strength={strength}>
          <Button variant="outline">{strength}</Button>
        </MagneticEffect>
      ))}
    </Inline>
  )
}
