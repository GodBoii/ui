import { useReducedMotion } from 'motion/react'
import {
  forwardRef,
  Fragment,
  type HTMLAttributes,
  type ReactElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { useLocale } from '../../../internal/i18n/context.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { useHighlightTarget } from '../../../internal/primitives/animated-highlight/use-highlight-target.js'
import { renderersContext } from '../context.js'
import { builtIn, lookupOf, renderPart } from '../helpers/renderers.js'
import type {
  MessagePart,
  MessagePartBase,
  MessagePartsProps,
  MessageProps,
  MessageRenderersProps,
  MessageTimeProps,
} from '../types.js'

export const MessageRoot = forwardRef<HTMLDivElement, MessageProps>(function MessageRoot(
  {
    className,
    from = 'other',
    onExitComplete,
    onTransitionEnd,
    presence = 'present',
    variant = 'bubble',
    ...props
  },
  ref,
) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (presence !== 'exiting' || !reduceMotion || !onExitComplete) {
      return undefined
    }

    const frame = requestAnimationFrame(onExitComplete)

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [onExitComplete, presence, reduceMotion])

  return (
    <div
      {...props}
      ref={ref}
      className={classNames('m4x-message', className)}
      data-from={from}
      data-presence={presence}
      data-variant={variant}
      inert={presence === 'exiting'}
      onTransitionEnd={(event) => {
        onTransitionEnd?.(event)

        if (
          presence === 'exiting' &&
          event.target === event.currentTarget &&
          event.propertyName === 'opacity'
        ) {
          onExitComplete?.()
        }
      }}
    />
  )
})

function section(name: string) {
  return forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function Section(
    { className, ...props },
    ref,
  ) {
    return <div {...props} ref={ref} className={classNames(`m4x-message__${name}`, className)} />
  })
}

export const MessageAvatar = section('avatar')
export const MessageBody = section('body')
export const MessageHeader = section('header')
export const MessageContent = section('content')

export const MessageActions = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function MessageActions(
    { children, className, onBlurCapture, onFocusCapture, onPointerLeave, onPointerOver, ...props },
    ref,
  ) {
    const container = useRef<HTMLDivElement>(null)
    const highlight = useHighlightTarget({
      containerRef: container,
      enabled: true,
      selector: 'button, a[href], [role="button"]',
    })
    const attach = useCallback(
      (element: HTMLDivElement | null) => {
        container.current = element

        if (typeof ref === 'function') {
          ref(element)
        } else if (ref) {
          ref.current = element
        }
      },
      [ref],
    )

    return (
      <div
        {...props}
        ref={attach}
        className={classNames('m4x-message__actions', className)}
        onBlurCapture={(event) => {
          onBlurCapture?.(event)
          highlight.handleBlurCapture(event)
        }}
        onFocusCapture={(event) => {
          onFocusCapture?.(event)
          highlight.handleFocusCapture(event)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          highlight.handlePointerLeave()
        }}
        onPointerOver={(event) => {
          onPointerOver?.(event)
          highlight.handlePointerOver(event)
        }}
      >
        <AnimatedHighlight followTargetShape />
        {children}
      </div>
    )
  },
)

export const MessageTime = forwardRef<HTMLTimeElement, MessageTimeProps>(function MessageTime(
  { className, format = { timeStyle: 'short' }, locale, value, ...props },
  ref,
) {
  const providerLocale = useLocale()
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  const language = locale ?? providerLocale

  return (
    <time
      title={new Intl.DateTimeFormat(language, { dateStyle: 'full', timeStyle: 'short' }).format(
        date,
      )}
      {...props}
      ref={ref}
      className={classNames('m4x-message__time', className)}
      dateTime={date.toISOString()}
    >
      {new Intl.DateTimeFormat(language, format).format(date)}
    </time>
  )
})

export function MessageParts<const TPart extends MessagePartBase = MessagePart>({
  className,
  fallback,
  parts,
  ref,
  renderers,
  ...props
}: MessagePartsProps<TPart>): ReactElement {
  const inherited = useContext(renderersContext)
  const own = renderers === undefined ? {} : lookupOf(renderers)

  return (
    <div {...props} ref={ref} className={classNames('m4x-message__parts', className)}>
      {parts.map((part, index) => {
        const renderer = own[part.type] ?? inherited[part.type] ?? builtIn[part.type]
        const key = part.id ?? index

        if (renderer) {
          return <Fragment key={key}>{renderPart(renderer, part, index)}</Fragment>
        }

        return fallback ? <Fragment key={key}>{fallback(part, index)}</Fragment> : null
      })}
    </div>
  )
}

export function MessageRenderers<TPart extends MessagePartBase = MessagePart>({
  children,
  renderers,
}: MessageRenderersProps<TPart>): ReactElement {
  const inherited = useContext(renderersContext)
  const merged = useMemo(() => ({ ...inherited, ...lookupOf(renderers) }), [inherited, renderers])

  return <renderersContext.Provider value={merged}>{children}</renderersContext.Provider>
}
