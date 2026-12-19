import { Badge, ColorSwatch, DescriptionList, Inline } from '@dotm4x/ui'
import type { Mode, Theme } from '@dotm4x/ui-themes/theme'
import type { ReactElement } from 'react'

import { summarize } from './theme-summary.ts'

function Value({ name, detail }: { name: string; detail: string }): ReactElement {
  return (
    <>
      <strong>{name}</strong>
      <span className="theme-glance__detail">{detail}</span>
    </>
  )
}

/** A theme in a few lines: its faces, its colors in a mode, its shape, its depth, and how it feels. */
export function ThemeSummary({ theme, mode }: { theme: Theme; mode: Mode }): ReactElement {
  const summary = summarize(theme, mode)

  return (
    <div className="theme-glance">
      <Inline className="theme-glance__character" gap={2}>
        {summary.character.map((word) => (
          <Badge key={word} variant="secondary">
            {word}
          </Badge>
        ))}
      </Inline>
      <DescriptionList columns={3} divided orientation="vertical">
        <DescriptionList.Item>
          <DescriptionList.Term>Typeface</DescriptionList.Term>
          <DescriptionList.Details>
            <ul className="theme-glance__faces">
              {summary.faces.map((face) => (
                <li key={face.label}>
                  <span className="theme-glance__detail">{face.label}</span>
                  <span style={{ fontFamily: face.stack }}>{face.name}</span>
                </li>
              ))}
            </ul>
          </DescriptionList.Details>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Colors, {mode}</DescriptionList.Term>
          <DescriptionList.Details>
            <ul className="theme-glance__colors">
              {summary.colors.map((color) => (
                <li key={color.label}>
                  <ColorSwatch color={color.value} label={color.label} size="small" />
                  <span>{color.label}</span>
                  <code>{color.value}</code>
                </li>
              ))}
            </ul>
          </DescriptionList.Details>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Corners</DescriptionList.Term>
          <DescriptionList.Details>
            <Value {...summary.corners} />
          </DescriptionList.Details>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Depth</DescriptionList.Term>
          <DescriptionList.Details>
            <Value {...summary.depth} />
          </DescriptionList.Details>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Lines</DescriptionList.Term>
          <DescriptionList.Details>
            <Value {...summary.lines} />
          </DescriptionList.Details>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Density</DescriptionList.Term>
          <DescriptionList.Details>
            <Value {...summary.density} />
          </DescriptionList.Details>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Motion</DescriptionList.Term>
          <DescriptionList.Details>
            <Value {...summary.motion} />
          </DescriptionList.Details>
        </DescriptionList.Item>
        <DescriptionList.Item>
          <DescriptionList.Term>Icons</DescriptionList.Term>
          <DescriptionList.Details>
            <Value {...summary.icons} />
          </DescriptionList.Details>
        </DescriptionList.Item>
        {summary.pictures.length > 0 && (
          <DescriptionList.Item>
            <DescriptionList.Term>Pictures</DescriptionList.Term>
            <DescriptionList.Details>
              {summary.pictures.map((picture) => (
                <span key={picture}>{picture}</span>
              ))}
            </DescriptionList.Details>
          </DescriptionList.Item>
        )}
      </DescriptionList>
    </div>
  )
}
