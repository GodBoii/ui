import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

/** Color that tells a group of tabs from the others. */
export type TabStripGroupColor = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

/** Several tabs that sit together under one name. */
export interface TabStripGroup {
  /** Name shown before the first tab of the group. */
  label: string
  /** The values of the tabs in the group. A tab belongs to one group. */
  tabs: readonly string[]
  /** Identifies the group. It must be different from the other groups. */
  value: string
  /**
   * Color of the group.
   * @default `'neutral'`
   */
  color?: TabStripGroupColor | undefined
}

/** Props for {@link TabStrip}, in addition to native `div` attributes. */
export type TabStripProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> & {
  /** The values of the tabs, in their order. Render one `TabStrip.Tab` for each, in that order. */
  order: readonly string[]
  /**
   * Called with the new order every time a tab moves. Pinned tabs always come first, and the tabs
   * of a group stay together.
   */
  onOrderChange: (order: string[]) => void
  /** Selected tab value in controlled mode. Pass `null` to select no tab. */
  value?: string | null | undefined
  /** Initial selected tab value in uncontrolled mode. */
  defaultValue?: string | null | undefined
  /** Called when the selected tab changes. */
  onValueChange?: ((value: string | null) => void) | undefined
  /** The values of the pinned tabs. A pinned tab shows only its icon and cannot be in a group. */
  pinned?: readonly string[] | undefined
  /** Called with the pinned tabs when one is pinned or unpinned. Adds the pin item to the menu. */
  onPinnedChange?: ((pinned: string[]) => void) | undefined
  /** The groups of tabs. */
  groups?: readonly TabStripGroup[] | undefined
  /** Called with the groups when a tab joins or leaves one. Adds the group items to the menu. */
  onGroupsChange?: ((groups: TabStripGroup[]) => void) | undefined
  /**
   * Called with the values of the tabs to close: the one of its button, of Delete, or of the menu,
   * or several at once. Shows a close button in each tab and adds the close items to the menu.
   * Pinned tabs are left out of closing the others.
   */
  onClose?: ((values: string[]) => void) | undefined
  /** Shows a button after the tabs to create one, and calls this when it is pressed. */
  onAdd?: (() => void) | undefined
  /**
   * Name of the button that creates a tab.
   * @default the translated `New tab`
   */
  addLabel?: string | undefined
}

/** Props for `TabStrip.Tab`, in addition to native button attributes. */
export type TabStripTabProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> & {
  /** Name of the tab, for screen readers and while it is pinned. */
  label: string
  /** Value of the tab. It must be different from the others. */
  value: string
  /**
   * Keeps the tab from being selected and from taking the focus.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Icon before the label. A pinned tab shows only this, or the first letter of its label. */
  icon?: ReactNode | undefined
  /** `ContextMenu` parts shown after the strip actions on right click. */
  menu?: ReactNode | undefined
  /** Content shown in a preview when the tab is hovered or focused. */
  preview?: ReactNode | undefined
}
