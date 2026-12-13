import { Checkpoint } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Checkpoint meta="10:42" onRestore={() => undefined}>
        Before the migration
      </Checkpoint>
    </div>
  )
}
