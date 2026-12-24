import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  remaining: string
  days: string
  hours: string
  minutes: string
  seconds: string
}

export const messages: Messages<Texts> = {
  ar: {
    remaining: 'الوقت المتبقي',
    days: 'أيام',
    hours: 'ساعات',
    minutes: 'دقائق',
    seconds: 'ثوانٍ',
  },
  de: {
    remaining: 'Verbleibende Zeit',
    days: 'Tage',
    hours: 'Stunden',
    minutes: 'Min.',
    seconds: 'Sek.',
  },
  en: {
    remaining: 'Time remaining',
    days: 'days',
    hours: 'hours',
    minutes: 'min',
    seconds: 'sec',
  },
  es: {
    remaining: 'Tiempo restante',
    days: 'días',
    hours: 'horas',
    minutes: 'min',
    seconds: 's',
  },
  fr: {
    remaining: 'Temps restant',
    days: 'jours',
    hours: 'heures',
    minutes: 'min',
    seconds: 's',
  },
  it: {
    remaining: 'Tempo rimanente',
    days: 'giorni',
    hours: 'ore',
    minutes: 'min',
    seconds: 's',
  },
  ja: {
    remaining: '残り時間',
    days: '日',
    hours: '時間',
    minutes: '分',
    seconds: '秒',
  },
  ko: {
    remaining: '남은 시간',
    days: '일',
    hours: '시간',
    minutes: '분',
    seconds: '초',
  },
  'pt-BR': {
    remaining: 'Tempo restante',
    days: 'dias',
    hours: 'horas',
    minutes: 'min',
    seconds: 's',
  },
  ru: {
    remaining: 'Осталось времени',
    days: 'дн.',
    hours: 'ч',
    minutes: 'мин',
    seconds: 'с',
  },
  'zh-CN': {
    remaining: '剩余时间',
    days: '天',
    hours: '小时',
    minutes: '分',
    seconds: '秒',
  },
}
