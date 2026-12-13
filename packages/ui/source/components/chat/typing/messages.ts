import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  typing: string
}

export const messages: Messages<Texts> = {
  ar: { typing: 'جارٍ الكتابة' },
  de: { typing: 'Schreibt' },
  en: { typing: 'Typing' },
  es: { typing: 'Escribiendo' },
  fr: { typing: "En train d'écrire" },
  it: { typing: 'Sta scrivendo' },
  ja: { typing: '入力中' },
  ko: { typing: '입력 중' },
  'pt-BR': { typing: 'Digitando' },
  ru: { typing: 'Печатает' },
  'zh-CN': { typing: '正在输入' },
}
