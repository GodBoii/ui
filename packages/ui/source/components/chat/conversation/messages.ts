import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  label: string
  scrollToBottom: string
}

export const messages: Messages<Texts> = {
  ar: { label: 'المحادثة', scrollToBottom: 'الانتقال إلى أحدث رسالة' },
  de: { label: 'Unterhaltung', scrollToBottom: 'Zur neuesten Nachricht scrollen' },
  en: { label: 'Conversation', scrollToBottom: 'Scroll to the latest message' },
  es: { label: 'Conversación', scrollToBottom: 'Ir al último mensaje' },
  fr: { label: 'Conversation', scrollToBottom: 'Aller au dernier message' },
  it: { label: 'Conversazione', scrollToBottom: "Vai all'ultimo messaggio" },
  ja: { label: '会話', scrollToBottom: '最新のメッセージへ移動' },
  ko: { label: '대화', scrollToBottom: '최신 메시지로 이동' },
  'pt-BR': { label: 'Conversa', scrollToBottom: 'Ir para a mensagem mais recente' },
  ru: { label: 'Беседа', scrollToBottom: 'К последнему сообщению' },
  'zh-CN': { label: '对话', scrollToBottom: '滚动到最新消息' },
}
