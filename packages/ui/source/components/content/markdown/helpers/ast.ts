export type Alignment = 'start' | 'center' | 'end'

export type Inline =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'strong' | 'emphasis' | 'strike'; children: Inline[] }
  | { type: 'link'; href: string; title: string | undefined; children: Inline[] }
  | { type: 'image'; src: string; alt: string; title: string | undefined }
  | { type: 'break' }
  | { type: 'soft' }

export interface ListItem {
  checked: boolean | null
  children: Block[]
}

export type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; text: string }
  | { type: 'code'; language: string | undefined; value: string; closed: boolean }
  | { type: 'quote'; children: Block[] }
  | { type: 'list'; ordered: boolean; start: number; loose: boolean; items: ListItem[] }
  | { type: 'table'; align: (Alignment | null)[]; header: string[]; rows: string[][] }
  | { type: 'rule' }
