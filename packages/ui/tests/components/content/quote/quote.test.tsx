import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Quote } from '../../../../source/components/content/quote/index.js'

describe('Quote', () => {
  it('renders semantic quote and attribution elements', () => {
    render(
      <Quote>
        <Quote.Text>Clarity is a feature.</Quote.Text>
        <Quote.Attribution>
          <Quote.Author>Ada Lovelace</Quote.Author>
          <Quote.Detail>Engineer</Quote.Detail>
          <Quote.Source>Notes</Quote.Source>
        </Quote.Attribution>
      </Quote>,
    )

    expect(screen.getByText('Clarity is a feature.').tagName).toBe('BLOCKQUOTE')
    expect(screen.getByText('Ada Lovelace').tagName).toBe('SPAN')
    expect(screen.getByText('Engineer').tagName).toBe('SPAN')
    expect(screen.getByText('Notes').tagName).toBe('CITE')
    expect(screen.getByText('Ada Lovelace').closest('figcaption')).toBeInTheDocument()
  })

  it('applies the selected variant and supports native blockquote attributes', () => {
    render(
      <Quote variant="featured" data-testid="quote">
        <Quote.Text cite="https://example.com" lang="fr">
          Bonjour.
        </Quote.Text>
      </Quote>,
    )

    expect(screen.getByTestId('quote')).toHaveClass('m4x-quote--featured')
    expect(screen.getByText('Bonjour.')).toHaveAttribute('cite', 'https://example.com')
    expect(screen.getByText('Bonjour.')).toHaveAttribute('lang', 'fr')
  })

  it('forwards refs to the root and parts', () => {
    const quoteRef = createRef<HTMLElement>()
    const textRef = createRef<HTMLQuoteElement>()
    render(
      <Quote ref={quoteRef}>
        <Quote.Text ref={textRef}>Text.</Quote.Text>
      </Quote>,
    )

    expect(quoteRef.current?.tagName).toBe('FIGURE')
    expect(textRef.current?.tagName).toBe('BLOCKQUOTE')
  })
})
