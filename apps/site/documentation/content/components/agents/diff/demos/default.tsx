import { Diff } from '@dotm4x/ui'

const before = `export function Header() {
  return (
    <header className="header">
      <h1>Welcome</h1>
    </header>
  )
}`

const after = `export function Header({ title }: { title: string }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <nav />
    </header>
  )
}`

export default function Default() {
  return (
    <div style={{ width: 'min(36rem, 100%)' }}>
      <Diff after={after} before={before} filename="header.tsx" />
    </div>
  )
}
