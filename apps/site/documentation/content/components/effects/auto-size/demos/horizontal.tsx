import { AutoSize, Badge, Button, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Horizontal() {
  const [long, setLong] = useState(false)

  return (
    <Stack align="center">
      <AutoSize axis="horizontal">
        <Badge>{long ? 'Order shipped and on its way' : 'Shipped'}</Badge>
      </AutoSize>
      <Button
        size="small"
        variant="outline"
        onClick={() => {
          setLong(!long)
        }}
      >
        Change the text
      </Button>
    </Stack>
  )
}
