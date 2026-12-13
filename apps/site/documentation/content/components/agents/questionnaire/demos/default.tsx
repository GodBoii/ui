import { Questionnaire, type QuestionnaireAnswer } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [sent, setSent] = useState<{ [name: string]: QuestionnaireAnswer } | null>(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 'min(32rem, 100%)' }}>
      <Questionnaire
        description="It changes how I write the code."
        disabled={sent !== null}
        title="A few questions before I start"
        onSkip={() => undefined}
        onSubmit={setSent}
      >
        <Questionnaire.Question label="Which framework do you use?" name="framework" required>
          <Questionnaire.Option description="Server and client" label="React" value="react" />
          <Questionnaire.Option description="Single-file components" label="Vue" value="vue" />
          <Questionnaire.Option label="Something else" value="other" />
        </Questionnaire.Question>
        <Questionnaire.Question kind="multiple" label="Which checks should I run?" name="checks">
          <Questionnaire.Option label="Lint" value="lint" />
          <Questionnaire.Option label="Tests" value="tests" />
          <Questionnaire.Option label="Types" value="types" />
        </Questionnaire.Question>
        <Questionnaire.Question
          kind="text"
          label="Anything else I should know?"
          name="notes"
          placeholder="Optional"
        />
      </Questionnaire>
      {sent !== null && <pre style={{ margin: 0 }}>{JSON.stringify(sent, null, 2)}</pre>}
    </div>
  )
}
