import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  input: string
  output: string
  error: string
}

export const messages: Messages<Texts> = {
  ar: { input: 'المدخلات', output: 'المخرجات', error: 'خطأ' },
  de: { input: 'Eingabe', output: 'Ausgabe', error: 'Fehler' },
  en: { input: 'Input', output: 'Output', error: 'Error' },
  es: { input: 'Entrada', output: 'Salida', error: 'Error' },
  fr: { input: 'Entrée', output: 'Sortie', error: 'Erreur' },
  it: { input: 'Input', output: 'Output', error: 'Errore' },
  ja: { input: '入力', output: '出力', error: 'エラー' },
  ko: { input: '입력', output: '출력', error: '오류' },
  'pt-BR': { input: 'Entrada', output: 'Saída', error: 'Erro' },
  ru: { input: 'Ввод', output: 'Вывод', error: 'Ошибка' },
  'zh-CN': { input: '输入', output: '输出', error: '错误' },
}
