import { Button, Form, Inline, Input } from '@dotm4x/ui'

export default function Reset() {
  return (
    <Form
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <Input label="Name" name="name" defaultValue="Ana" />
      <Input label="City" name="city" defaultValue="Madrid" />
      <Inline gap={2}>
        <Button type="submit">Save</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </Inline>
    </Form>
  )
}
