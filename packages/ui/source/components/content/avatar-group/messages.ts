import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  more: (count: number) => string
}

export const messages: Messages<Texts> = {
  ar: { more: (count) => `${String(count)} ${count === 1 ? 'صورة' : 'صور'} إضافية` },
  de: { more: (count) => `${String(count)} weitere${count === 1 ? 's' : ''} Profilbild` },
  en: { more: (count) => `${String(count)} more ${count === 1 ? 'avatar' : 'avatars'}` },
  es: { more: (count) => `${String(count)} ${count === 1 ? 'avatar más' : 'avatares más'}` },
  fr: { more: (count) => `${String(count)} ${count === 1 ? 'avatar' : 'avatars'} de plus` },
  it: { more: (count) => `${String(count)} ${count === 1 ? 'avatar' : 'avatar'} in più` },
  ja: { more: (count) => `他に${String(count)}件のアバター` },
  ko: { more: (count) => `아바타 ${String(count)}개 더` },
  'pt-BR': { more: (count) => `Mais ${String(count)} ${count === 1 ? 'avatar' : 'avatares'}` },
  ru: { more: (count) => `Ещё ${String(count)} ${count === 1 ? 'аватар' : 'аватаров'}` },
  'zh-CN': { more: (count) => `还有 ${String(count)} 个头像` },
}
