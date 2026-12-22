import { createContext, useContext } from 'react'

export interface AccordionContextValue {
  readonly disabled: boolean
  readonly values: readonly string[]
  readonly toggle: (value: string, open: boolean) => void
}

export const accordionContext = createContext<AccordionContextValue | null>(null)

export function useAccordionContext(componentName: string): AccordionContextValue {
  const context = useContext(accordionContext)

  if (!context) {
    throw new Error(`${componentName} must be used within Accordion.`)
  }

  return context
}
