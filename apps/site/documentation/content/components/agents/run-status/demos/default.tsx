import { RunStatus } from '@dotm4x/ui'

export default function Default() {
  return <RunStatus elapsed={12.4} status="running" onStop={() => undefined} />
}
