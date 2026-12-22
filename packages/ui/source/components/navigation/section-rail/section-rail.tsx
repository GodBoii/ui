import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  forwardRef,
  type KeyboardEvent,
  useRef,
  useState,
} from 'react'

import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './section-rail.css'

export interface SectionRailItem {
  readonly id: string
  readonly label: string
  readonly description?: string
  readonly meta?: string
}

export interface SectionRailProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'onSelect'> {
  readonly items: readonly SectionRailItem[]
  readonly activeId?: string
  readonly defaultActiveId?: string
  readonly onSelect?: (item: SectionRailItem, index: number) => void
  readonly side?: 'start' | 'end'
  readonly formatCount?: (index: number, total: number) => string
}

/**
 * Vertical dot navigator for jumping between sections (chat turns, markdown headings, docs).
 * Hovering or focusing a dot reveals a preview card styled like `NavigationMenu` dropdowns.
 */
export const SectionRail = forwardRef<HTMLElement, SectionRailProps>(function SectionRail(
  {
    items,
    activeId,
    defaultActiveId,
    onSelect,
    side = 'end',
    formatCount,
    className,
    'aria-label': ariaLabelProp,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const ariaLabel = ariaLabelProp ?? text.sections
  const countLabel = formatCount ?? text.count
  const [uncontrolledActiveId, setUncontrolledActiveId] = useState(defaultActiveId ?? items[0]?.id)
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const [previewOffset, setPreviewOffset] = useState({ highlightY: 0, previewY: 0 })
  const [instant, setInstant] = useState(true)
  const [lastPreviewIndex, setLastPreviewIndex] = useState<number | null>(null)
  const listRef = useRef<HTMLOListElement | null>(null)
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([])

  const currentId = activeId ?? uncontrolledActiveId
  const shownIndex = previewIndex ?? lastPreviewIndex
  const previewItem = shownIndex === null ? null : (items[shownIndex] ?? null)

  function openPreview(index: number): void {
    const dot = dotRefs.current[index]
    const list = listRef.current

    if (dot && list) {
      const listRect = list.getBoundingClientRect()
      const dotRect = dot.getBoundingClientRect()
      const highlightY = dotRect.top - listRect.top
      const previewY = highlightY + dotRect.height / 2
      setPreviewOffset({ highlightY, previewY })
    }

    setInstant(previewIndex === null)
    setPreviewIndex(index)
    setLastPreviewIndex(index)
  }

  function closePreview(): void {
    setPreviewIndex(null)
  }

  function selectItem(item: SectionRailItem, index: number): void {
    if (activeId === undefined) {
      setUncontrolledActiveId(item.id)
    }

    onSelect?.(item, index)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number): void {
    let nextIndex: number | null = null

    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % items.length
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + items.length) % items.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = items.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      dotRefs.current[nextIndex]?.focus()
    }
  }

  const classes = className ? `m4x-section-rail ${className}` : 'm4x-section-rail'

  const isOpen = previewIndex !== null && previewItem !== null
  const highlightStyle = {
    '--_highlight-y': `${String(previewOffset.highlightY)}px`,
  } as CSSProperties
  const previewStyle = {
    '--_preview-y': `${String(previewOffset.previewY)}px`,
  } as CSSProperties

  return (
    <nav
      {...props}
      ref={ref}
      aria-label={ariaLabel}
      className={classes}
      data-side={side}
      onMouseLeave={closePreview}
    >
      <ol ref={listRef} className="m4x-section-rail__list">
        {items.map((item, index) => {
          const isActive = item.id === currentId
          const description = [item.description, item.meta, countLabel(index + 1, items.length)]
            .filter(Boolean)
            .join(' · ')

          return (
            <li key={item.id} className="m4x-section-rail__item">
              <button
                ref={(node) => {
                  dotRefs.current[index] = node
                }}
                aria-current={isActive ? 'true' : undefined}
                aria-label={item.label}
                aria-description={description || undefined}
                className="m4x-section-rail__dot"
                data-active={isActive ? '' : undefined}
                type="button"
                onBlur={() => {
                  setPreviewIndex((current) => (current === index ? null : current))
                }}
                onClick={() => {
                  selectItem(item, index)
                }}
                onFocus={() => {
                  openPreview(index)
                }}
                onKeyDown={(event) => {
                  handleKeyDown(event, index)
                }}
                onMouseEnter={() => {
                  openPreview(index)
                }}
              />
            </li>
          )
        })}
      </ol>
      <span
        aria-hidden="true"
        className="m4x-section-rail__highlight"
        data-instant={instant ? '' : undefined}
        data-open={isOpen ? '' : undefined}
        style={highlightStyle}
      />
      {previewItem && shownIndex !== null ? (
        <div
          aria-hidden="true"
          className="m4x-section-rail__preview"
          data-instant={instant ? '' : undefined}
          data-open={isOpen ? '' : undefined}
          style={previewStyle}
        >
          <p className="m4x-section-rail__title">{previewItem.label}</p>
          {previewItem.description ? (
            <p className="m4x-section-rail__description">{previewItem.description}</p>
          ) : null}
          <div className="m4x-section-rail__footer">
            <span>{countLabel(shownIndex + 1, items.length)}</span>
            {previewItem.meta ? <span>{previewItem.meta}</span> : null}
          </div>
        </div>
      ) : null}
    </nav>
  )
})
