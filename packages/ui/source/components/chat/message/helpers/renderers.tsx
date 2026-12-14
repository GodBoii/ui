import type { ReactNode } from 'react'

import { File as FileIcon } from '../../../../icons/index.js'
import type {
  MessageFilePart,
  MessageImagePart,
  MessagePartBase,
  MessagePartRenderers,
  MessageTextPart,
} from '../types.js'

/** What a renderer is called with: only a part of the type it was registered for. */
type Renderer = (part: never, index: number) => ReactNode

/** The renderers by the type of part they show. */
export type PartLookup = Readonly<{ [key: string]: Renderer | undefined }>

/** Registered by type, a renderer only ever gets the part of that type. */
export function lookupOf<TPart extends MessagePartBase>(
  renderers: MessagePartRenderers<TPart>,
): PartLookup {
  return renderers
}

export function renderPart(renderer: Renderer, part: MessagePartBase, index: number): ReactNode {
  return (renderer as (part: MessagePartBase, index: number) => ReactNode)(part, index)
}

function text(part: MessageTextPart): ReactNode {
  return <p className="m4x-message__text">{part.text}</p>
}

function image(part: MessageImagePart): ReactNode {
  return <img alt={part.alt} className="m4x-message__image" loading="lazy" src={part.src} />
}

function file(part: MessageFilePart): ReactNode {
  const content = (
    <>
      <FileIcon aria-hidden="true" />
      <span className="m4x-message__file-name">{part.name}</span>
    </>
  )

  return part.href === undefined ? (
    <span className="m4x-message__file">{content}</span>
  ) : (
    <a className="m4x-message__file" download={part.name} href={part.href}>
      {content}
    </a>
  )
}

export const builtIn: PartLookup = { file, image, text }
