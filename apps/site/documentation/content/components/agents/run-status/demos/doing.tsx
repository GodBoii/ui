import { RunStatus } from '@dotm4x/ui'

export default function Doing() {
  return (
    <RunStatus elapsed={5} status="running">
      Searching the web
    </RunStatus>
  )
}
