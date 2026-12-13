import { Steps } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(28rem, 100%)' }}>
      <Steps aria-label="Task">
        <Steps.Step meta="0.4s" status="complete" title="Read the component" />
        <Steps.Step status="running" title="Write the test">
          Starting with the empty case, then the case with two items.
        </Steps.Step>
        <Steps.Step title="Run the suite" />
        <Steps.Step status="cancelled" title="Update the docs" />
      </Steps>
    </div>
  )
}
