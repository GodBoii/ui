import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  label: (value: string) => string
}

export const messages: Messages<Texts> = {
  ar: { label: (value) => `رمز QR: ${value}` },
  de: { label: (value) => `QR-Code: ${value}` },
  en: { label: (value) => `QR code: ${value}` },
  es: { label: (value) => `Código QR: ${value}` },
  fr: { label: (value) => `Code QR : ${value}` },
  it: { label: (value) => `Codice QR: ${value}` },
  ja: { label: (value) => `QRコード: ${value}` },
  ko: { label: (value) => `QR 코드: ${value}` },
  'pt-BR': { label: (value) => `Código QR: ${value}` },
  ru: { label: (value) => `QR-код: ${value}` },
  'zh-CN': { label: (value) => `二维码：${value}` },
}
