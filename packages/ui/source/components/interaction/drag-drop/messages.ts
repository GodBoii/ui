import type { Messages } from '../../internal/i18n/messages.js'
export const messages: Messages<{
  instructions: string
  pick: string
  drop: string
  cancel: string
}> = {
  en: {
    instructions: 'Space to pick up or drop. Arrows choose a destination. Escape cancels.',
    pick: 'Picked up',
    drop: 'Dropped at',
    cancel: 'Cancelled',
  },
  es: {
    instructions:
      'Espacio para levantar o soltar. Flechas para elegir destino. Escape para cancelar.',
    pick: 'Elemento levantado',
    drop: 'Soltado en',
    cancel: 'Cancelado',
  },
  de: {
    instructions: 'Leertaste zum Aufnehmen und Ablegen. Pfeile wählen das Ziel. Escape bricht ab.',
    pick: 'Aufgenommen',
    drop: 'Abgelegt bei',
    cancel: 'Abgebrochen',
  },
  fr: {
    instructions:
      'Espace pour saisir ou déposer. Flèches pour choisir la destination. Échap pour annuler.',
    pick: 'Saisi',
    drop: 'Déposé sur',
    cancel: 'Annulé',
  },
  it: {
    instructions:
      'Spazio per prendere o rilasciare. Frecce per scegliere la destinazione. Esc per annullare.',
    pick: 'Preso',
    drop: 'Rilasciato su',
    cancel: 'Annullato',
  },
  'pt-BR': {
    instructions: 'Espaço para pegar ou soltar. Setas para escolher o destino. Esc para cancelar.',
    pick: 'Selecionado',
    drop: 'Solto em',
    cancel: 'Cancelado',
  },
  ru: {
    instructions: 'Пробел для захвата и перемещения. Стрелки для выбора цели. Escape для отмены.',
    pick: 'Выбрано',
    drop: 'Перемещено в',
    cancel: 'Отменено',
  },
  ar: {
    instructions: 'المسافة للرفع والإفلات، والأسهم لاختيار الوجهة، وEscape للإلغاء.',
    pick: 'تم رفع',
    drop: 'تم الإفلات في',
    cancel: 'تم الإلغاء',
  },
  ja: {
    instructions: 'スペースで選択と配置、矢印で移動先を選択、Escでキャンセル。',
    pick: '選択',
    drop: '配置先',
    cancel: 'キャンセル',
  },
  ko: {
    instructions: '스페이스로 선택 및 놓기, 화살표로 대상 선택, Esc로 취소합니다.',
    pick: '선택',
    drop: '놓은 위치',
    cancel: '취소됨',
  },
  'zh-CN': {
    instructions: '空格键拾取或放下，方向键选择目标，Esc 取消。',
    pick: '已拾取',
    drop: '已放到',
    cancel: '已取消',
  },
}
