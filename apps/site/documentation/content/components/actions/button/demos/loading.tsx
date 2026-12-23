import { Button } from '@dotm4x/ui'
import { useState } from 'react'

export default function Loading() {
  const [loading, setLoading] = useState(false)

  return (
    <Button
      loading={loading}
      onClick={() => {
        setLoading(true)
        // Stands for a request to a server.
        setTimeout(() => {
          setLoading(false)
        }, 1600)
      }}
    >
      Save changes
    </Button>
  )
}
