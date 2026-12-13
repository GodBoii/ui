import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  checkpoint: string
  restore: string
}

export const messages: Messages<Texts> = {
  ar: { checkpoint: 'نقطة تحقق', restore: 'استعادة' },
  de: { checkpoint: 'Checkpoint', restore: 'Wiederherstellen' },
  en: { checkpoint: 'Checkpoint', restore: 'Restore' },
  es: { checkpoint: 'Punto de control', restore: 'Restaurar' },
  fr: { checkpoint: 'Point de contrôle', restore: 'Restaurer' },
  it: { checkpoint: 'Checkpoint', restore: 'Ripristina' },
  ja: { checkpoint: 'チェックポイント', restore: '復元' },
  ko: { checkpoint: '체크포인트', restore: '복원' },
  'pt-BR': { checkpoint: 'Ponto de controle', restore: 'Restaurar' },
  ru: { checkpoint: 'Контрольная точка', restore: 'Восстановить' },
  'zh-CN': { checkpoint: '检查点', restore: '恢复' },
}
