import { type ReactElement, useRef } from 'react'

import { actions } from './sketches/actions.tsx'
import { agents } from './sketches/agents.tsx'
import { backgrounds } from './sketches/backgrounds.tsx'
import { chat } from './sketches/chat.tsx'
import { content } from './sketches/content.tsx'
import { editor } from './sketches/editor.tsx'
import { effects } from './sketches/effects.tsx'
import { feedback } from './sketches/feedback.tsx'
import { fields } from './sketches/fields.tsx'
import { layout } from './sketches/layout.tsx'
import { navigation } from './sketches/navigation.tsx'
import { overlays } from './sketches/overlays.tsx'
import { selection } from './sketches/selection.tsx'
import { text } from './sketches/text.tsx'
import type { Sketches } from './types.ts'
import { useSketchMotion } from './use-sketch-motion.ts'

import './component-sketches.css'

export const sketches: Sketches = {
  ...actions,
  ...agents,
  ...backgrounds,
  ...chat,
  ...content,
  ...editor,
  ...effects,
  ...feedback,
  ...fields,
  ...layout,
  ...navigation,
  ...overlays,
  ...selection,
  ...text,
}

/** The components that only show something. Their sketches stay still, as they do. */
export const still: ReadonlySet<string> = new Set([
  'about-dialog',
  'badge',
  'banner',
  'breadcrumb',
  'callout',
  'card',
  'terminal-output',
  'diff',
  'context-meter',
  'code-block',
  'color-swatch',
  'container',
  'control-group',
  'description-list',
  'empty',
  'fieldset',
  'footer',
  'grid',
  'guide-frame',
  'ruler',
  'selection-box',
  'snap-guides',
  'drop-indicator',
  'connection',
  'header',
  'heading',
  'inline',
  'item',
  'label',
  'markdown',
  'meter',
  'pager',
  'paragraph',
  'qr-code',
  'quote',
  'separator',
  'shortcut',
  'shortcuts-dialog',
  'skip-link',
  'stack',
  'stat',
  'table',
  'text',
  'timeline',
  'toolbar',
  'welcome-dialog',
  'aspect-ratio',
  'center',
  'spacer',
  'split',
  'sticky',
])

/** A component drawn as a skeleton, which moves while its card is pointed at if it ever moves. */
export function ComponentSketch({ name }: { name: string }): ReactElement | null {
  const Sketch = sketches[name]
  const frame = useRef<HTMLDivElement>(null)
  useSketchMotion(frame)

  return Sketch ? (
    <div
      ref={frame}
      aria-hidden="true"
      className={`component-gallery__preview sketch${still.has(name) ? ' sketch--still' : ''}`}
    >
      <Sketch />
    </div>
  ) : null
}
