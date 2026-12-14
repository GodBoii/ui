import { Plan, Steps } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 'min(30rem, 100%)' }}>
      <Plan
        completed={2}
        description="Three small changes, then the tests."
        title="Fix the header"
        total={4}
      >
        <Steps aria-label="Fix the header">
          <Steps.Step status="complete" title="Find the header component" />
          <Steps.Step status="complete" title="Change its height token" />
          <Steps.Step status="running" title="Update the story" />
          <Steps.Step title="Run the tests" />
        </Steps>
      </Plan>
    </div>
  )
}
