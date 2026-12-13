import { createContext } from 'react'

import type { QuestionnaireAnswer } from './questionnaire.js'

export interface QuestionnaireState {
  answers: { readonly [name: string]: QuestionnaireAnswer }
  disabled: boolean
  register: (name: string) => () => void
  set: (name: string, answer: QuestionnaireAnswer) => void
}

export const questionnaireContext = createContext<QuestionnaireState | null>(null)

export interface QuestionState {
  kind: 'multiple' | 'single' | 'text'
  name: string
}

export const questionContext = createContext<QuestionState | null>(null)
