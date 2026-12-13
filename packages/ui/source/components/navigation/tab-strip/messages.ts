import type { Messages } from '../../internal/i18n/messages.js'

export interface Texts {
  add: string
  close: (name: string) => string
  moved: (name: string, position: number, total: number) => string
  inGroup: (name: string, group: string) => string
  pin: string
  unpin: string
  closeTab: string
  closeMultiple: string
  closeOthers: string
  closeRight: string
  closeLeft: string
  addToGroup: string
  newGroup: string
  removeFromGroup: string
  group: string
}

export const messages: Messages<Texts> = {
  ar: {
    add: 'علامة تبويب جديدة',
    close: (name: string) => `إغلاق ${name}`,
    moved: (name: string, position: number, total: number) =>
      `تم نقل ${name} إلى الموضع ${String(position)} من ${String(total)}`,
    inGroup: (name: string, group: string) => `${name}، ${group}`,
    pin: 'تثبيت علامة التبويب',
    unpin: 'إلغاء تثبيت علامة التبويب',
    closeTab: 'إغلاق علامة التبويب',
    closeMultiple: 'إغلاق علامات تبويب متعددة',
    closeOthers: 'إغلاق علامات التبويب الأخرى',
    closeRight: 'إغلاق علامات التبويب على اليمين',
    closeLeft: 'إغلاق علامات التبويب على اليسار',
    addToGroup: 'إضافة إلى مجموعة',
    newGroup: 'مجموعة جديدة',
    removeFromGroup: 'إزالة من المجموعة',
    group: 'مجموعة',
  },
  de: {
    add: 'Neuer Tab',
    close: (name: string) => `${name} schließen`,
    moved: (name: string, position: number, total: number) =>
      `${name} verschoben auf Position ${String(position)} von ${String(total)}`,
    inGroup: (name: string, group: string) => `${name}, ${group}`,
    pin: 'Tab anheften',
    unpin: 'Tab lösen',
    closeTab: 'Tab schließen',
    closeMultiple: 'Mehrere Tabs schließen',
    closeOthers: 'Andere Tabs schließen',
    closeRight: 'Tabs rechts schließen',
    closeLeft: 'Tabs links schließen',
    addToGroup: 'Zur Gruppe hinzufügen',
    newGroup: 'Neue Gruppe',
    removeFromGroup: 'Aus Gruppe entfernen',
    group: 'Gruppe',
  },
  en: {
    add: 'New tab',
    close: (name: string) => `Close ${name}`,
    moved: (name: string, position: number, total: number) =>
      `Moved ${name} to position ${String(position)} of ${String(total)}`,
    inGroup: (name: string, group: string) => `${name}, ${group}`,
    pin: 'Pin tab',
    unpin: 'Unpin tab',
    closeTab: 'Close tab',
    closeMultiple: 'Close multiple tabs',
    closeOthers: 'Close other tabs',
    closeRight: 'Close tabs to the right',
    closeLeft: 'Close tabs to the left',
    addToGroup: 'Add to group',
    newGroup: 'New group',
    removeFromGroup: 'Remove from group',
    group: 'Group',
  },
  es: {
    add: 'Nueva pestaña',
    close: (name: string) => `Cerrar ${name}`,
    moved: (name: string, position: number, total: number) =>
      `${name} movido a la posición ${String(position)} de ${String(total)}`,
    inGroup: (name: string, group: string) => `${name}, ${group}`,
    pin: 'Fijar pestaña',
    unpin: 'Dejar de fijar pestaña',
    closeTab: 'Cerrar pestaña',
    closeMultiple: 'Cerrar varias pestañas',
    closeOthers: 'Cerrar otras pestañas',
    closeRight: 'Cerrar pestañas a la derecha',
    closeLeft: 'Cerrar pestañas a la izquierda',
    addToGroup: 'Añadir al grupo',
    newGroup: 'Nuevo grupo',
    removeFromGroup: 'Quitar del grupo',
    group: 'Grupo',
  },
  fr: {
    add: 'Nouvel onglet',
    close: (name: string) => `Fermer ${name}`,
    moved: (name: string, position: number, total: number) =>
      `${name} déplacé en position ${String(position)} sur ${String(total)}`,
    inGroup: (name: string, group: string) => `${name}, ${group}`,
    pin: 'Épingler l’onglet',
    unpin: 'Désépingler l’onglet',
    closeTab: 'Fermer l’onglet',
    closeMultiple: 'Fermer plusieurs onglets',
    closeOthers: 'Fermer les autres onglets',
    closeRight: 'Fermer les onglets à droite',
    closeLeft: 'Fermer les onglets à gauche',
    addToGroup: 'Ajouter au groupe',
    newGroup: 'Nouveau groupe',
    removeFromGroup: 'Retirer du groupe',
    group: 'Groupe',
  },
  it: {
    add: 'Nuova scheda',
    close: (name: string) => `Chiudi ${name}`,
    moved: (name: string, position: number, total: number) =>
      `${name} spostato in posizione ${String(position)} di ${String(total)}`,
    inGroup: (name: string, group: string) => `${name}, ${group}`,
    pin: 'Blocca scheda',
    unpin: 'Sblocca scheda',
    closeTab: 'Chiudi scheda',
    closeMultiple: 'Chiudi più schede',
    closeOthers: 'Chiudi le altre schede',
    closeRight: 'Chiudi le schede a destra',
    closeLeft: 'Chiudi le schede a sinistra',
    addToGroup: 'Aggiungi al gruppo',
    newGroup: 'Nuovo gruppo',
    removeFromGroup: 'Rimuovi dal gruppo',
    group: 'Gruppo',
  },
  ja: {
    add: '新しいタブ',
    close: (name: string) => `${name}を閉じる`,
    moved: (name: string, position: number, total: number) =>
      `${name}を移動しました: ${String(total)}件中${String(position)}番目`,
    inGroup: (name: string, group: string) => `${name}、${group}`,
    pin: 'タブを固定',
    unpin: 'タブの固定を解除',
    closeTab: 'タブを閉じる',
    closeMultiple: '複数のタブを閉じる',
    closeOthers: '他のタブを閉じる',
    closeRight: '右側のタブを閉じる',
    closeLeft: '左側のタブを閉じる',
    addToGroup: 'グループに追加',
    newGroup: '新しいグループ',
    removeFromGroup: 'グループから削除',
    group: 'グループ',
  },
  ko: {
    add: '새 탭',
    close: (name: string) => `${name} 닫기`,
    moved: (name: string, position: number, total: number) =>
      `${name} 이동: ${String(total)}개 중 ${String(position)}번째`,
    inGroup: (name: string, group: string) => `${name}, ${group}`,
    pin: '탭 고정',
    unpin: '탭 고정 해제',
    closeTab: '탭 닫기',
    closeMultiple: '여러 탭 닫기',
    closeOthers: '다른 탭 닫기',
    closeRight: '오른쪽 탭 닫기',
    closeLeft: '왼쪽 탭 닫기',
    addToGroup: '그룹에 추가',
    newGroup: '새 그룹',
    removeFromGroup: '그룹에서 제거',
    group: '그룹',
  },
  'pt-BR': {
    add: 'Nova aba',
    close: (name: string) => `Fechar ${name}`,
    moved: (name: string, position: number, total: number) =>
      `${name} movido para a posição ${String(position)} de ${String(total)}`,
    inGroup: (name: string, group: string) => `${name}, ${group}`,
    pin: 'Fixar aba',
    unpin: 'Desafixar aba',
    closeTab: 'Fechar aba',
    closeMultiple: 'Fechar várias abas',
    closeOthers: 'Fechar outras abas',
    closeRight: 'Fechar abas à direita',
    closeLeft: 'Fechar abas à esquerda',
    addToGroup: 'Adicionar ao grupo',
    newGroup: 'Novo grupo',
    removeFromGroup: 'Remover do grupo',
    group: 'Grupo',
  },
  ru: {
    add: 'Новая вкладка',
    close: (name: string) => `Закрыть ${name}`,
    moved: (name: string, position: number, total: number) =>
      `${name} перемещён: позиция ${String(position)} из ${String(total)}`,
    inGroup: (name: string, group: string) => `${name}, ${group}`,
    pin: 'Закрепить вкладку',
    unpin: 'Открепить вкладку',
    closeTab: 'Закрыть вкладку',
    closeMultiple: 'Закрыть несколько вкладок',
    closeOthers: 'Закрыть другие вкладки',
    closeRight: 'Закрыть вкладки справа',
    closeLeft: 'Закрыть вкладки слева',
    addToGroup: 'Добавить в группу',
    newGroup: 'Новая группа',
    removeFromGroup: 'Удалить из группы',
    group: 'Группа',
  },
  'zh-CN': {
    add: '新标签页',
    close: (name: string) => `关闭 ${name}`,
    moved: (name: string, position: number, total: number) =>
      `已将 ${name} 移至第 ${String(position)} 位，共 ${String(total)} 位`,
    inGroup: (name: string, group: string) => `${name}，${group}`,
    pin: '固定标签页',
    unpin: '取消固定标签页',
    closeTab: '关闭标签页',
    closeMultiple: '关闭多个标签页',
    closeOthers: '关闭其他标签页',
    closeRight: '关闭右侧标签页',
    closeLeft: '关闭左侧标签页',
    addToGroup: '添加到群组',
    newGroup: '新建群组',
    removeFromGroup: '从群组中移除',
    group: '群组',
  },
}
