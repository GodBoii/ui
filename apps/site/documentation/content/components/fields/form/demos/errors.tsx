import { Button, Form, Input } from '@dotm4x/ui'
import { useState } from 'react'

export default function Errors() {
  const [taken, setTaken] = useState(false)

  return (
    <Form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        setTaken(new FormData(event.currentTarget).get('username') === 'ana')
      }}
    >
      <Input
        label="Username"
        name="username"
        defaultValue="ana"
        description="Try ana, then another name."
        error={taken ? 'That name is taken.' : undefined}
        onChange={() => {
          setTaken(false)
        }}
      />
      <Button type="submit">Claim</Button>
    </Form>
  )
}
