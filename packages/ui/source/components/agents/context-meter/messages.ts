import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  context: string
  usage: (used: string, max: string) => string
}

export const messages: Messages<Texts> = {
  ar: { context: 'السياق', usage: (used: string, max: string) => `${used} من ${max} رمز` },
  de: { context: 'Kontext', usage: (used: string, max: string) => `${used} von ${max} Tokens` },
  en: { context: 'Context', usage: (used: string, max: string) => `${used} of ${max} tokens` },
  es: { context: 'Contexto', usage: (used: string, max: string) => `${used} de ${max} tokens` },
  fr: { context: 'Contexte', usage: (used: string, max: string) => `${used} sur ${max} jetons` },
  it: { context: 'Contesto', usage: (used: string, max: string) => `${used} di ${max} token` },
  ja: { context: 'コンテキスト', usage: (used: string, max: string) => `${max}トークン中${used}` },
  ko: { context: '컨텍스트', usage: (used: string, max: string) => `${max} 토큰 중 ${used}` },
  'pt-BR': {
    context: 'Contexto',
    usage: (used: string, max: string) => `${used} de ${max} tokens`,
  },
  ru: { context: 'Контекст', usage: (used: string, max: string) => `${used} из ${max} токенов` },
  'zh-CN': {
    context: '上下文',
    usage: (used: string, max: string) => `${max} 个令牌中的 ${used} 个`,
  },
}
