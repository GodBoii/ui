import { render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'

import { Markdown } from '../../../../source/components/content/markdown/index.js'

describe('Markdown', () => {
  it('shows headings, paragraphs, emphasis, and code as elements', () => {
    render(<Markdown>{'# Title\n\nSome **bold**, *italic*, ~~gone~~, and `code`.'}</Markdown>)

    expect(screen.getByRole('heading', { level: 1, name: 'Title' })).toBeInTheDocument()
    expect(screen.getByText('bold').tagName).toBe('STRONG')
    expect(screen.getByText('italic').tagName).toBe('EM')
    expect(screen.getByText('gone').tagName).toBe('DEL')
    expect(screen.getByText('code').tagName).toBe('CODE')
  })

  it('shows lists, nested lists, and tasks', () => {
    render(<Markdown>{'1. one\n2. two\n   - nested\n\n- [x] done\n- [ ] todo'}</Markdown>)

    expect(screen.getByText('one').closest('ol')).not.toBeNull()
    expect(screen.getByText('nested').closest('ul')?.closest('li')).toHaveTextContent('two')
    expect(screen.getByRole('checkbox', { checked: true })).toBeDisabled()
    expect(screen.getByRole('checkbox', { checked: false })).toBeDisabled()
  })

  it('keeps the number an ordered list starts from', () => {
    render(<Markdown>{'3. c\n4. d'}</Markdown>)

    expect(screen.getByRole('list')).toHaveAttribute('start', '3')
  })

  it('shows a table with the alignment of its columns', () => {
    render(<Markdown>{'| Name | Qty |\n| :-- | --: |\n| Apples | 3 |'}</Markdown>)

    const table = screen.getByRole('table')

    expect(within(table).getByRole('columnheader', { name: 'Qty' })).toHaveClass(
      'm4x-table__head--end',
    )
    expect(within(table).getByRole('cell', { name: 'Apples' })).not.toHaveClass(
      'm4x-table__cell--end',
    )
    expect(within(table).getByRole('cell', { name: 'Apples' })).toBeInTheDocument()
  })

  it('shows quotes and rules', () => {
    render(<Markdown>{'> quoted\n\n---\n\nafter'}</Markdown>)

    expect(screen.getByText('quoted').closest('blockquote')).not.toBeNull()
    expect(screen.getAllByRole('separator').length).toBeGreaterThan(0)
  })

  describe('links and images', () => {
    it('opens a link to another site in a new tab, and keeps a link of the site in place', () => {
      render(<Markdown>{'[out](https://example.com) and [in](/docs "Docs")'}</Markdown>)

      expect(screen.getByRole('link', { name: 'out' })).toHaveAttribute('target', '_blank')
      expect(screen.getByRole('link', { name: 'out' })).toHaveAttribute(
        'rel',
        'noopener noreferrer',
      )
      expect(screen.getByRole('link', { name: 'in' })).not.toHaveAttribute('target')
      expect(screen.getByRole('link', { name: 'in' })).toHaveAttribute('title', 'Docs')
    })

    it('never makes a link or an image of an address that runs code', () => {
      render(<Markdown>{'[click](javascript:alert(1)) ![pic](javascript:alert(1))'}</Markdown>)

      expect(screen.queryByRole('link')).not.toBeInTheDocument()
      expect(screen.queryByRole('img')).not.toBeInTheDocument()
      expect(screen.getByText(/click/)).toBeInTheDocument()
    })

    it('shows an image with its text', () => {
      render(<Markdown>{'![A chart](https://example.com/c.png)'}</Markdown>)

      expect(screen.getByRole('img', { name: 'A chart' })).toHaveAttribute(
        'src',
        'https://example.com/c.png',
      )
    })
  })

  it('never writes HTML: it stays text', () => {
    const { container } = render(
      <Markdown>{'<img src=x onerror=alert(1)> <script>alert(1)</script>'}</Markdown>,
    )

    expect(container.querySelector('script')).toBeNull()
    expect(container.querySelector('img')).toBeNull()
    expect(container).toHaveTextContent('<script>alert(1)</script>')
  })

  describe('code', () => {
    it('shows a block with its language and a way to copy it', () => {
      render(<Markdown>{'```ts\nconst a = 1\n```'}</Markdown>)

      expect(screen.getByText('ts')).toBeInTheDocument()
      expect(screen.getByText('const a = 1')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /copy/i })).toBeInTheDocument()
    })

    it('shows a block with no language, and one whose fence is not closed', () => {
      render(<Markdown>{'```\nplain\n```\n\n```js\nlet x'}</Markdown>)

      expect(screen.getByText('plain')).toBeInTheDocument()
      expect(screen.getByText('let x')).toBeInTheDocument()
    })
  })

  describe('streaming', () => {
    it('is busy while the text arrives, and not otherwise', () => {
      const { container, rerender } = render(<Markdown streaming>{'a'}</Markdown>)

      expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true')

      rerender(<Markdown>{'a'}</Markdown>)

      expect(container.firstElementChild).not.toHaveAttribute('aria-busy')
    })

    it('closes bold text and a link that are still open, only at the end', () => {
      const { rerender } = render(
        <Markdown streaming>{'Now **bold and [the docs](https://exa'}</Markdown>,
      )

      expect(screen.getByText(/bold and/).tagName).toBe('STRONG')
      expect(screen.queryByRole('link')).not.toBeInTheDocument()
      expect(screen.queryByText(/\*\*/)).not.toBeInTheDocument()

      rerender(<Markdown>{'Now **bold and [the docs](https://exa'}</Markdown>)

      expect(screen.getByText(/\*\*bold/)).toBeInTheDocument()
    })

    it('closes what is open in the last item of a list and in a quote', () => {
      const { rerender } = render(<Markdown streaming>{'- first **a**\n- last **b'}</Markdown>)

      expect(screen.getByText('b').tagName).toBe('STRONG')

      rerender(<Markdown streaming>{'> quoted *c'}</Markdown>)

      expect(screen.getByText('c').tagName).toBe('EM')
    })

    it('leaves what is open in a block that another block follows', () => {
      render(<Markdown streaming>{'one **open\n\ntwo'}</Markdown>)

      expect(screen.getByText(/one \*\*open/)).toBeInTheDocument()
    })

    it('leaves a symbol that is not at the end as it is', () => {
      render(<Markdown streaming>{'a ** b\n\nlast'}</Markdown>)

      expect(screen.getByText(/a \*\* b/)).toBeInTheDocument()
    })
  })

  it('shows a soft line break as a space unless breaks are asked for', () => {
    const { container, rerender } = render(<Markdown>{'a\nb'}</Markdown>)

    expect(container.querySelector('br')).toBeNull()

    rerender(<Markdown breaks>{'a\nb'}</Markdown>)

    expect(container.querySelector('br')).not.toBeNull()
  })

  describe('components', () => {
    it('shows an element with the component given for it', () => {
      render(
        <Markdown
          components={{
            heading: ({ children, level }) => (
              <b data-testid="h">
                {`${String(level)}:`}
                {children}
              </b>
            ),
            link: ({ children, href }) => (
              <a data-testid="l" href={href}>
                {children}
              </a>
            ),
            codeBlock: ({ closed, code, language }) => (
              <pre data-testid="c">{`${language ?? ''}|${String(closed)}|${code}`}</pre>
            ),
          }}
        >
          {'## Hi\n\n[x](/y)\n\n```sh\nls'}
        </Markdown>,
      )

      expect(screen.getByTestId('h')).toHaveTextContent('2:Hi')
      expect(screen.getByTestId('l')).toHaveAttribute('href', '/y')
      expect(screen.getByTestId('c')).toHaveTextContent('sh|false|ls')
    })

    it('lets a component use hooks, even when the number of elements changes', () => {
      function Counter({ code }: { code: string }) {
        const [count] = useState(code.length)

        return <pre>{count}</pre>
      }

      const { rerender } = render(
        <Markdown components={{ codeBlock: Counter }}>{'```\na\n```'}</Markdown>,
      )

      rerender(
        <Markdown components={{ codeBlock: Counter }}>
          {'text\n\n```\na\n```\n\n```\nb\n```'}
        </Markdown>,
      )

      expect(screen.getAllByText('1')).toHaveLength(2)
    })
  })

  it('forwards native attributes and its ref', () => {
    let element: HTMLDivElement | null = null
    render(
      <Markdown
        ref={(node) => {
          element = node
        }}
        aria-label="Answer"
        className="mine"
      >
        {'text'}
      </Markdown>,
    )

    expect(element).toBe(screen.getByLabelText('Answer'))
    expect(element).toHaveClass('m4x-markdown', 'mine')
  })

  it('shows nothing for an empty text', () => {
    const { container } = render(<Markdown>{''}</Markdown>)

    expect(container.firstElementChild).toBeEmptyDOMElement()
  })
})
