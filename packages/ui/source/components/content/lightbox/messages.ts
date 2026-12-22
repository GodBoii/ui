import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  previous: string
  next: string
  thumbnails: string
  counter: (index: number, total: number) => string
}

export const messages: Messages<Texts> = {
  ar: {
    previous: 'الصورة السابقة',
    next: 'الصورة التالية',
    thumbnails: 'الصور المصغرة',
    counter: (index: number, total: number) => `${String(index)} من ${String(total)}`,
  },
  de: {
    previous: 'Vorheriges Bild',
    next: 'Nächstes Bild',
    thumbnails: 'Vorschaubilder',
    counter: (index: number, total: number) => `${String(index)} von ${String(total)}`,
  },
  en: {
    previous: 'Previous image',
    next: 'Next image',
    thumbnails: 'Thumbnails',
    counter: (index: number, total: number) => `${String(index)} of ${String(total)}`,
  },
  es: {
    previous: 'Imagen anterior',
    next: 'Imagen siguiente',
    thumbnails: 'Miniaturas',
    counter: (index: number, total: number) => `${String(index)} de ${String(total)}`,
  },
  fr: {
    previous: 'Image précédente',
    next: 'Image suivante',
    thumbnails: 'Vignettes',
    counter: (index: number, total: number) => `${String(index)} sur ${String(total)}`,
  },
  it: {
    previous: 'Immagine precedente',
    next: 'Immagine successiva',
    thumbnails: 'Miniature',
    counter: (index: number, total: number) => `${String(index)} di ${String(total)}`,
  },
  ja: {
    previous: '前の画像',
    next: '次の画像',
    thumbnails: 'サムネイル',
    counter: (index: number, total: number) => `${String(total)}件中${String(index)}件目`,
  },
  ko: {
    previous: '이전 이미지',
    next: '다음 이미지',
    thumbnails: '미리보기 이미지',
    counter: (index: number, total: number) => `${String(total)}개 중 ${String(index)}번째`,
  },
  'pt-BR': {
    previous: 'Imagem anterior',
    next: 'Próxima imagem',
    thumbnails: 'Miniaturas',
    counter: (index: number, total: number) => `${String(index)} de ${String(total)}`,
  },
  ru: {
    previous: 'Предыдущее изображение',
    next: 'Следующее изображение',
    thumbnails: 'Миниатюры',
    counter: (index: number, total: number) => `${String(index)} из ${String(total)}`,
  },
  'zh-CN': {
    previous: '上一张图片',
    next: '下一张图片',
    thumbnails: '缩略图',
    counter: (index: number, total: number) => `第 ${String(index)} 张，共 ${String(total)} 张`,
  },
}
