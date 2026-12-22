import { createContext, type RefObject, useContext } from 'react'

export interface DialogContextValue {
  addTrigger: (node: HTMLElement) => void
  closeOnBackdropClickRef: RefObject<boolean>
  open: boolean
  removeTrigger: (node: HTMLElement) => void
  triggerRef: RefObject<HTMLElement | null>
}

export const dialogContext = createContext<DialogContextValue | null>(null)

export function useDialogContext(componentName: string): DialogContextValue {
  const context = useContext(dialogContext)

  if (!context) {
    throw new Error(`${componentName} must be used within Dialog.`)
  }

  return context
}
