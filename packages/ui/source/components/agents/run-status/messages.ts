import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  stop: string
}

export const messages: Messages<Texts> = {
  ar: { stop: 'إيقاف' },
  de: { stop: 'Stopp' },
  en: { stop: 'Stop' },
  es: { stop: 'Detener' },
  fr: { stop: 'Arrêter' },
  it: { stop: 'Interrompi' },
  ja: { stop: '停止' },
  ko: { stop: '중지' },
  'pt-BR': { stop: 'Parar' },
  ru: { stop: 'Остановить' },
  'zh-CN': { stop: '停止' },
}
