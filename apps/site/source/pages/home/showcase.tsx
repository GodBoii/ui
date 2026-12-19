import {
  Badge,
  Button,
  Command,
  Input,
  NoDataDrawing,
  OfflineDrawing,
  Paragraph,
  Progress,
  Switch,
} from '@dotm4x/ui'
import { catalog } from '@dotm4x/ui-themes/options'
import { toCss } from '@dotm4x/ui-themes/theme'
import { Archive, FilePlus, FolderOpen, Palette, Settings } from '@dotm4x/ui/icons'
import type { ReactElement } from 'react'

import { useMode } from '#/components/mode/index.ts'
import { iconCatalog } from '#/documentation/icon-catalog.ts'
import { sitePath } from '#/site-path.ts'

// Every few dozen icons, so the sample spans the whole set.
const sample = iconCatalog.filter((_, index) => index % 70 === 0).slice(0, 24)

const groups = [
  {
    label: 'Notes',
    items: [
      {
        value: 'new',
        label: 'New note',
        icon: <FilePlus aria-hidden="true" size={16} />,
      },
      {
        value: 'open',
        label: 'Open folder',
        icon: <FolderOpen aria-hidden="true" size={16} />,
      },
      { value: 'archive', label: 'Archive note', icon: <Archive aria-hidden="true" size={16} /> },
    ],
  },
  {
    label: 'Application',
    items: [
      {
        value: 'theme',
        label: 'Change theme',
        icon: <Palette aria-hidden="true" size={16} />,
        keywords: ['color', 'appearance'],
      },
      {
        value: 'settings',
        label: 'Open settings',
        icon: <Settings aria-hidden="true" size={16} />,
      },
    ],
  },
]

/** Themes that look nothing alike, so the same interface reads differently in each. */
const themed = ['pocket', 'vapor', 'blueprint']
  .map((name) => catalog.find(({ theme }) => theme.name === name))
  .filter((item) => item !== undefined)

/**
 * The same small interface, dressed by one theme each. The theme applies to this box alone: its
 * name is an attribute, so its stylesheet matches here and nowhere else on the page.
 */
function Themed({ index }: { index: number }): ReactElement | null {
  const { resolved } = useMode()
  const item = themed[index]

  if (!item) {
    return null
  }

  const { theme } = item

  return (
    <div className="themed" data-mode={resolved} data-theme={theme.name}>
      <style>{toCss(theme)}</style>
      <header>
        <strong>Team plan</strong>
        <Badge variant="secondary">Active</Badge>
      </header>
      <Input aria-label={`Email, ${theme.name} theme`} placeholder="teammate@company.com" />
      <Progress aria-label="Seats used" value={64} />
      <Switch label="Weekly summary" />
      <div className="themed__actions">
        <Button size="small">Upgrade</Button>
        <Button size="small" variant="outline">
          Cancel
        </Button>
      </div>
      <span className="themed__name">{theme.name}</span>
    </div>
  )
}

/** A grid of small, live proofs of what the set holds. Each cell is the real component. */
export function Showcase(): ReactElement {
  return (
    <div className="bento">
      <section className="cell cell--icons" aria-labelledby="cell-icons">
        <header>
          <h2 id="cell-icons">
            <strong>{iconCatalog.length}</strong> icons, and each one moves.
          </h2>
          <a href={sitePath('/documentation/icons')}>Browse the set</a>
        </header>
        <ul className="cell__icons">
          {sample.map((entry) => {
            const Current = entry.iconComponent

            return (
              <li key={entry.name} data-icon-hover="" data-icon-trigger="" title={entry.name}>
                <Current aria-hidden="true" size={22} />
              </li>
            )
          })}
        </ul>
      </section>

      <section className="cell cell--states" aria-labelledby="cell-states">
        <header>
          <h2 id="cell-states">The screens nobody plans for.</h2>
          <a href={sitePath('/documentation/components/illustrations')}>See the drawings</a>
        </header>
        <ul className="cell__drawings">
          <li>
            <OfflineDrawing aria-hidden="true" />
            <span>Offline</span>
          </li>
          <li>
            <NoDataDrawing aria-hidden="true" />
            <span>No data</span>
          </li>
        </ul>
      </section>

      <section className="cell cell--keyboard" aria-labelledby="cell-keyboard">
        <header>
          <h2 id="cell-keyboard">Drive it from the keyboard.</h2>
          <Paragraph className="cell__lead">
            Type to filter, arrows to move, enter to choose.
          </Paragraph>
        </header>
        <div className="cell__command">
          <Command items={groups}>
            <Command.Input aria-label="Search commands" placeholder="Search commands" />
            <Command.List />
            <Command.Empty>No command found.</Command.Empty>
          </Command>
        </div>
      </section>

      <section className="cell cell--themes" aria-labelledby="cell-themes">
        <header>
          <h2 id="cell-themes">One interface, any theme.</h2>
          <a href={sitePath('/themes')}>Browse the themes</a>
        </header>
        <div className="cell__themes">
          {themed.map((item, index) => (
            <Themed key={item.theme.name} index={index} />
          ))}
        </div>
      </section>
    </div>
  )
}
