import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  comparison: string
  before: (position: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    comparison: 'مقارنة',
    before: (position: number) => `${String(position)}% قبل`,
  },
  de: {
    comparison: 'Vergleich',
    before: (position: number) => `${String(position)}% davor`,
  },
  en: {
    comparison: 'Comparison',
    before: (position: number) => `${String(position)}% before`,
  },
  es: {
    comparison: 'Comparación',
    before: (position: number) => `${String(position)}% antes`,
  },
  fr: {
    comparison: 'Comparaison',
    before: (position: number) => `${String(position)}% avant`,
  },
  it: {
    comparison: 'Confronto',
    before: (position: number) => `${String(position)}% prima`,
  },
  ja: {
    comparison: '比較',
    before: (position: number) => `${String(position)}% 前`,
  },
  ko: {
    comparison: '비교',
    before: (position: number) => `${String(position)}% 앞`,
  },
  'pt-BR': {
    comparison: 'Comparação',
    before: (position: number) => `${String(position)}% antes`,
  },
  ru: {
    comparison: 'Сравнение',
    before: (position: number) => `${String(position)}% до`,
  },
  'zh-CN': {
    comparison: '对比',
    before: (position: number) => `${String(position)}% 前`,
  },
}
