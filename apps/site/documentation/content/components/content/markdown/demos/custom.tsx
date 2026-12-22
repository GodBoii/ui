import { Markdown, Paragraph } from '@dotm4x/ui'

const text =
  '## A custom heading\n\nLinks show an arrow, [like this one](https://example.com), and code is not highlighted.\n\n```sh\nls -la\n```'

export default function Custom() {
  return (
    <div style={{ width: 'min(36rem, 100%)' }}>
      <Markdown
        components={{
          heading: ({ children, level }) => (
            <Paragraph style={{ fontWeight: 'var(--m4x-font-weight-semibold)' }}>
              {'#'.repeat(level)} {children}
            </Paragraph>
          ),
          link: ({ children, href }) => (
            <a href={href} style={{ textDecoration: 'underline dotted' }}>
              {children} ↗
            </a>
          ),
          codeBlock: ({ code, language }) => (
            <pre style={{ margin: 0, padding: 12, border: '1px dashed currentColor' }}>
              {language}: {code}
            </pre>
          ),
        }}
      >
        {text}
      </Markdown>
    </div>
  )
}
