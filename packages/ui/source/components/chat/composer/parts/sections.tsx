import {
  forwardRef,
  type HTMLAttributes,
  type KeyboardEvent,
  useContext,
  useRef,
  useState,
} from 'react'

import { ArrowUp, File as FileIcon, Paperclip, Square, X } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/button.js'
import { Field } from '../../../fields/field/field.js'
import { assertDefined } from '../../../internal/helpers/assert-defined.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { omitUndefined } from '../../../internal/helpers/omit-undefined.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { composerContext, type ComposerState } from '../context.js'
import { messages } from '../messages.js'
import type {
  ComposerAttachmentProps,
  ComposerAttachmentsProps,
  ComposerAttachProps,
  ComposerInputProps,
  ComposerProps,
  ComposerSubmitProps,
} from '../types.js'

function useComposer(part: string): ComposerState {
  return assertDefined(
    useContext(composerContext),
    `Composer.${part} must be rendered inside Composer.`,
  )
}

export const ComposerRoot = forwardRef<HTMLFormElement, ComposerProps>(function ComposerRoot(
  {
    allowEmpty = false,
    busy = false,
    children,
    className,
    defaultValue = '',
    disabled = false,
    onStop,
    onSubmit,
    onValueChange,
    submitOnEnter = true,
    value,
    ...props
  },
  ref,
) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue)
  const current = value ?? uncontrolled
  const canSubmit = !disabled && !busy && (allowEmpty || current.trim() !== '')

  function change(next: string): void {
    setUncontrolled(next)
    onValueChange?.(next)
  }

  function submit(): void {
    if (!canSubmit) {
      return
    }

    onSubmit(current.trim())
    change('')
  }

  const context: ComposerState = {
    busy,
    canSubmit,
    disabled,
    submitOnEnter,
    value: current,
    change,
    stop: () => {
      onStop?.()
    },
    submit,
  }

  return (
    <composerContext.Provider value={context}>
      <form
        {...props}
        ref={ref}
        className={classNames('m4x-composer', className)}
        onSubmit={(event) => {
          event.preventDefault()
          submit()
        }}
      >
        <Field.Box
          className="m4x-composer__box"
          data-disabled={disabled || undefined}
          render={<div />}
        >
          {children}
        </Field.Box>
      </form>
    </composerContext.Provider>
  )
})

export const ComposerInput = forwardRef<HTMLTextAreaElement, ComposerInputProps>(
  function ComposerInput({ className, label, onKeyDown, placeholder, ...props }, ref) {
    const text = useMessages(messages)
    const composer = useComposer('Input')

    function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>): void {
      onKeyDown?.(event)

      if (event.key !== 'Enter' || event.defaultPrevented || event.nativeEvent.isComposing) {
        return
      }

      const sends = composer.submitOnEnter ? !event.shiftKey : event.ctrlKey || event.metaKey

      if (sends) {
        event.preventDefault()
        composer.submit()
      }
    }

    return (
      <textarea
        {...omitUndefined(props)}
        ref={ref}
        aria-label={label ?? text.label}
        className={classNames('m4x-field__control', 'm4x-composer__input', className)}
        disabled={composer.disabled}
        placeholder={placeholder ?? text.placeholder}
        rows={1}
        value={composer.value}
        onChange={(event) => {
          composer.change(event.currentTarget.value)
        }}
        onKeyDown={handleKeyDown}
      />
    )
  },
)

export const ComposerActions = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function ComposerActions({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={classNames('m4x-composer__actions', className)} />
  },
)

export const ComposerSubmit = forwardRef<HTMLButtonElement, ComposerSubmitProps>(
  function ComposerSubmit({ className, label, stopLabel, ...props }, ref) {
    const text = useMessages(messages)
    const composer = useComposer('Submit')

    return (
      <Button
        disabled={composer.busy ? false : !composer.canSubmit}
        {...props}
        ref={ref}
        aria-label={composer.busy ? (stopLabel ?? text.stop) : (label ?? text.send)}
        className={classNames('m4x-composer__submit', className)}
        size="icon"
        type={composer.busy ? 'button' : 'submit'}
        variant="primary"
        onClick={composer.busy ? composer.stop : undefined}
      >
        {composer.busy ? <Square aria-hidden="true" /> : <ArrowUp aria-hidden="true" />}
      </Button>
    )
  },
)

export const ComposerAttach = forwardRef<HTMLButtonElement, ComposerAttachProps>(
  function ComposerAttach(
    { accept, className, disabled, label, multiple = true, onFiles, ...props },
    ref,
  ) {
    const text = useMessages(messages)
    const composer = useComposer('Attach')
    const input = useRef<HTMLInputElement>(null)

    return (
      <>
        <Button
          {...props}
          ref={ref}
          aria-label={label ?? text.attach}
          className={classNames('m4x-composer__attach', className)}
          disabled={disabled ?? composer.disabled}
          size="icon-small"
          type="button"
          variant="ghost"
          onClick={() => {
            input.current?.click()
          }}
        >
          <Paperclip aria-hidden="true" />
        </Button>
        <input
          ref={input}
          hidden
          multiple={multiple}
          tabIndex={-1}
          type="file"
          {...omitUndefined({ accept })}
          onChange={(event) => {
            const files = Array.from(event.currentTarget.files ?? [])

            event.currentTarget.value = ''

            if (files.length > 0) {
              onFiles(files)
            }
          }}
        />
      </>
    )
  },
)

export const ComposerAttachments = forwardRef<HTMLUListElement, ComposerAttachmentsProps>(
  function ComposerAttachments({ className, ...props }, ref) {
    return (
      <ul {...props} ref={ref} className={classNames('m4x-composer__attachments', className)} />
    )
  },
)

export const ComposerAttachment = forwardRef<HTMLLIElement, ComposerAttachmentProps>(
  function ComposerAttachment({ children, className, name, onRemove, removeLabel, ...props }, ref) {
    const text = useMessages(messages)

    return (
      <li {...props} ref={ref} className={classNames('m4x-composer__attachment', className)}>
        {children ?? (
          <>
            <FileIcon aria-hidden="true" />
            <span className="m4x-composer__attachment-name">{name}</span>
          </>
        )}
        {onRemove && (
          <Button
            aria-label={removeLabel ?? text.remove(name)}
            className="m4x-composer__attachment-remove"
            size="icon-small"
            variant="ghost"
            onClick={onRemove}
          >
            <X aria-hidden="true" />
          </Button>
        )}
      </li>
    )
  },
)
