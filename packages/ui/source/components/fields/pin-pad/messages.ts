import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  backspace: string
  complete: string
  deleteDigit: string
  progress: (count: number, total: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    backspace: 'حذف الأخير',
    complete: 'اكتمل الرمز',
    deleteDigit: 'حذف رقم',
    progress: (count, total) => `تم إدخال ${String(count)} من ${String(total)} أرقام`,
  },
  de: {
    backspace: 'Letzte Ziffer löschen',
    complete: 'Code vollständig',
    deleteDigit: 'Ziffer löschen',
    progress: (count, total) => `${String(count)} von ${String(total)} Ziffern eingegeben`,
  },
  en: {
    backspace: 'Backspace',
    complete: 'Code complete',
    deleteDigit: 'Delete digit',
    progress: (count, total) => `${String(count)} of ${String(total)} digits entered`,
  },
  es: {
    backspace: 'Borrar último dígito',
    complete: 'Código completo',
    deleteDigit: 'Borrar dígito',
    progress: (count, total) => `${String(count)} de ${String(total)} dígitos introducidos`,
  },
  fr: {
    backspace: 'Effacer le dernier chiffre',
    complete: 'Code complet',
    deleteDigit: 'Effacer un chiffre',
    progress: (count, total) => `${String(count)} chiffres sur ${String(total)} saisis`,
  },
  it: {
    backspace: 'Cancella ultima cifra',
    complete: 'Codice completo',
    deleteDigit: 'Cancella cifra',
    progress: (count, total) => `${String(count)} cifre su ${String(total)} inserite`,
  },
  ja: {
    backspace: '最後の桁を削除',
    complete: 'コード入力完了',
    deleteDigit: '数字を削除',
    progress: (count, total) => `${String(total)}桁中${String(count)}桁入力済み`,
  },
  ko: {
    backspace: '마지막 숫자 지우기',
    complete: '코드 입력 완료',
    deleteDigit: '숫자 지우기',
    progress: (count, total) => `${String(total)}자리 중 ${String(count)}자리 입력됨`,
  },
  'pt-BR': {
    backspace: 'Apagar último dígito',
    complete: 'Código completo',
    deleteDigit: 'Apagar dígito',
    progress: (count, total) => `${String(count)} de ${String(total)} dígitos inseridos`,
  },
  ru: {
    backspace: 'Удалить последнюю цифру',
    complete: 'Код введён',
    deleteDigit: 'Удалить цифру',
    progress: (count, total) => `Введено цифр: ${String(count)} из ${String(total)}`,
  },
  'zh-CN': {
    backspace: '删除最后一位',
    complete: '代码已输入完整',
    deleteDigit: '删除数字',
    progress: (count, total) => `已输入 ${String(count)}/${String(total)} 位`,
  },
}
