import { TerminalOutput } from '@dotm4x/ui'

const esc = String.fromCharCode(27)

const output = `${esc}[31merror${esc}[39m TS2322: Type 'string' is not assignable to type 'number'.
  at header.tsx:12`

export default function Failed() {
  return (
    <div style={{ width: 'min(36rem, 100%)' }}>
      <TerminalOutput command="pnpm build" exitCode={1} output={output} />
    </div>
  )
}
