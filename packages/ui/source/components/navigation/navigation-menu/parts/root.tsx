import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { type ComponentPropsWithoutRef, forwardRef, useState } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { isPinned } from '../../../internal/helpers/is-pinned.js'
import { MorphPopup } from '../../../internal/primitives/morph-popup/morph-popup.js'
import { navigationMenuContext } from '../context.js'
import type { NavigationMenuProps } from '../types.js'

import { StackedRoot } from './stacked.js'

export const NavigationMenuRoot = forwardRef<HTMLElement, NavigationMenuProps>(
  function NavigationMenuRoot(
    {
      value,
      defaultValue,
      onValueChange,
      delay,
      closeDelay,
      layout = 'inline',
      revealed,
      className,
      children,
      ...props
    },
    ref,
  ) {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? null)
    const openValue = value !== undefined ? value : uncontrolledValue
    const [pinned, setPinned] = useState(false)

    const handleValueChange = (nextValue: string | null): void => {
      if (value === undefined) {
        setUncontrolledValue(nextValue)
      }

      onValueChange?.(nextValue)
    }

    if (layout === 'stacked') {
      return (
        <navigationMenuContext.Provider
          value={{ layout, value: openValue, setValue: handleValueChange }}
        >
          <StackedRoot {...props} ref={ref} className={className} revealed={revealed}>
            {children}
          </StackedRoot>
        </navigationMenuContext.Provider>
      )
    }

    const positionMethod: 'fixed' | 'absolute' = pinned ? 'fixed' : 'absolute'

    return (
      <BaseNavigationMenu.Root
        {...props}
        ref={ref}
        value={openValue}
        onValueChange={(nextValue, details) => {
          if (nextValue !== null) {
            setPinned(isPinned(details.event.target))
          }

          handleValueChange(nextValue)
        }}
        delay={delay}
        closeDelay={closeDelay}
        className={classNames('m4x-navigation-menu', className)}
      >
        {children}
        <MorphPopup<
          ComponentPropsWithoutRef<typeof BaseNavigationMenu.Popup>,
          ComponentPropsWithoutRef<typeof BaseNavigationMenu.Positioner>
        >
          Portal={BaseNavigationMenu.Portal}
          Positioner={BaseNavigationMenu.Positioner}
          Popup={BaseNavigationMenu.Popup}
          trigger={openValue}
          placement={{ sideOffset: 8 }}
          positionerClassName="m4x-navigation-menu__positioner"
          // Centered under its trigger, and never flush with the side of the window.
          positionerProps={{
            collisionPadding: 24,
            positionMethod,
          }}
          popupClassName="m4x-floating-surface m4x-navigation-menu__popup"
          popupProps={{
            render: <div />,
            children: <BaseNavigationMenu.Viewport className="m4x-navigation-menu__viewport" />,
          }}
        />
      </BaseNavigationMenu.Root>
    )
  },
)
