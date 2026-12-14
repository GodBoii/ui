import {
  type FormHTMLAttributes,
  forwardRef,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type ReactNode,
  type RefAttributes,
  useCallback,
  useContext,
  useEffect,
  useId,
  useState,
} from 'react'

import { Button } from '../../actions/button/button.js'
import { Textarea } from '../../fields/textarea/textarea.js'
import { assertDefined } from '../../internal/helpers/assert-defined.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { CheckboxGroup } from '../../selection/checkbox-group/checkbox-group.js'
import { ChoiceList } from '../../selection/choice-list/choice-list.js'

import { questionContext, questionnaireContext, type QuestionnaireState } from './context.js'
import { messages } from './messages.js'

import './questionnaire.css'

/** What someone answered: one value, several, or a text. */
export type QuestionnaireAnswer = string | string[]

/** Props for {@link Questionnaire}, in addition to native `form` attributes. */
export type QuestionnaireProps = Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit' | 'title'> & {
  /** Called with the answers, by the `name` of each question, when someone sends them. */
  onSubmit: (answers: { [name: string]: QuestionnaireAnswer }) => void
  /** What the assistant needs to know, as a title. */
  title?: ReactNode | undefined
  /** Why it asks. */
  description?: ReactNode | undefined
  /** Called when someone prefers not to answer. Without it, there is no skip button. */
  onSkip?: (() => void) | undefined
  /** Text of the submit button. Defaults to the translated `Submit`. */
  submitLabel?: string | undefined
  /** Text of the skip button. Defaults to the translated `Skip`. */
  skipLabel?: string | undefined
  /**
   * Whether it can no longer be answered, as after it was sent.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** One `Questionnaire.Question` for each thing to ask. */
  children?: ReactNode | undefined
}

/** Props for {@link Questionnaire.Question}, in addition to native `fieldset` attributes. */
export type QuestionnaireQuestionProps = Omit<
  FormHTMLAttributes<HTMLFieldSetElement>,
  'children' | 'name' | 'onSubmit'
> & {
  /** Identifies the question in the answers. It must be different from the other questions. */
  name: string
  /** The question. */
  label: ReactNode
  /**
   * What kind of answer it takes: one of the options, several of them, or a text.
   * @default `'single'`
   */
  kind?: 'multiple' | 'single' | 'text' | undefined
  /**
   * Whether the questionnaire can be sent without an answer to it.
   * @default `false`
   */
  required?: boolean | undefined
  /** Shown in the field of a `text` question while it is empty. */
  placeholder?: string | undefined
  /** One `Questionnaire.Option` for each choice. A `text` question has none. */
  children?: ReactNode | undefined
}

/** Props for {@link Questionnaire.Option}. */
export interface QuestionnaireOptionProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'title'
> {
  /** What choosing it answers. */
  value: string
  /** The choice. */
  label: ReactNode
  /** A line under the choice that says what it means. */
  description?: ReactNode | undefined
}

function filled(answer: QuestionnaireAnswer | undefined): boolean {
  return Array.isArray(answer) ? answer.length > 0 : (answer ?? '').trim() !== ''
}

const QuestionnaireRoot = forwardRef<HTMLFormElement, QuestionnaireProps>(
  function QuestionnaireRoot(
    {
      children,
      className,
      description,
      disabled = false,
      onSkip,
      onSubmit,
      skipLabel,
      submitLabel,
      title,
      ...props
    },
    ref,
  ) {
    const text = useMessages(messages)
    const titleId = useId()
    const [answers, setAnswers] = useState<{ [name: string]: QuestionnaireAnswer }>({})
    const [required, setRequired] = useState<readonly string[]>([])
    const ready = required.every((name) => filled(answers[name]))

    const register = useCallback((name: string) => {
      setRequired((current) => [...current, name])

      return () => {
        setRequired((current) => current.filter((item) => item !== name))
      }
    }, [])
    const set = useCallback((name: string, answer: QuestionnaireAnswer) => {
      setAnswers((current) => ({ ...current, [name]: answer }))
    }, [])
    const state: QuestionnaireState = { answers, disabled, register, set }

    return (
      <questionnaireContext.Provider value={state}>
        <form
          {...props}
          ref={ref}
          aria-labelledby={title === undefined ? undefined : titleId}
          className={classNames('m4x-questionnaire', className)}
          onSubmit={(event) => {
            event.preventDefault()

            if (!disabled && ready) {
              onSubmit(answers)
            }
          }}
        >
          {(title !== undefined || description !== undefined) && (
            <div className="m4x-questionnaire__header">
              {title !== undefined && (
                <div className="m4x-questionnaire__title" id={titleId}>
                  {title}
                </div>
              )}
              {description !== undefined && (
                <div className="m4x-questionnaire__description">{description}</div>
              )}
            </div>
          )}
          {children}
          <div className="m4x-questionnaire__actions">
            {onSkip && (
              <Button disabled={disabled} size="small" variant="ghost" onClick={onSkip}>
                {skipLabel ?? text.skip}
              </Button>
            )}
            <Button disabled={disabled || !ready} size="small" type="submit">
              {submitLabel ?? text.submit}
            </Button>
          </div>
        </form>
      </questionnaireContext.Provider>
    )
  },
)

const QuestionnaireQuestion = forwardRef<HTMLFieldSetElement, QuestionnaireQuestionProps>(
  function QuestionnaireQuestion(
    { children, className, kind = 'single', label, name, placeholder, required = false, ...props },
    ref,
  ) {
    const root = assertDefined(
      useContext(questionnaireContext),
      'Questionnaire.Question must be rendered inside Questionnaire.',
    )
    const { register } = root
    const answer = root.answers[name]

    useEffect(() => (required ? register(name) : undefined), [name, register, required])

    return (
      <questionContext.Provider value={{ kind, name }}>
        <fieldset
          {...props}
          ref={ref}
          className={classNames('m4x-questionnaire__question', className)}
          disabled={root.disabled}
        >
          {kind === 'text' ? (
            <Textarea
              autoSize
              label={label}
              resize="none"
              rows={2}
              value={typeof answer === 'string' ? answer : ''}
              onChange={(event) => {
                root.set(name, event.currentTarget.value)
              }}
              {...(placeholder !== undefined && { placeholder })}
            />
          ) : (
            <>
              <legend className="m4x-questionnaire__label">{label}</legend>
              {kind === 'multiple' ? (
                <CheckboxGroup
                  value={Array.isArray(answer) ? answer : []}
                  onValueChange={(value) => {
                    root.set(name, value)
                  }}
                >
                  {children}
                </CheckboxGroup>
              ) : (
                <ChoiceList
                  aria-label={typeof label === 'string' ? label : name}
                  value={typeof answer === 'string' ? answer : ''}
                  onValueChange={(value) => {
                    root.set(name, value)
                  }}
                >
                  {children}
                </ChoiceList>
              )}
            </>
          )}
        </fieldset>
      </questionContext.Provider>
    )
  },
)

const QuestionnaireOption = forwardRef<HTMLElement, QuestionnaireOptionProps>(
  function QuestionnaireOption({ description, label, value, ...props }, ref) {
    const question = assertDefined(
      useContext(questionContext),
      'Questionnaire.Option must be rendered inside Questionnaire.Question.',
    )

    return question.kind === 'multiple' ? (
      <CheckboxGroup.Item
        {...props}
        ref={ref as React.Ref<HTMLInputElement>}
        description={description}
        label={label}
        value={value}
      />
    ) : (
      <ChoiceList.Item {...props} ref={ref as React.Ref<HTMLButtonElement>} value={value}>
        <ChoiceList.Title>{label}</ChoiceList.Title>
        {description !== undefined && (
          <ChoiceList.Description>{description}</ChoiceList.Description>
        )}
      </ChoiceList.Item>
    )
  },
)

/**
 * Questions that an assistant needs answered before it goes on: each takes one of some options,
 * several of them, or a text. It can be sent only when the required questions have an answer, and
 * it gives the answers by the name of each question.
 */
export interface QuestionnaireComponent extends ForwardRefExoticComponent<
  QuestionnaireProps & RefAttributes<HTMLFormElement>
> {
  /** One thing to ask, with its options. */
  Question: typeof QuestionnaireQuestion
  /** One choice of a question that takes one answer or several. */
  Option: typeof QuestionnaireOption
}

export const Questionnaire: QuestionnaireComponent = Object.assign(QuestionnaireRoot, {
  Question: QuestionnaireQuestion,
  Option: QuestionnaireOption,
})
