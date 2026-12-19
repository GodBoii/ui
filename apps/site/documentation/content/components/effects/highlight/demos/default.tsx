import { Highlight, Inline } from '@dotm4x/ui'
import { type ReactElement, useState } from 'react'

const items = ['Overview', 'Tokens', 'Motion', 'Accessibility']

export default function Default(): ReactElement {
  const [active, setActive] = useState<string | null>(null)

  return (
    <Inline
      gap={1}
      style={{ position: 'relative', isolation: 'isolate', padding: '0.25rem' }}
      onMouseLeave={() => {
        setActive(null)
      }}
    >
      <Highlight followTargetShape />
      {items.map((item) => (
        <button
          key={item}
          data-highlighted={active === item ? '' : undefined}
          style={{
            position: 'relative',
            zIndex: 1,
            padding: '0.375rem 0.75rem',
            border: 0,
            borderRadius: 'var(--m4x-radius-md)',
            background: 'transparent',
            color: 'var(--m4x-color-text)',
            font: 'inherit',
            cursor: 'pointer',
          }}
          type="button"
          onFocus={() => {
            setActive(item)
          }}
          onMouseEnter={() => {
            setActive(item)
          }}
        >
          {item}
        </button>
      ))}
    </Inline>
  )
}
