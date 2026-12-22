import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  sections: string
  count: (index: number, total: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    sections: 'الأقسام',
    count: (index: number, total: number) => `${String(index)} من ${String(total)}`,
  },
  de: {
    sections: 'Abschnitte',
    count: (index: number, total: number) => `${String(index)} von ${String(total)}`,
  },
  en: {
    sections: 'Sections',
    count: (index: number, total: number) => `${String(index)} of ${String(total)}`,
  },
  es: {
    sections: 'Secciones',
    count: (index: number, total: number) => `${String(index)} de ${String(total)}`,
  },
  fr: {
    sections: 'Sections',
    count: (index: number, total: number) => `${String(index)} sur ${String(total)}`,
  },
  it: {
    sections: 'Sezioni',
    count: (index: number, total: number) => `${String(index)} di ${String(total)}`,
  },
  ja: {
    sections: 'セクション',
    count: (index: number, total: number) => `${String(total)}件中${String(index)}件目`,
  },
  ko: {
    sections: '섹션',
    count: (index: number, total: number) => `${String(total)}개 중 ${String(index)}번째`,
  },
  'pt-BR': {
    sections: 'Seções',
    count: (index: number, total: number) => `${String(index)} de ${String(total)}`,
  },
  ru: {
    sections: 'Разделы',
    count: (index: number, total: number) => `${String(index)} из ${String(total)}`,
  },
  'zh-CN': {
    sections: '章节',
    count: (index: number, total: number) => `第 ${String(index)} 个，共 ${String(total)} 个`,
  },
}
