import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  pickedUp: (name: string) => string
  over: (name: string, position: string) => string
  moved: (name: string, target: string, position: string) => string
  cancelled: (name: string) => string
  selected: (name: string) => string
  deselected: (name: string) => string
  before: string
  after: string
  inside: string
}

export const messages: Messages<Texts> = {
  ar: {
    pickedUp: (name: string) => `تم رفع ${name}`,
    over: (name: string, position: string) => `${name}، ${position}`,
    moved: (name: string, target: string, position: string) =>
      `نُقل ${name} إلى ${position} ${target}`,
    cancelled: (name: string) => `تم إلغاء نقل ${name}`,
    selected: (name: string) => `تم تحديد ${name}`,
    deselected: (name: string) => `تم إلغاء تحديد ${name}`,
    before: 'قبل',
    after: 'بعد',
    inside: 'داخل',
  },
  de: {
    pickedUp: (name: string) => `${name} aufgenommen`,
    over: (name: string, position: string) => `${position} ${name}`,
    moved: (name: string, target: string, position: string) =>
      `${name} ${position} ${target} verschoben`,
    cancelled: (name: string) => `Verschieben von ${name} abgebrochen`,
    selected: (name: string) => `${name} ausgewählt`,
    deselected: (name: string) => `${name} abgewählt`,
    before: 'vor',
    after: 'nach',
    inside: 'in',
  },
  en: {
    pickedUp: (name: string) => `Picked up ${name}`,
    over: (name: string, position: string) => `${position} ${name}`,
    moved: (name: string, target: string, position: string) =>
      `Moved ${name} ${position} ${target}`,
    cancelled: (name: string) => `Cancelled moving ${name}`,
    selected: (name: string) => `Selected ${name}`,
    deselected: (name: string) => `Deselected ${name}`,
    before: 'before',
    after: 'after',
    inside: 'inside',
  },
  es: {
    pickedUp: (name: string) => `${name} levantado`,
    over: (name: string, position: string) => `${position} de ${name}`,
    moved: (name: string, target: string, position: string) =>
      `${name} movido ${position} de ${target}`,
    cancelled: (name: string) => `Cancelado el movimiento de ${name}`,
    selected: (name: string) => `${name} seleccionado`,
    deselected: (name: string) => `${name} deseleccionado`,
    before: 'antes',
    after: 'después',
    inside: 'dentro',
  },
  fr: {
    pickedUp: (name: string) => `${name} saisi`,
    over: (name: string, position: string) => `${position} ${name}`,
    moved: (name: string, target: string, position: string) =>
      `${name} déplacé ${position} ${target}`,
    cancelled: (name: string) => `Déplacement de ${name} annulé`,
    selected: (name: string) => `${name} sélectionné`,
    deselected: (name: string) => `${name} désélectionné`,
    before: 'avant',
    after: 'après',
    inside: 'dans',
  },
  it: {
    pickedUp: (name: string) => `${name} preso`,
    over: (name: string, position: string) => `${position} ${name}`,
    moved: (name: string, target: string, position: string) =>
      `${name} spostato ${position} ${target}`,
    cancelled: (name: string) => `Spostamento di ${name} annullato`,
    selected: (name: string) => `${name} selezionato`,
    deselected: (name: string) => `${name} deselezionato`,
    before: 'prima',
    after: 'dopo',
    inside: 'dentro',
  },
  ja: {
    pickedUp: (name: string) => `${name}を持ち上げました`,
    over: (name: string, position: string) => `${name}の${position}`,
    moved: (name: string, target: string, position: string) =>
      `${name}を${target}の${position}に移動しました`,
    cancelled: (name: string) => `${name}の移動をキャンセルしました`,
    selected: (name: string) => `${name}を選択しました`,
    deselected: (name: string) => `${name}の選択を解除しました`,
    before: '前',
    after: '後',
    inside: '内',
  },
  ko: {
    pickedUp: (name: string) => `${name} 선택됨`,
    over: (name: string, position: string) => `${name} ${position}`,
    moved: (name: string, target: string, position: string) =>
      `${name}을(를) ${target} ${position}로 이동함`,
    cancelled: (name: string) => `${name} 이동 취소됨`,
    selected: (name: string) => `${name} 선택됨`,
    deselected: (name: string) => `${name} 선택 해제됨`,
    before: '앞',
    after: '뒤',
    inside: '안',
  },
  'pt-BR': {
    pickedUp: (name: string) => `${name} selecionado`,
    over: (name: string, position: string) => `${position} ${name}`,
    moved: (name: string, target: string, position: string) =>
      `${name} movido ${position} ${target}`,
    cancelled: (name: string) => `Movimento de ${name} cancelado`,
    selected: (name: string) => `${name} selecionado`,
    deselected: (name: string) => `${name} desmarcado`,
    before: 'antes',
    after: 'depois',
    inside: 'dentro',
  },
  ru: {
    pickedUp: (name: string) => `${name} захвачен`,
    over: (name: string, position: string) => `${position} ${name}`,
    moved: (name: string, target: string, position: string) =>
      `${name} перемещён ${position} ${target}`,
    cancelled: (name: string) => `Перемещение ${name} отменено`,
    selected: (name: string) => `${name} выбран`,
    deselected: (name: string) => `${name} снят с выбора`,
    before: 'перед',
    after: 'после',
    inside: 'внутрь',
  },
  'zh-CN': {
    pickedUp: (name: string) => `已拿起 ${name}`,
    over: (name: string, position: string) => `${name} ${position}`,
    moved: (name: string, target: string, position: string) =>
      `已将 ${name} 移至 ${target} ${position}`,
    cancelled: (name: string) => `已取消移动 ${name}`,
    selected: (name: string) => `已选择 ${name}`,
    deselected: (name: string) => `已取消选择 ${name}`,
    before: '之前',
    after: '之后',
    inside: '之内',
  },
}
