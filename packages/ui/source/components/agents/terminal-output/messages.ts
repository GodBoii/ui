import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  terminal: string
  exit: (code: number) => string
}

export const messages: Messages<Texts> = {
  ar: { terminal: 'الطرفية', exit: (code: number) => `رمز الخروج ${String(code)}` },
  de: { terminal: 'Terminal', exit: (code: number) => `Exit-Code ${String(code)}` },
  en: { terminal: 'Terminal', exit: (code: number) => `Exit code ${String(code)}` },
  es: { terminal: 'Terminal', exit: (code: number) => `Código de salida ${String(code)}` },
  fr: { terminal: 'Terminal', exit: (code: number) => `Code de sortie ${String(code)}` },
  it: { terminal: 'Terminale', exit: (code: number) => `Codice di uscita ${String(code)}` },
  ja: { terminal: 'ターミナル', exit: (code: number) => `終了コード ${String(code)}` },
  ko: { terminal: '터미널', exit: (code: number) => `종료 코드 ${String(code)}` },
  'pt-BR': { terminal: 'Terminal', exit: (code: number) => `Código de saída ${String(code)}` },
  ru: { terminal: 'Терминал', exit: (code: number) => `Код выхода ${String(code)}` },
  'zh-CN': { terminal: '终端', exit: (code: number) => `退出代码 ${String(code)}` },
}
