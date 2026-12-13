import {
  forwardRef,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Trace, type TraceListProps, type TraceProps } from '../trace/trace.js'

import './steps.css'

/** Props for {@link Steps}, in addition to native `ol` attributes. */
export type StepsProps = TraceListProps

/** Props for {@link Steps.Step}, in addition to those of {@link Trace}. */
export type StepsStepProps = Omit<TraceProps, 'children' | 'expandable'> & {
  /** What the step does, in a few words. */
  title: ReactNode
  /** Small text at the end of the row, such as how long it took. */
  meta?: ReactNode | undefined
  /** The detail of the step. When there is some, the step can be opened. */
  children?: ReactNode | undefined
}

const StepsStep = forwardRef<HTMLDivElement, StepsStepProps>(function StepsStep(
  { children, className, meta, title, ...props },
  ref,
) {
  const detail = children !== undefined && children !== null && children !== false

  return (
    <Trace
      {...props}
      ref={ref}
      className={classNames('m4x-steps__step', className)}
      expandable={detail}
    >
      <Trace.Trigger {...(meta !== undefined && { meta })}>{title}</Trace.Trigger>
      {detail && <Trace.Content>{children}</Trace.Content>}
    </Trace>
  )
})

const StepsRoot = forwardRef<HTMLOListElement, StepsProps>(function StepsRoot(
  { className, ...props },
  ref,
) {
  return <Trace.List {...props} ref={ref} className={classNames('m4x-steps', className)} />
})

/**
 * The steps of a task in order, joined by a line, each with its own status. A step that has detail
 * can be opened, and one that has none is plain text.
 */
export interface StepsComponent extends ForwardRefExoticComponent<
  StepsProps & RefAttributes<HTMLOListElement>
> {
  /** One step: its status, a title, and, when it has them, a detail that opens. */
  Step: typeof StepsStep
}

export const Steps: StepsComponent = Object.assign(StepsRoot, { Step: StepsStep })
