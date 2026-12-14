import type { Messages } from '../../internal/i18n/messages.js'

import type { TraceStatus } from './types.js'

export type Texts = { [status in TraceStatus]: string }

export const messages: Messages<Texts> = {
  ar: {
    pending: 'قيد الانتظار',
    running: 'قيد التشغيل',
    waiting: 'في انتظار الرد',
    complete: 'مكتمل',
    error: 'فشل',
    cancelled: 'ملغى',
  },
  de: {
    pending: 'Ausstehend',
    running: 'Läuft',
    waiting: 'Wartet',
    complete: 'Abgeschlossen',
    error: 'Fehlgeschlagen',
    cancelled: 'Abgebrochen',
  },
  en: {
    pending: 'Pending',
    running: 'Running',
    waiting: 'Waiting',
    complete: 'Complete',
    error: 'Failed',
    cancelled: 'Cancelled',
  },
  es: {
    pending: 'Pendiente',
    running: 'En curso',
    waiting: 'En espera',
    complete: 'Completado',
    error: 'Fallido',
    cancelled: 'Cancelado',
  },
  fr: {
    pending: 'À venir',
    running: 'En cours',
    waiting: 'En attente',
    complete: 'Terminé',
    error: 'Échec',
    cancelled: 'Annulé',
  },
  it: {
    pending: 'In sospeso',
    running: 'In corso',
    waiting: 'In attesa',
    complete: 'Completato',
    error: 'Non riuscito',
    cancelled: 'Annullato',
  },
  ja: {
    pending: '保留中',
    running: '実行中',
    waiting: '待機中',
    complete: '完了',
    error: '失敗',
    cancelled: 'キャンセル済み',
  },
  ko: {
    pending: '예정',
    running: '실행 중',
    waiting: '대기 중',
    complete: '완료',
    error: '실패',
    cancelled: '취소됨',
  },
  'pt-BR': {
    pending: 'Pendente',
    running: 'Em andamento',
    waiting: 'Aguardando',
    complete: 'Concluído',
    error: 'Falhou',
    cancelled: 'Cancelado',
  },
  ru: {
    pending: 'Ожидает',
    running: 'Выполняется',
    waiting: 'Ждёт ответа',
    complete: 'Готово',
    error: 'Ошибка',
    cancelled: 'Отменено',
  },
  'zh-CN': {
    pending: '待处理',
    running: '运行中',
    waiting: '等待中',
    complete: '已完成',
    error: '失败',
    cancelled: '已取消',
  },
}
