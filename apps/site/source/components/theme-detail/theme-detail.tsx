import {
  Badge,
  Button,
  CopyButton,
  Heading,
  Inline,
  Paragraph,
  SegmentedControl,
  Stack,
  Tabs,
} from '@dotm4x/ui'
import { catalog, relatedThemes } from '@dotm4x/ui-themes/options'
import { emptyTheme, encodeTheme, type Mode, toCss } from '@dotm4x/ui-themes/theme'
import { Moon, SquarePen, Sun } from '@dotm4x/ui/icons'
import { type ReactElement, useState } from 'react'

import { setSiteTheme, useSiteTheme } from '#/components/appearance/site-theme.ts'
import { smoothChange } from '#/components/appearance/smooth-change.ts'
import { HighlightedCode } from '#/components/documentation/highlighted-code.tsx'
import { Canvas } from '#/components/playground/theme/canvas.tsx'
import { useGoogleFonts } from '#/components/playground/theme/use-google-fonts.ts'
import { ThemeCard } from '#/components/theme-catalog/theme-catalog.tsx'
import { sitePath } from '#/site-path.ts'

import { ThemeSummary } from './theme-summary.tsx'

import '#/components/playground/theme/screens/screens.css'
import '#/components/playground/theme/theme-editor.css'
import './theme-detail.css'

const views = [
  { value: 'cards', label: 'Cards' },
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'settings', label: 'Settings' },
] as const

/** One theme of the catalogue: what it looks like, and its stylesheet. */
export function ThemeDetail({ name }: { name: string }): ReactElement | null {
  const [mode, setMode] = useState<Mode>('light')
  const worn = useSiteTheme()
  const item = catalog.find(({ theme }) => theme.name === name)
  useGoogleFonts(item?.theme.shared ?? emptyTheme.shared)

  if (!item) {
    return null
  }

  const { theme, description, tags } = item
  const css = toCss(theme)
  const changesSomething = [theme.light, theme.dark, theme.shared].some(
    (set) => Object.keys(set).length > 0,
  )
  const related = relatedThemes(name)

  return (
    <div className="theme-detail">
      <a className="theme-detail__back" href={sitePath('/themes')}>
        All themes
      </a>
      <header className="theme-detail__heading">
        <Stack gap={4}>
          <Heading level={1}>{theme.name}</Heading>
          <Paragraph>{description}</Paragraph>
          <Inline>
            {tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </Inline>
        </Stack>
        <Inline>
          <Button
            variant="outline"
            aria-pressed={worn === theme.name}
            onClick={() => {
              smoothChange(document.documentElement)
              setSiteTheme(theme)
            }}
          >
            {worn === theme.name ? 'In use' : 'Use'}
          </Button>
          <Button
            render={
              <a
                data-astro-reload
                aria-label={`Customize ${theme.name}`}
                href={sitePath(`/playground#theme=${encodeTheme(theme)}`)}
              />
            }
            size="icon"
            variant="outline"
          >
            <SquarePen />
          </Button>
          {changesSomething && (
            <CopyButton label="Copy" size="medium" value={css} variant="primary" />
          )}
        </Inline>
      </header>

      <Tabs defaultValue="cards">
        <div className="theme-detail__bar">
          <Tabs.List aria-label="Preview">
            {views.map((view) => (
              <Tabs.Trigger key={view.value} value={view.value}>
                {view.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <SegmentedControl
            aria-label="Preview mode"
            size="small"
            value={mode}
            onValueChange={(next) => {
              setMode(next)
            }}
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
        {views.map((view) => (
          <Tabs.Content key={view.value} value={view.value}>
            <div
              className="theme-editor__stage theme-detail__stage"
              data-mode={mode}
              data-theme="default"
              style={{ ...theme.shared, ...theme[mode] }}
            >
              <Canvas view={view.value} />
            </div>
          </Tabs.Content>
        ))}
      </Tabs>

      <Tabs defaultValue="summary" className="theme-detail__about">
        <Tabs.List aria-label="About the theme">
          <Tabs.Trigger value="summary">Summary</Tabs.Trigger>
          {/* dotm4x/ui itself changes nothing, so it has no stylesheet to show. */}
          {changesSomething && <Tabs.Trigger value="code">Code</Tabs.Trigger>}
        </Tabs.List>
        <Tabs.Content value="summary">
          <ThemeSummary mode={mode} theme={theme} />
        </Tabs.Content>
        {changesSomething && (
          <Tabs.Content value="code">
            <HighlightedCode code={css} language="css" title={`${theme.name}.css`} />
          </Tabs.Content>
        )}
      </Tabs>

      {related.length > 0 && (
        <section aria-labelledby="more-like-this" className="theme-detail__more">
          <Heading id="more-like-this">More like this</Heading>
          <ul className="theme-catalog__grid">
            {related.map((other) => (
              <ThemeCard key={other.theme.name} item={other} mode={mode} />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
