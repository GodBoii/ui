import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  credit: string
  endingIn: (digits: string) => string
  card: (brand: string, digits?: string) => string
}

export const messages: Messages<Texts> = {
  ar: {
    credit: 'ائتمان',
    endingIn: (digits: string) => `بطاقة تنتهي بـ ${digits}`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} بطاقة` : `${brand} بطاقة تنتهي بـ ${digits}`,
  },
  de: {
    credit: 'Kreditkarte',
    endingIn: (digits: string) => `Karte mit Endziffern ${digits}`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand}-Karte` : `${brand}-Karte endet auf ${digits}`,
  },
  en: {
    credit: 'Credit',
    endingIn: (digits: string) => `Card number ending in ${digits}`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} card` : `${brand} card ending in ${digits}`,
  },
  es: {
    credit: 'Crédito',
    endingIn: (digits: string) => `Tarjeta terminada en ${digits}`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} tarjeta` : `${brand} tarjeta terminada en ${digits}`,
  },
  fr: {
    credit: 'Crédit',
    endingIn: (digits: string) => `Carte se terminant par ${digits}`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} carte` : `${brand} carte se terminant par ${digits}`,
  },
  it: {
    credit: 'Credito',
    endingIn: (digits: string) => `Carta che termina con ${digits}`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} carta` : `${brand} carta che termina con ${digits}`,
  },
  ja: {
    credit: 'クレジット',
    endingIn: (digits: string) => `末尾${digits}のカード`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand}カード` : `${brand}カード、末尾${digits}`,
  },
  ko: {
    credit: '신용',
    endingIn: (digits: string) => `${digits}(으)로 끝나는 카드`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} 카드` : `${brand} 카드, 끝자리 ${digits}`,
  },
  'pt-BR': {
    credit: 'Crédito',
    endingIn: (digits: string) => `Cartão com final ${digits}`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} cartão` : `${brand} cartão com final ${digits}`,
  },
  ru: {
    credit: 'Кредитная',
    endingIn: (digits: string) => `Карта с номером на ${digits}`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} карта` : `${brand} карта с номером на ${digits}`,
  },
  'zh-CN': {
    credit: '信用卡',
    endingIn: (digits: string) => `尾号 ${digits} 的卡`,
    card: (brand: string, digits?: string) =>
      digits === undefined ? `${brand} 卡` : `${brand} 卡，尾号 ${digits}`,
  },
}
