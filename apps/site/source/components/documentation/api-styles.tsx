import { Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { noStyles, styleGuidance } from '#/documentation/style-reference.ts'

import {
  DocumentationTable,
  DocumentationTableBody,
  DocumentationTableCell,
  DocumentationTableHead,
  DocumentationTableHeader,
  DocumentationTableRow,
} from './documentation-table.tsx'
import { HighlightedCode } from './highlighted-code.tsx'
import { usePageData } from './page-data.tsx'

import './api-styles.css'

/** Displays the selectors and theme tokens read from the component's CSS. */
export function ApiStyles(): ReactElement {
  const styles = usePageData().styles.filter(({ rules }) => rules.length > 0)

  if (!styles.length) return <Paragraph>{noStyles}</Paragraph>

  return (
    <>
      <Paragraph>{styleGuidance}</Paragraph>
      {styles.map(({ file, rules, example }) => (
        <div key={file}>
          <Paragraph>
            <code>{file}</code>
          </Paragraph>
          <DocumentationTable aria-label={`Styles in ${file}`}>
            <DocumentationTableHeader>
              <DocumentationTableRow>
                <DocumentationTableHead>Selector</DocumentationTableHead>
                <DocumentationTableHead>Properties</DocumentationTableHead>
                <DocumentationTableHead>Theme tokens</DocumentationTableHead>
              </DocumentationTableRow>
            </DocumentationTableHeader>
            <DocumentationTableBody>
              {rules.map(({ selector, conditions, properties, tokens }, index) => (
                <DocumentationTableRow key={`${selector}-${String(index)}`}>
                  <DocumentationTableCell>
                    <code>{selector}</code>
                    {conditions.map((condition) => (
                      <div key={condition}>
                        <code>{condition}</code>
                      </div>
                    ))}
                  </DocumentationTableCell>
                  <DocumentationTableCell>
                    <code>{properties.join(', ')}</code>
                  </DocumentationTableCell>
                  <DocumentationTableCell>
                    <code>{tokens.join(', ') || '—'}</code>
                  </DocumentationTableCell>
                </DocumentationTableRow>
              ))}
            </DocumentationTableBody>
          </DocumentationTable>
          {example && (
            <div className="api-styles__example">
              <HighlightedCode code={example} language="css" title="Override example" />
            </div>
          )}
        </div>
      ))}
    </>
  )
}
