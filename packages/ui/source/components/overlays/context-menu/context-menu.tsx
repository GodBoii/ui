import {
  createContext,
  type ForwardedRef,
  forwardRef,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import {
  MenuCheckboxItem,
  MenuContextGroupPopup,
  MenuContextPopup,
  MenuContextRoot,
  MenuContextTrigger,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
} from '../../internal/primitives/menu/menu.js'

import type {
  ContextMenuAreasProps,
  ContextMenuCheckboxItemProps,
  ContextMenuContentProps,
  ContextMenuGroupLabelProps,
  ContextMenuGroupProps,
  ContextMenuItemProps,
  ContextMenuProps,
  ContextMenuRadioGroupProps,
  ContextMenuRadioItemProps,
  ContextMenuSeparatorProps,
  ContextMenuSubmenuProps,
  ContextMenuSubmenuTriggerProps,
  ContextMenuTriggerProps,
} from './types.js'

export type {
  ContextMenuAreasProps,
  ContextMenuCheckboxItemProps,
  ContextMenuContentProps,
  ContextMenuGroupLabelProps,
  ContextMenuGroupProps,
  ContextMenuItemProps,
  ContextMenuProps,
  ContextMenuRadioGroupProps,
  ContextMenuRadioItemProps,
  ContextMenuSeparatorProps,
  ContextMenuSubmenuProps,
  ContextMenuSubmenuTriggerProps,
  ContextMenuTriggerProps,
} from './types.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'

interface ContextMenuContentEntry {
  content: ReactNode
  props: Omit<ContextMenuContentProps, 'children'>
  ref: ForwardedRef<HTMLDivElement>
}

interface ContextMenuAreasValue {
  activeId: string | null
  anchorKey: string | null
  contents: { current: Map<string, ContextMenuContentEntry> }
  direction: 'left' | 'right' | undefined
  openMenu: (id: string, key: string) => void
  register: (id: string, entry: ContextMenuContentEntry) => void
  unregister: (id: string) => void
}

interface ContextMenuInstanceValue {
  areas: ContextMenuAreasValue | null
  id: string
  anchorKey: string | null
  setAnchorKey: ((key: string) => void) | null
}

const areasContext = createContext<ContextMenuAreasValue | null>(null)
const instanceContext = createContext<ContextMenuInstanceValue | null>(null)

function ContextMenuAreas({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: ContextMenuAreasProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const resolvedOpen = open ?? uncontrolledOpen
  const openRef = useRef(resolvedOpen)
  openRef.current = resolvedOpen
  const [anchorKey, setAnchorKey] = useState<string | null>(null)
  const anchorKeyRef = useRef(anchorKey)
  anchorKeyRef.current = anchorKey
  const [activeId, setActiveId] = useState<string | null>(null)
  const activeIdRef = useRef(activeId)
  activeIdRef.current = activeId
  const [direction, setDirection] = useState<'left' | 'right' | undefined>(undefined)
  const contents = useRef(new Map<string, ContextMenuContentEntry>())

  const openMenu = useCallback((id: string, key: string) => {
    const previousKey = anchorKeyRef.current
    const previousId = activeIdRef.current

    if (openRef.current && previousId !== null && previousId !== id && previousKey !== null) {
      const previousX = Number.parseFloat(previousKey)
      const nextX = Number.parseFloat(key)

      if (Number.isFinite(previousX) && Number.isFinite(nextX)) {
        setDirection(nextX < previousX ? 'left' : 'right')
      }
    } else if (!openRef.current) {
      setDirection(undefined)
    }

    setActiveId(id)
    setAnchorKey(key)
  }, [])

  const register = useCallback((id: string, entry: ContextMenuContentEntry) => {
    contents.current.set(id, entry)
  }, [])

  const unregister = useCallback((id: string) => {
    contents.current.delete(id)
  }, [])

  const handleOpenChange = (nextOpen: boolean): void => {
    if (open === undefined) {
      setUncontrolledOpen(nextOpen)
    }

    onOpenChange?.(nextOpen)
  }

  return (
    <areasContext.Provider
      value={{ activeId, anchorKey, contents, direction, openMenu, register, unregister }}
    >
      <MenuContextRoot open={resolvedOpen} onOpenChange={handleOpenChange}>
        {children}
        <ContextMenuAreasPopup />
      </MenuContextRoot>
    </areasContext.Provider>
  )
}

function ContextMenuAreasPopup() {
  const areas = useContext(areasContext)
  const nodeRef = useRef<HTMLDivElement | null>(null)
  const activeId = areas?.activeId ?? null
  const entry = activeId && areas ? areas.contents.current.get(activeId) : undefined
  const entryRef = entry?.ref

  useLayoutEffect(() => {
    const node = nodeRef.current

    if (!node || !entryRef) {
      return undefined
    }

    if (typeof entryRef === 'function') {
      entryRef(node)
    } else {
      entryRef.current = node
    }

    return () => {
      if (typeof entryRef === 'function') {
        entryRef(null)
      } else {
        entryRef.current = null
      }
    }
  }, [activeId, entryRef])

  if (!areas || activeId === null || !entry) {
    return null
  }

  return (
    <MenuContextGroupPopup
      ref={nodeRef}
      {...omitUndefined(entry.props)}
      contentKey={activeId}
      direction={areas.direction}
      travelKey={areas.anchorKey}
    >
      {entry.content}
    </MenuContextGroupPopup>
  )
}

function ContextMenuRoot({ open, defaultOpen = false, onOpenChange, children }: ContextMenuProps) {
  const areas = useContext(areasContext)
  const id = useId()
  const [anchorKey, setAnchorKey] = useState<string | null>(null)
  const instance: ContextMenuInstanceValue = {
    areas,
    id,
    anchorKey: areas ? null : anchorKey,
    setAnchorKey: areas ? null : setAnchorKey,
  }

  if (areas) {
    return <instanceContext.Provider value={instance}>{children}</instanceContext.Provider>
  }

  return (
    <instanceContext.Provider value={instance}>
      <MenuContextRoot {...omitUndefined({ open, onOpenChange })} defaultOpen={defaultOpen}>
        {children}
      </MenuContextRoot>
    </instanceContext.Provider>
  )
}

const ContextMenuTrigger = forwardRef<HTMLDivElement, ContextMenuTriggerProps>(
  function ContextMenuTrigger({ onContextMenu, ...props }, ref) {
    const instance = useContext(instanceContext)

    return (
      <MenuContextTrigger
        ref={ref}
        {...omitUndefined(props)}
        onContextMenu={(event) => {
          onContextMenu?.(event)
          const key = `${String(event.clientX)}:${String(event.clientY)}`

          if (instance?.areas) {
            instance.areas.openMenu(instance.id, key)
          } else {
            instance?.setAnchorKey?.(key)
          }
        }}
      />
    )
  },
)

const ContextMenuContent = forwardRef<HTMLDivElement, ContextMenuContentProps>(
  function ContextMenuContent({ children, ...props }, ref) {
    const instance = useContext(instanceContext)
    const areas = instance?.areas ?? null
    const unregister = areas?.unregister
    const instanceId = instance?.id

    useEffect(() => {
      if (!unregister || !instanceId) {
        return undefined
      }

      return () => {
        unregister(instanceId)
      }
    }, [unregister, instanceId])

    if (areas && instanceId) {
      areas.register(instanceId, { content: children, props, ref })

      return null
    }

    return (
      <MenuContextPopup ref={ref} {...omitUndefined(props)} travelKey={instance?.anchorKey ?? null}>
        {children}
      </MenuContextPopup>
    )
  },
)

const ContextMenuItem = forwardRef<HTMLDivElement, ContextMenuItemProps>(
  function ContextMenuItem(props, ref) {
    return <MenuItem ref={ref} {...omitUndefined(props)} />
  },
)

const ContextMenuGroup = forwardRef<HTMLDivElement, ContextMenuGroupProps>(
  function ContextMenuGroup(props, ref) {
    return <MenuGroup ref={ref} {...omitUndefined(props)} />
  },
)

const ContextMenuCheckboxItem = forwardRef<HTMLDivElement, ContextMenuCheckboxItemProps>(
  function ContextMenuCheckboxItem({ onCheckedChange, ...props }, ref) {
    return (
      <MenuCheckboxItem
        ref={ref}
        onCheckedChange={(checked) => onCheckedChange?.(checked)}
        {...omitUndefined(props)}
      />
    )
  },
)

const ContextMenuRadioGroup = forwardRef<HTMLDivElement, ContextMenuRadioGroupProps>(
  function ContextMenuRadioGroup({ onValueChange, ...props }, ref) {
    return (
      <MenuRadioGroup
        ref={ref}
        onValueChange={(value) => {
          if (typeof value === 'string') {
            onValueChange?.(value)
          }
        }}
        {...props}
      />
    )
  },
)

const ContextMenuRadioItem = forwardRef<HTMLDivElement, ContextMenuRadioItemProps>(
  function ContextMenuRadioItem(props, ref) {
    return <MenuRadioItem ref={ref} {...omitUndefined(props)} />
  },
)

const ContextMenuGroupLabel = forwardRef<HTMLDivElement, ContextMenuGroupLabelProps>(
  function ContextMenuGroupLabel(props, ref) {
    return <MenuGroupLabel ref={ref} {...omitUndefined(props)} />
  },
)

const ContextMenuSeparator = forwardRef<HTMLDivElement, ContextMenuSeparatorProps>(
  function ContextMenuSeparator(props, ref) {
    return <MenuSeparator ref={ref} {...omitUndefined(props)} />
  },
)

function ContextMenuSubmenu({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: ContextMenuSubmenuProps) {
  return (
    <MenuSubmenuRoot {...omitUndefined({ open, onOpenChange })} defaultOpen={defaultOpen}>
      {children}
    </MenuSubmenuRoot>
  )
}

const ContextMenuSubmenuTrigger = forwardRef<HTMLDivElement, ContextMenuSubmenuTriggerProps>(
  function ContextMenuSubmenuTrigger(props, ref) {
    return <MenuSubmenuTrigger ref={ref} {...omitUndefined(props)} />
  },
)

export interface ContextMenuComponent extends React.FC<ContextMenuProps> {
  /** Shares one popup across the context menus inside it, so it travels and swaps their content. */
  Areas: typeof ContextMenuAreas
  /** Renders the trigger region that opens the menu on right click or long press. */
  Trigger: typeof ContextMenuTrigger
  /** Renders the popup container for menu items. */
  Content: typeof ContextMenuContent
  /** Renders a selectable menu action item. */
  Item: typeof ContextMenuItem
  /** Renders a menu item that toggles a checked state. */
  CheckboxItem: typeof ContextMenuCheckboxItem
  /** Groups radio items so that exactly one is selected. */
  RadioGroup: typeof ContextMenuRadioGroup
  /** Renders a menu item within a radio group. */
  RadioItem: typeof ContextMenuRadioItem
  /** Groups related menu items. */
  Group: typeof ContextMenuGroup
  /** Renders the label of a menu group. */
  GroupLabel: typeof ContextMenuGroupLabel
  /** Renders a line separator between menu items or groups. */
  Separator: typeof ContextMenuSeparator
  /** Renders a nested submenu. */
  Submenu: typeof ContextMenuSubmenu
  /** Renders the trigger for a nested submenu. */
  SubmenuTrigger: typeof ContextMenuSubmenuTrigger
}

/**
 * Action menu opened by right clicking or long pressing its trigger region.
 * Compose it with `ContextMenu.Trigger`, `ContextMenu.Content`, and
 * `ContextMenu.Item`, plus the optional group, label, separator, checkbox,
 * radio, and submenu parts. The menu opens at the pointer, and submenus open
 * beside their trigger. Forwards refs to the DOM element each part renders.
 */
export const ContextMenu: ContextMenuComponent = Object.assign(ContextMenuRoot, {
  Areas: ContextMenuAreas,
  Trigger: ContextMenuTrigger,
  Content: ContextMenuContent,
  Item: ContextMenuItem,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  Group: ContextMenuGroup,
  GroupLabel: ContextMenuGroupLabel,
  Separator: ContextMenuSeparator,
  Submenu: ContextMenuSubmenu,
  SubmenuTrigger: ContextMenuSubmenuTrigger,
})
