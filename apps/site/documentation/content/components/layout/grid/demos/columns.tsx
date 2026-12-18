import { Badge, Grid } from '@dotm4x/ui'

export default function Columns() {
  return (
    <Grid columns={3} gap={3} style={{ inlineSize: '100%' }}>
      {['One', 'Two', 'Three', 'Four', 'Five'].map((name) => (
        <Badge key={name} variant="secondary">
          {name}
        </Badge>
      ))}
    </Grid>
  )
}
