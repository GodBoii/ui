import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  summary: (added: number, removed: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    summary: (added: number, removed: number) =>
      `${String(added)} مضافة، ${String(removed)} محذوفة`,
  },
  de: {
    summary: (added: number, removed: number) =>
      `${String(added)} hinzugefügt, ${String(removed)} entfernt`,
  },
  en: {
    summary: (added: number, removed: number) =>
      `${String(added)} added, ${String(removed)} removed`,
  },
  es: {
    summary: (added: number, removed: number) =>
      `${String(added)} añadidas, ${String(removed)} eliminadas`,
  },
  fr: {
    summary: (added: number, removed: number) =>
      `${String(added)} ajoutées, ${String(removed)} supprimées`,
  },
  it: {
    summary: (added: number, removed: number) =>
      `${String(added)} aggiunte, ${String(removed)} rimosse`,
  },
  ja: {
    summary: (added: number, removed: number) => `${String(added)}行追加、${String(removed)}行削除`,
  },
  ko: {
    summary: (added: number, removed: number) =>
      `${String(added)}줄 추가, ${String(removed)}줄 삭제`,
  },
  'pt-BR': {
    summary: (added: number, removed: number) =>
      `${String(added)} adicionadas, ${String(removed)} removidas`,
  },
  ru: {
    summary: (added: number, removed: number) =>
      `добавлено ${String(added)}, удалено ${String(removed)}`,
  },
  'zh-CN': {
    summary: (added: number, removed: number) =>
      `新增 ${String(added)} 行，删除 ${String(removed)} 行`,
  },
}
