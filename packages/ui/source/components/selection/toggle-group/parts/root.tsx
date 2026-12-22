import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { forwardRef, useCallback, useRef } from 'react'

import { Highlight } from '../../../effects/highlight/highlight.js'
import { useHighlightTarget } from '../../../effects/highlight/use-highlight-target.js'
import { toggleGroupStyleContext } from '../context.js'
import { hasEmptyValue } from '../helpers/values.js'
import type { ToggleGroupProps } from '../types.js'

export const ToggleGroupRoot = forwardRef<HTMLDivElement, ToggleGroupProps>(
  function ToggleGroupRoot(
    {
      children,
      className,
      disabled = false,
      orientation = 'horizontal',
      size = 'medium',
      variant = 'default',
      type,
      value: selectedValue,
      defaultValue: initialValue,
      onValueChange: onSelectionChange,
      ...baseProps
    },
    ref,
  ) {
    if (hasEmptyValue(selectedValue) || hasEmptyValue(initialValue)) {
      throw new Error('ToggleGroup values must be non-empty strings.')
    }

    const controlled = selectedValue !== undefined
    let value: readonly string[] | undefined
    let defaultValue: readonly string[] | undefined
    let onValueChange: ((value: string[]) => void) | undefined

    if (type === 'single') {
      if (selectedValue === null) {
        value = []
      } else if (selectedValue !== undefined) {
        value = [selectedValue]
      }

      defaultValue = initialValue === undefined ? undefined : [initialValue]
      onValueChange = (nextValue) => {
        onSelectionChange?.(nextValue[0] ?? null)
      }
    } else {
      value = selectedValue
      defaultValue = initialValue
      onValueChange = (nextValue) => onSelectionChange?.(nextValue)
    }

    const containerRef = useRef<HTMLDivElement | null>(null)
    const setRef = useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node

        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ref.current = node
        }
      },
      [ref],
    )
    const highlight = useHighlightTarget({
      containerRef,
      enabled: !disabled,
      selector: '.m4x-toggle-group__item',
    })

    return (
      <toggleGroupStyleContext.Provider value={{ variant, size }}>
        <BaseToggleGroup
          {...baseProps}
          ref={setRef}
          className={['m4x-toggle-group', className].filter(Boolean).join(' ')}
          disabled={disabled}
          orientation={orientation}
          multiple={type === 'multiple'}
          value={controlled ? value : undefined}
          defaultValue={controlled ? undefined : defaultValue}
          onValueChange={onValueChange}
          onPointerOver={(event) => {
            baseProps.onPointerOver?.(event)
            highlight.handlePointerOver(event)
          }}
          onPointerLeave={(event) => {
            baseProps.onPointerLeave?.(event)
            highlight.handlePointerLeave()
          }}
          onFocusCapture={(event) => {
            baseProps.onFocusCapture?.(event)
            highlight.handleFocusCapture(event)
          }}
          onBlurCapture={(event) => {
            baseProps.onBlurCapture?.(event)
            highlight.handleBlurCapture(event)
          }}
        >
          <Highlight followTargetShape />
          {children}
        </BaseToggleGroup>
      </toggleGroupStyleContext.Provider>
    )
  },
)
