import type { HTMLAttributes, ReactNode, Ref } from 'react'

/** Who a message comes from: the person looking at it, someone else, or the conversation itself. */
export type MessageFrom = 'self' | 'other' | 'system'

/** `bubble` puts the content on a surface. `plain` leaves it on the page, as most assistants do. */
export type MessageVariant = 'bubble' | 'plain'

/** Whether a message is present or leaving the conversation. */
export type MessagePresence = 'present' | 'exiting'

/** Props for {@link Message}, in addition to native `div` attributes. */
export type MessageProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Who the message comes from. It sets the side, the colors, and the order of the avatar.
   * @default `'other'`
   */
  from?: MessageFrom | undefined
  /**
   * Whether the content sits on a surface.
   * @default `'bubble'`
   */
  variant?: MessageVariant | undefined
  /** Whether the message is leaving. Keep it mounted until its opacity transition ends. */
  presence?: MessagePresence | undefined
  /** Called when the exit motion finishes, so the parent can remove the message. */
  onExitComplete?: (() => void) | undefined
}

/** Props for {@link Message.Time}, in addition to native `time` attributes. */
export type MessageTimeProps = Omit<HTMLAttributes<HTMLTimeElement>, 'children'> & {
  /** The moment the message was sent. A string is read as a date, such as an ISO timestamp. */
  value: Date | number | string
  /**
   * How the moment is written, as the options of `Intl.DateTimeFormat`.
   * @default `{ timeStyle: 'short' }`
   */
  format?: Intl.DateTimeFormatOptions | undefined
  /** Language and region of the text. Defaults to the one of the closest `LocaleProvider`. */
  locale?: string | undefined
}

/** The least a part of a message has: the `type` that picks how it is shown. */
export interface MessagePartBase {
  /** What the part is, such as `text`. A renderer is registered for each type. */
  readonly type: string
  /** Keeps the part in place when the parts change. Defaults to its position. */
  readonly id?: string | undefined
}

/** A piece of text. */
export interface MessageTextPart extends MessagePartBase {
  readonly type: 'text'
  readonly text: string
}

/** A picture. */
export interface MessageImagePart extends MessagePartBase {
  readonly type: 'image'
  readonly src: string
  /** What the picture shows. Leave it empty when the picture only decorates. */
  readonly alt: string
}

/** A file, as a link when it has an address. */
export interface MessageFilePart extends MessagePartBase {
  readonly type: 'file'
  readonly name: string
  /** Where the file can be downloaded. */
  readonly href?: string | undefined
}

/** The parts that `Message.Parts` shows without a renderer of your own. */
export type MessagePart = MessageTextPart | MessageImagePart | MessageFilePart

/** Shows one part. `index` is its position among the parts of the message. */
export type MessagePartRenderer<TPart extends MessagePartBase> = (
  part: TPart,
  index: number,
) => ReactNode

/** A renderer for each type of part, which takes the part of that type. */
export type MessagePartRenderers<TPart extends MessagePartBase> = {
  [TType in TPart['type']]?:
    MessagePartRenderer<Extract<TPart, { readonly type: TType }>> | undefined
}

/** Props for {@link Message.Parts}. */
export interface MessagePartsProps<TPart extends MessagePartBase = MessagePart> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  /** What the message holds, in order. */
  parts: readonly TPart[]
  /**
   * How each type of part is shown. They win over those of `Message.Renderers` and over the
   * built-in ones for `text`, `image`, and `file`.
   */
  renderers?: MessagePartRenderers<TPart> | undefined
  /** Shows a part that has no renderer. Without it, the part is left out. */
  fallback?: MessagePartRenderer<TPart> | undefined
  ref?: Ref<HTMLDivElement> | undefined
}

/** Props for {@link Message.Renderers}. */
export interface MessageRenderersProps<TPart extends MessagePartBase = MessagePart> {
  /** How each type of part is shown in every `Message.Parts` below. */
  renderers: MessagePartRenderers<TPart>
  children?: ReactNode | undefined
}
