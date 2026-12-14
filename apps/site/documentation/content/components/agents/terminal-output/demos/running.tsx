import { TerminalOutput } from '@dotm4x/ui'
import { useEffect, useState } from 'react'

const lines = [
  'Building…',
  'Compiling 240 modules…',
  'Optimizing the images…',
  'Writing the files…',
]

export default function Running() {
  const [shown, setShown] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setShown((current) => (current < lines.length ? current + 1 : current))
    }, 900)

    return () => {
      clearInterval(timer)
    }
  }, [])

  return (
    <div style={{ width: 'min(36rem, 100%)' }}>
      <TerminalOutput
        command="pnpm build"
        output={lines.slice(0, shown).join('\n')}
        streaming={shown < lines.length}
        {...(shown === lines.length && { exitCode: 0 })}
      />
    </div>
  )
}
