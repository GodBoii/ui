import { type Messages, plural } from '../../internal/i18n/messages.js'

export interface Texts {
  used: (count: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    used: (count: number) =>
      plural('ar', count, {
        one: 'تم استخدام مصدر واحد',
        two: 'تم استخدام مصدرين',
        few: 'تم استخدام # مصادر',
        many: 'تم استخدام # مصدرًا',
        other: 'تم استخدام # مصدر',
      }),
  },
  de: {
    used: (count: number) =>
      plural('de', count, { one: '# Quelle verwendet', other: '# Quellen verwendet' }),
  },
  en: {
    used: (count: number) => plural('en', count, { one: 'Used # source', other: 'Used # sources' }),
  },
  es: {
    used: (count: number) => plural('es', count, { one: 'Usó # fuente', other: 'Usó # fuentes' }),
  },
  fr: {
    used: (count: number) =>
      plural('fr', count, { one: '# source utilisée', other: '# sources utilisées' }),
  },
  it: {
    used: (count: number) => plural('it', count, { one: '# fonte usata', other: '# fonti usate' }),
  },
  ja: { used: (count: number) => plural('ja', count, { other: '#件のソースを使用' }) },
  ko: { used: (count: number) => plural('ko', count, { other: '출처 #개 사용' }) },
  'pt-BR': {
    used: (count: number) =>
      plural('pt-BR', count, { one: '# fonte usada', other: '# fontes usadas' }),
  },
  ru: {
    used: (count: number) =>
      plural('ru', count, {
        one: 'Использован # источник',
        few: 'Использовано # источника',
        many: 'Использовано # источников',
        other: 'Использовано # источника',
      }),
  },
  'zh-CN': { used: (count: number) => plural('zh-CN', count, { other: '使用了 # 个来源' }) },
}
