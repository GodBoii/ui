/** A selector and the declarations it exposes for customization. */
export interface StyleRule {
  selector: string
  conditions: string[]
  properties: string[]
  tokens: string[]
}

export interface StyleReference {
  file: string
  rules: StyleRule[]
  example: string | undefined
}

export const styleGuidance =
  'Override these selectors in an unlayered stylesheet to take precedence over the library’s m4x layer. Use className where available to scope overrides. Tokens listed here come from the theme.'

export const noStyles =
  'This component has no dedicated CSS selectors. Its appearance may come from its props or the components it renders.'

/** Builds a small override using a root class from the reference. */
export function styleExample(selector: string | undefined): string | undefined {
  if (!selector) return undefined

  return `${selector} {\n  outline: 1px solid currentColor;\n}`
}

/** The same reference, in the site's plain Markdown export. */
export function stylesMarkdown(styles: StyleReference[]): string {
  const references = styles.filter(({ rules }) => rules.length > 0)
  if (!references.length) return noStyles

  const cell = (value: string) => value.replaceAll('|', '\\|')
  return [
    styleGuidance,
    ...references.map(({ file, rules, example }) => {
      const rows = rules.map(
        ({ selector, conditions, properties, tokens }) =>
          `| ${cell(selector + (conditions.length ? ` (${conditions.join(', ')})` : ''))} | ${cell(properties.join(', '))} | ${cell(tokens.join(', ') || '—')} |`,
      )
      return [
        `### ${file}`,
        ['| Selector | Properties | Theme tokens |', '| --- | --- | --- |', ...rows].join('\n'),
        ...(example ? [`Override example\n\n\`\`\`css\n${example}\n\`\`\``] : []),
      ].join('\n\n')
    }),
  ].join('\n\n')
}
