import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  thinking: string
  thought: string
  thoughtFor: (duration: string) => string
}

export const messages: Messages<Texts> = {
  ar: {
    thinking: 'يفكّر…',
    thought: 'فكّر',
    thoughtFor: (duration: string) => `فكّر لمدة ${duration}`,
  },
  de: {
    thinking: 'Denkt nach …',
    thought: 'Nachgedacht',
    thoughtFor: (duration: string) => `${duration} nachgedacht`,
  },
  en: {
    thinking: 'Thinking…',
    thought: 'Thought',
    thoughtFor: (duration: string) => `Thought for ${duration}`,
  },
  es: {
    thinking: 'Pensando…',
    thought: 'Pensó',
    thoughtFor: (duration: string) => `Pensó durante ${duration}`,
  },
  fr: {
    thinking: 'Réflexion…',
    thought: 'Réflexion terminée',
    thoughtFor: (duration: string) => `Réflexion de ${duration}`,
  },
  it: {
    thinking: 'Sta pensando…',
    thought: 'Ha pensato',
    thoughtFor: (duration: string) => `Ha pensato per ${duration}`,
  },
  ja: {
    thinking: '考え中…',
    thought: '考えました',
    thoughtFor: (duration: string) => `${duration}考えました`,
  },
  ko: {
    thinking: '생각 중…',
    thought: '생각함',
    thoughtFor: (duration: string) => `${duration} 동안 생각함`,
  },
  'pt-BR': {
    thinking: 'Pensando…',
    thought: 'Pensou',
    thoughtFor: (duration: string) => `Pensou por ${duration}`,
  },
  ru: {
    thinking: 'Думает…',
    thought: 'Подумал',
    thoughtFor: (duration: string) => `Думал ${duration}`,
  },
  'zh-CN': {
    thinking: '思考中…',
    thought: '已思考',
    thoughtFor: (duration: string) => `已思考 ${duration}`,
  },
}
