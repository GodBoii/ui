import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  approve: string
  deny: string
  approved: string
  denied: string
  waiting: string
}

export const messages: Messages<Texts> = {
  ar: {
    approve: 'موافقة',
    deny: 'رفض',
    approved: 'تمت الموافقة',
    denied: 'تم الرفض',
    waiting: 'في انتظار الموافقة',
  },
  de: {
    approve: 'Genehmigen',
    deny: 'Ablehnen',
    approved: 'Genehmigt',
    denied: 'Abgelehnt',
    waiting: 'Wartet auf Genehmigung',
  },
  en: {
    approve: 'Approve',
    deny: 'Deny',
    approved: 'Approved',
    denied: 'Denied',
    waiting: 'Waiting for approval',
  },
  es: {
    approve: 'Aprobar',
    deny: 'Rechazar',
    approved: 'Aprobado',
    denied: 'Rechazado',
    waiting: 'Esperando aprobación',
  },
  fr: {
    approve: 'Approuver',
    deny: 'Refuser',
    approved: 'Approuvé',
    denied: 'Refusé',
    waiting: "En attente d'approbation",
  },
  it: {
    approve: 'Approva',
    deny: 'Rifiuta',
    approved: 'Approvato',
    denied: 'Rifiutato',
    waiting: 'In attesa di approvazione',
  },
  ja: {
    approve: '承認',
    deny: '拒否',
    approved: '承認済み',
    denied: '拒否済み',
    waiting: '承認待ち',
  },
  ko: {
    approve: '승인',
    deny: '거부',
    approved: '승인됨',
    denied: '거부됨',
    waiting: '승인 대기 중',
  },
  'pt-BR': {
    approve: 'Aprovar',
    deny: 'Negar',
    approved: 'Aprovado',
    denied: 'Negado',
    waiting: 'Aguardando aprovação',
  },
  ru: {
    approve: 'Одобрить',
    deny: 'Отклонить',
    approved: 'Одобрено',
    denied: 'Отклонено',
    waiting: 'Ожидает одобрения',
  },
  'zh-CN': {
    approve: '批准',
    deny: '拒绝',
    approved: '已批准',
    denied: '已拒绝',
    waiting: '等待批准',
  },
}
