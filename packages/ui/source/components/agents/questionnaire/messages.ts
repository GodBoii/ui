import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  submit: string
  skip: string
}

export const messages: Messages<Texts> = {
  ar: { submit: 'إرسال', skip: 'تخطي' },
  de: { submit: 'Senden', skip: 'Überspringen' },
  en: { submit: 'Submit', skip: 'Skip' },
  es: { submit: 'Enviar', skip: 'Omitir' },
  fr: { submit: 'Envoyer', skip: 'Passer' },
  it: { submit: 'Invia', skip: 'Salta' },
  ja: { submit: '送信', skip: 'スキップ' },
  ko: { submit: '제출', skip: '건너뛰기' },
  'pt-BR': { submit: 'Enviar', skip: 'Pular' },
  ru: { submit: 'Отправить', skip: 'Пропустить' },
  'zh-CN': { submit: '提交', skip: '跳过' },
}
