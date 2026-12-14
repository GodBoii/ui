import {
  Approval,
  type ApprovalState,
  Avatar,
  Checkpoint,
  Citation,
  Composer,
  ContextMeter,
  Conversation,
  Diff,
  DropdownMenu,
  Markdown,
  Message,
  ModelPicker,
  Plan,
  Questionnaire,
  Reasoning,
  RunStatus,
  Sources,
  Steps,
  TerminalOutput,
  ToolCall,
  Typing,
} from '@dotm4x/ui'
import { useEffect, useState } from 'react'

// The same frame as the other blocks. Full screen, it has no edges.
const frame = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--m4x-spacing-3)',
  boxSizing: 'border-box',
  inlineSize: '100%',
  blockSize: 'var(--block-height, 44rem)',
  padding: 'var(--m4x-spacing-3)',
  border: 'var(--block-border, var(--m4x-border-width) solid var(--m4x-color-border))',
  borderRadius: 'var(--block-radius, var(--m4x-radius-lg))',
  overflow: 'hidden',
} as const

const models = [
  {
    description: 'Quick answers, low cost.',
    label: 'Haiku',
    provider: 'Anthropic',
    value: 'haiku',
  },
  {
    description: 'Balanced for everyday work.',
    label: 'Sonnet',
    provider: 'Anthropic',
    value: 'sonnet',
  },
  { description: 'For the hardest problems.', label: 'Opus', provider: 'Anthropic', value: 'opus' },
]

const thoughts =
  'The header lost its height after the last change. I should read the component and its tokens, ask which test runner to use, then fix it and run the suite.'

const terminal = [
  '$ vitest run header',
  ' RUN  v5.1.0',
  '',
  ' ✓ header.test.tsx (12 tests)',
  ' ✗ header.height.test.tsx (1 test)',
  '   expected 56 but received 48',
].join('\n')

const patch = [
  '--- a/header.css',
  '+++ b/header.css',
  '@@ -4,6 +4,6 @@',
  '   .header {',
  '     display: flex;',
  '-    block-size: 48px;',
  '+    block-size: var(--m4x-control-size-large);',
  '     padding-inline: var(--m4x-spacing-4);',
  '   }',
].join('\n')

const answer = `I fixed the **header height**. It was a fixed \`48px\`, so it ignored the theme.

- It now uses the \`--m4x-control-size-large\` token
- The suite passes: **13 of 13 tests**

\`\`\`css
.header { block-size: var(--m4x-control-size-large); }
\`\`\``

// Phases: 1 thinks, 2 asks, 3 reads, 4 runs, 5 asks to change the file, 6 answers, 7 is done.
const waits: { [phase: number]: number } = { 1: 2200, 3: 1600, 4: 2400 }

type Status = 'cancelled' | 'complete' | 'error' | 'pending' | 'running' | 'waiting'

function stage(phase: number, from: number, last: number, waits = false): Status {
  if (phase > last) {
    return 'complete'
  }

  if (phase >= from) {
    return waits ? 'waiting' : 'running'
  }

  return 'pending'
}

function overall(phase: number, denied: boolean): Status {
  if (phase === 2 || phase === 5) {
    return 'waiting'
  }

  if (phase >= 1 && phase <= 6) {
    return 'running'
  }

  if (phase === 7) {
    return denied ? 'cancelled' : 'complete'
  }

  return 'pending'
}

export default function Agent() {
  const [model, setModel] = useState<string | null>('sonnet')
  const [prompt, setPrompt] = useState<string | null>(null)
  const [phase, setPhase] = useState(0)
  const [runner, setRunner] = useState<string | null>(null)
  const [decision, setDecision] = useState<ApprovalState>('pending')
  const [typed, setTyped] = useState(0)

  useEffect(() => {
    const delay = waits[phase]

    if (delay === undefined) {
      return undefined
    }

    const timer = setTimeout(() => {
      setPhase(phase + 1)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 6) {
      return undefined
    }

    const timer = setInterval(() => {
      setTyped((current) => {
        if (current >= answer.length) {
          setPhase(7)

          return current
        }

        return current + 4
      })
    }, 40)

    return () => {
      clearInterval(timer)
    }
  }, [phase])

  const running = phase >= 1 && phase <= 6
  const waiting = phase === 2 || phase === 5
  const denied = decision === 'denied'
  const status = overall(phase, denied)
  const doing = [
    '',
    'Thinking',
    'Needs your answer',
    'Reading the files',
    'Running the tests',
    'Waiting for your approval',
    'Writing the answer',
    '',
  ][phase]

  function send(text: string) {
    setPrompt(text)
    setPhase(1)
    setRunner(null)
    setDecision('pending')
    setTyped(0)
  }

  return (
    <div style={frame}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        {phase === 0 ? (
          <span />
        ) : (
          <RunStatus status={status}>{doing === '' ? undefined : doing}</RunStatus>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <ContextMeter
            max={200000}
            style={{ minInlineSize: '9rem' }}
            used={prompt === null ? 1800 : 24000 + phase * 7000 + typed * 12}
          />
          <ModelPicker models={models} value={model} onValueChange={setModel} />
        </div>
      </div>

      <div style={{ flex: 1, minBlockSize: 0 }}>
        <Conversation label="Agent">
          {prompt === null ? (
            <Message variant="plain">
              <Message.Avatar>
                <Avatar>
                  <Avatar.Fallback>AI</Avatar.Fallback>
                </Avatar>
              </Message.Avatar>
              <Message.Body>
                <Message.Content>
                  Tell me what to change. Try “Fix the header height”.
                </Message.Content>
              </Message.Body>
            </Message>
          ) : (
            <>
              <Message from="self">
                <Message.Body>
                  <Message.Content>{prompt}</Message.Content>
                </Message.Body>
              </Message>
              <Message variant="plain">
                <Message.Avatar>
                  <Avatar>
                    <Avatar.Fallback>AI</Avatar.Fallback>
                  </Avatar>
                </Message.Avatar>
                <Message.Body style={{ inlineSize: '100%' }}>
                  <Message.Content style={{ inlineSize: '100%' }}>
                    <Reasoning duration={2} streaming={phase === 1}>
                      {thoughts}
                    </Reasoning>

                    {phase >= 2 && (
                      <Questionnaire
                        disabled={phase > 2}
                        title="Which test runner should I use?"
                        onSubmit={(answers) => {
                          setRunner(String(answers.runner))
                          setPhase(3)
                        }}
                      >
                        <Questionnaire.Question label="Test runner" name="runner" required>
                          <Questionnaire.Option
                            description="Already in the project"
                            label="Vitest"
                            value="vitest"
                          />
                          <Questionnaire.Option label="Jest" value="jest" />
                        </Questionnaire.Question>
                      </Questionnaire>
                    )}

                    {phase >= 3 && (
                      <Plan
                        completed={Math.min(Math.max(phase - 3, 0), 3)}
                        description={`Using ${runner ?? 'vitest'}.`}
                        title="Fix the header height"
                        total={4}
                      >
                        <Steps aria-label="Fix the header height">
                          <Steps.Step
                            status={stage(phase, 3, 3)}
                            title="Read the header and its styles"
                          />
                          <Steps.Step status={stage(phase, 4, 4)} title="Run the tests" />
                          <Steps.Step
                            status={denied && phase > 5 ? 'cancelled' : stage(phase, 5, 5, true)}
                            title="Change the height"
                          />
                          <Steps.Step
                            status={phase >= 7 ? 'complete' : 'pending'}
                            title="Write the answer"
                          />
                        </Steps>
                      </Plan>
                    )}

                    {phase >= 3 && (
                      <ToolCall
                        duration={phase > 3 ? 0.8 : undefined}
                        input={{ path: 'src/header/header.css' }}
                        name="read_file"
                        output="1 file, 18 lines"
                        status={phase > 3 ? 'complete' : 'running'}
                      />
                    )}

                    {phase >= 4 && (
                      <TerminalOutput
                        command={`${runner ?? 'vitest'} run header`}
                        output={
                          phase === 4 ? terminal.split('\n').slice(0, 3).join('\n') : terminal
                        }
                        streaming={phase === 4}
                        {...(phase > 4 && { exitCode: 1 })}
                      />
                    )}

                    {phase >= 5 && (
                      <Approval
                        description="It changes one line of header.css."
                        state={decision}
                        title="Edit src/header/header.css?"
                        onApprove={() => {
                          setDecision('approved')
                          setPhase(6)
                        }}
                        onDeny={() => {
                          setDecision('denied')
                          setPhase(7)
                        }}
                      >
                        <Diff filename="header.css" patch={patch} />
                      </Approval>
                    )}

                    {phase >= 6 && !denied && (
                      <>
                        <Checkpoint meta="just now" onRestore={() => undefined}>
                          Before the edit
                        </Checkpoint>
                        <Markdown streaming={phase === 6}>{answer.slice(0, typed)}</Markdown>
                      </>
                    )}

                    {phase === 7 && denied && (
                      <Markdown>
                        I did not change anything. Tell me if you want to try another way.
                      </Markdown>
                    )}

                    {phase === 7 && !denied && (
                      <>
                        <p style={{ margin: 0 }}>
                          Based on the tokens guide{' '}
                          <Citation
                            description="Controls take their height from the control-size tokens."
                            href="https://ui.dotm4x.com/documentation/guidelines"
                            index={1}
                            title="Guidelines"
                          />
                          .
                        </p>
                        <Sources>
                          <Sources.Item
                            description="How controls take their size."
                            href="https://ui.dotm4x.com/documentation/guidelines"
                            title="Guidelines"
                          />
                          <Sources.Item
                            href="https://ui.dotm4x.com/documentation/theming"
                            title="Theming"
                          />
                        </Sources>
                      </>
                    )}

                    {running && !waiting && phase !== 6 && <Typing />}
                  </Message.Content>
                </Message.Body>
              </Message>
            </>
          )}
          <Conversation.ScrollButton />
        </Conversation>
      </div>

      <Composer
        busy={running && !waiting}
        onStop={() => {
          setPhase(7)
          setDecision('denied')
        }}
        onSubmit={send}
      >
        <Composer.Input placeholder="Fix the header height" />
        <Composer.Actions>
          <DropdownMenu>
            <DropdownMenu.Trigger>
              <Composer.Add />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content side="top">
              <DropdownMenu.Item>Upload files</DropdownMenu.Item>
              <DropdownMenu.Item>Take a screenshot</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    </div>
  )
}
