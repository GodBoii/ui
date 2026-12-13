import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  progress: string
  count: (done: number, total: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    progress: 'التقدّم',
    count: (done: number, total: number) => `${String(done)} من ${String(total)}`,
  },
  de: {
    progress: 'Fortschritt',
    count: (done: number, total: number) => `${String(done)} von ${String(total)}`,
  },
  en: {
    progress: 'Progress',
    count: (done: number, total: number) => `${String(done)} of ${String(total)}`,
  },
  es: {
    progress: 'Progreso',
    count: (done: number, total: number) => `${String(done)} de ${String(total)}`,
  },
  fr: {
    progress: 'Progression',
    count: (done: number, total: number) => `${String(done)} sur ${String(total)}`,
  },
  it: {
    progress: 'Avanzamento',
    count: (done: number, total: number) => `${String(done)} di ${String(total)}`,
  },
  ja: {
    progress: '進捗',
    count: (done: number, total: number) => `${String(total)}件中${String(done)}件`,
  },
  ko: {
    progress: '진행률',
    count: (done: number, total: number) => `${String(total)}개 중 ${String(done)}개`,
  },
  'pt-BR': {
    progress: 'Progresso',
    count: (done: number, total: number) => `${String(done)} de ${String(total)}`,
  },
  ru: {
    progress: 'Прогресс',
    count: (done: number, total: number) => `${String(done)} из ${String(total)}`,
  },
  'zh-CN': {
    progress: '进度',
    count: (done: number, total: number) => `${String(total)} 项中的 ${String(done)} 项`,
  },
}
