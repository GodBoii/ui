import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  label: string
  placeholder: string
  send: string
  stop: string
  add: string
  remove: (name: string) => string
}

export const messages: Messages<Texts> = {
  ar: {
    label: 'رسالة',
    placeholder: 'اكتب رسالة…',
    send: 'إرسال',
    stop: 'إيقاف',
    add: 'إضافة',
    remove: (name: string) => `إزالة ${name}`,
  },
  de: {
    label: 'Nachricht',
    placeholder: 'Nachricht schreiben …',
    send: 'Senden',
    stop: 'Stopp',
    add: 'Hinzufügen',
    remove: (name: string) => `${name} entfernen`,
  },
  en: {
    label: 'Message',
    placeholder: 'Write a message…',
    send: 'Send',
    stop: 'Stop',
    add: 'Add',
    remove: (name: string) => `Remove ${name}`,
  },
  es: {
    label: 'Mensaje',
    placeholder: 'Escribe un mensaje…',
    send: 'Enviar',
    stop: 'Detener',
    add: 'Añadir',
    remove: (name: string) => `Quitar ${name}`,
  },
  fr: {
    label: 'Message',
    placeholder: 'Écrire un message…',
    send: 'Envoyer',
    stop: 'Arrêter',
    add: 'Ajouter',
    remove: (name: string) => `Retirer ${name}`,
  },
  it: {
    label: 'Messaggio',
    placeholder: 'Scrivi un messaggio…',
    send: 'Invia',
    stop: 'Interrompi',
    add: 'Aggiungi',
    remove: (name: string) => `Rimuovi ${name}`,
  },
  ja: {
    label: 'メッセージ',
    placeholder: 'メッセージを入力…',
    send: '送信',
    stop: '停止',
    add: '追加',
    remove: (name: string) => `${name}を削除`,
  },
  ko: {
    label: '메시지',
    placeholder: '메시지 입력…',
    send: '보내기',
    stop: '중지',
    add: '추가',
    remove: (name: string) => `${name} 제거`,
  },
  'pt-BR': {
    label: 'Mensagem',
    placeholder: 'Escreva uma mensagem…',
    send: 'Enviar',
    stop: 'Parar',
    add: 'Adicionar',
    remove: (name: string) => `Remover ${name}`,
  },
  ru: {
    label: 'Сообщение',
    placeholder: 'Напишите сообщение…',
    send: 'Отправить',
    stop: 'Остановить',
    add: 'Добавить',
    remove: (name: string) => `Удалить ${name}`,
  },
  'zh-CN': {
    label: '消息',
    placeholder: '输入消息…',
    send: '发送',
    stop: '停止',
    add: '添加',
    remove: (name: string) => `移除 ${name}`,
  },
}
