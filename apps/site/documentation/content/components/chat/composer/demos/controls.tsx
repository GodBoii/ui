import { Button, Composer } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controls() {
  const [search, setSearch] = useState(false)

  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Composer onSubmit={() => undefined}>
        <Composer.Input />
        <Composer.Actions>
          <Composer.Add onClick={() => undefined} />
          <Button
            aria-pressed={search}
            size="small"
            variant={search ? 'secondary' : 'ghost'}
            onClick={() => {
              setSearch(!search)
            }}
          >
            Search the web
          </Button>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    </div>
  )
}
