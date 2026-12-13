import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  source: (index: string) => string
}

export const messages: Messages<Texts> = {
  ar: { source: (index: string) => `المصدر ${index}` },
  de: { source: (index: string) => `Quelle ${index}` },
  en: { source: (index: string) => `Source ${index}` },
  es: { source: (index: string) => `Fuente ${index}` },
  fr: { source: (index: string) => `Source ${index}` },
  it: { source: (index: string) => `Fonte ${index}` },
  ja: { source: (index: string) => `出典 ${index}` },
  ko: { source: (index: string) => `출처 ${index}` },
  'pt-BR': { source: (index: string) => `Fonte ${index}` },
  ru: { source: (index: string) => `Источник ${index}` },
  'zh-CN': { source: (index: string) => `来源 ${index}` },
}
