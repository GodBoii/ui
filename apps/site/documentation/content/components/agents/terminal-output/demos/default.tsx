import { TerminalOutput } from '@dotm4x/ui'

const esc = String.fromCharCode(27)

const output = `${esc}[1m RUN ${esc}[22m v5.1.0

 ${esc}[32m✓${esc}[39m header.test.tsx ${esc}[2m(12 tests)${esc}[22m
 ${esc}[32m✓${esc}[39m footer.test.tsx ${esc}[2m(4 tests)${esc}[22m

${esc}[32m Tests  16 passed${esc}[39m`

export default function Default() {
  return (
    <div style={{ width: 'min(36rem, 100%)' }}>
      <TerminalOutput command="pnpm test" exitCode={0} output={output} />
    </div>
  )
}
