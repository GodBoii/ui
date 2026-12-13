import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  label: string
  placeholder: string
  send: string
  stop: string
  attach: string
  remove: (name: string) => string
}

export const messages: Messages<Texts> = {
  ar: {
    label: 'رسالة',
    placeholder: 'اكتب رسالة…',
    send: 'إرسال',
    stop: 'إيقاف',
    attach: 'إرفاق ملفات',
    remove: (name: string) => `إزالة ${name}`,
  },
  de: {
    label: 'Nachricht',
    placeholder: 'Nachricht schreiben …',
    send: 'Senden',
    stop: 'Stopp',
    attach: 'Dateien anhängen',
    remove: (name: string) => `${name} entfernen`,
  },
  en: {
    label: 'Message',
    placeholder: 'Write a message…',
    send: 'Send',
    stop: 'Stop',
    attach: 'Attach files',
    remove: (name: string) => `Remove ${name}`,
  },
  es: {
    label: 'Mensaje',
    placeholder: 'Escribe un mensaje…',
    send: 'Enviar',
    stop: 'Detener',
    attach: 'Adjuntar archivos',
    remove: (name: string) => `Quitar ${name}`,
  },
  fr: {
    label: 'Message',
    placeholder: 'Écrire un message…',
    send: 'Envoyer',
    stop: 'Arrêter',
    attach: 'Joindre des fichiers',
    remove: (name: string) => `Retirer ${name}`,
  },
  it: {
    label: 'Messaggio',
    placeholder: 'Scrivi un messaggio…',
    send: 'Invia',
    stop: 'Interrompi',
    attach: 'Allega file',
    remove: (name: string) => `Rimuovi ${name}`,
  },
  ja: {
    label: 'メッセージ',
    placeholder: 'メッセージを入力…',
    send: '送信',
    stop: '停止',
    attach: 'ファイルを添付',
    remove: (name: string) => `${name}を削除`,
  },
  ko: {
    label: '메시지',
    placeholder: '메시지 입력…',
    send: '보내기',
    stop: '중지',
    attach: '파일 첨부',
    remove: (name: string) => `${name} 제거`,
  },
  'pt-BR': {
    label: 'Mensagem',
    placeholder: 'Escreva uma mensagem…',
    send: 'Enviar',
    stop: 'Parar',
    attach: 'Anexar arquivos',
    remove: (name: string) => `Remover ${name}`,
  },
  ru: {
    label: 'Сообщение',
    placeholder: 'Напишите сообщение…',
    send: 'Отправить',
    stop: 'Остановить',
    attach: 'Прикрепить файлы',
    remove: (name: string) => `Удалить ${name}`,
  },
  'zh-CN': {
    label: '消息',
    placeholder: '输入消息…',
    send: '发送',
    stop: '停止',
    attach: '添加附件',
    remove: (name: string) => `移除 ${name}`,
  },
}
