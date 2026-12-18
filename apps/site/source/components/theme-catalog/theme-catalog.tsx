import {
  Button,
  ControlGroup,
  CopyButton,
  Heading,
  Paragraph,
  SearchField,
  SegmentedControl,
  Select,
} from '@dotm4x/ui'
import { catalog, type CatalogTheme, findThemes } from '@dotm4x/ui-themes/options'
import { encodeTheme, type Mode, toCss } from '@dotm4x/ui-themes/theme'
import { ArrowRight, Moon, SquarePen, Sun } from '@dotm4x/ui/icons'
import { type ReactElement, useState } from 'react'

import { sitePath } from '#/site-path.ts'

import { ThemePreview } from './theme-preview.tsx'

import './theme-catalog.css'

const tags = [...new Set(catalog.flatMap((item) => item.tags))].sort()
const swatches = [
  'color-mix(in srgb, var(--m4x-color-primary) 25%, var(--m4x-color-background))',
  'color-mix(in srgb, var(--m4x-color-primary) 55%, var(--m4x-color-background))',
  'var(--m4x-color-primary)',
  'var(--m4x-color-text)',
] as const

/** One theme in a list: its preview, palette, and actions. */
export function ThemeCard({ item, mode }: { item: CatalogTheme; mode: Mode }): ReactElement {
  const { theme } = item
  const detail = sitePath(`/themes/${theme.name}`)

  return (
    <li className="theme-catalog__item">
      <a aria-hidden="true" className="theme-catalog__cover" href={detail} tabIndex={-1}>
        <ThemePreview item={item} mode={mode} />
      </a>
      <div className="theme-catalog__about">
        <div className="theme-catalog__description">
          <Heading level={2}>
            <a href={detail}>{theme.name}</a>
          </Heading>
          <Paragraph>{item.description}</Paragraph>
        </div>
        <div
          aria-hidden="true"
          className="theme-catalog__swatches"
          data-mode={mode}
          data-theme="default"
          style={{ ...theme.shared, ...theme[mode] }}
        >
          {swatches.map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </div>
        <div className="theme-catalog__actions">
          <Button
            render={<a href={detail} aria-label={`View ${theme.name}`} />}
            variant="ghost"
            size="icon-small"
          >
            <ArrowRight />
          </Button>
          <Button
            render={
              <a
                data-astro-reload
                aria-label={`Customize ${theme.name}`}
                href={sitePath(`/playground#theme=${encodeTheme(theme)}`)}
              />
            }
            variant="ghost"
            size="icon-small"
          >
            <SquarePen />
          </Button>
          <CopyButton
            label={`Copy ${theme.name}`}
            showLabel={false}
            size="icon-small"
            value={toCss(theme)}
          />
        </div>
      </div>
    </li>
  )
}

/** Every theme the site offers, to search, try, and take. */
export function ThemeCatalog(): ReactElement {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('all')
  const [mode, setMode] = useState<Mode>('dark')
  const found = findThemes(query, tag === 'all' ? null : tag)

  return (
    <div className="theme-catalog">
      <header className="theme-catalog__heading">
        <div className="theme-catalog__intro">
          <nav aria-label="Breadcrumb" className="theme-catalog__breadcrumb">
            <span>Library</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Themes</span>
          </nav>
          <Heading level={1}>Themes</Heading>
          <Paragraph>Explore distinct visual styles for your interface.</Paragraph>
        </div>
        <Button render={<a data-astro-reload href={sitePath('/playground')} />} variant="outline">
          Create a theme
        </Button>
      </header>

      <div className="theme-catalog__filters">
        <ControlGroup className="theme-catalog__controls">
          <SearchField
            aria-label="Search themes"
            placeholder="Search themes…"
            value={query}
            onValueChange={setQuery}
          />
          <Select
            onValueChange={(value) => {
              setTag(value ?? 'all')
            }}
            value={tag}
          >
            <Select.Trigger aria-label="Filter themes by style">
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Content>
              <Select.List>
                {['all', ...tags].map((name) => (
                  <Select.Item key={name} value={name}>
                    {name === 'all' ? 'All styles' : name}
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Content>
          </Select>
        </ControlGroup>
        <Paragraph className="theme-catalog__count" role="status" aria-live="polite">
          {found.length} of {catalog.length} themes
        </Paragraph>
        <SegmentedControl
          aria-label="Preview mode"
          className="theme-catalog__mode"
          size="small"
          value={mode}
          onValueChange={setMode}
        >
          <SegmentedControl.Item
            aria-label="Light"
            icon={<Sun aria-hidden="true" />}
            value="light"
          />
          <SegmentedControl.Item
            aria-label="Dark"
            icon={<Moon aria-hidden="true" />}
            value="dark"
          />
        </SegmentedControl>
      </div>

      {found.length === 0 ? (
        <Paragraph role="status">No theme matches the current search.</Paragraph>
      ) : (
        <ul className="theme-catalog__grid">
          {found.map((item) => (
            <ThemeCard key={item.theme.name} item={item} mode={mode} />
          ))}
        </ul>
      )}
    </div>
  )
}
