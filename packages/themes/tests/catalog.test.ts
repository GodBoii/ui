import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import {
  collect,
  findRoleProblems,
  modeVariables,
  parseBlocks,
  reportMode,
} from '../source/check.ts'
import { catalog } from '../source/options.ts'

const base = collect(
  parseBlocks(
    readFileSync(new URL('../../ui/source/styles/tokens/colors.css', import.meta.url), 'utf8'),
  ),
)

describe('every theme of the catalog', () => {
  it.each(catalog.map(({ theme }) => [theme.name, theme] as const))(
    '%s uses known roles and meets contrast in both modes',
    (_name, theme) => {
      expect(
        findRoleProblems(base, { shared: theme.shared, light: theme.light, dark: theme.dark }),
      ).toEqual([])

      for (const mode of ['light', 'dark'] as const) {
        const report = reportMode(
          modeVariables(mode, base, { shared: theme.shared, light: theme.light, dark: theme.dark }),
        )

        expect(report.checks.filter((check) => !check.passed)).toEqual([])
      }
    },
  )

  it('keeps pictures and blur to the variables made for them', () => {
    for (const { theme } of catalog) {
      for (const token of Object.keys({ ...theme.shared, ...theme.light, ...theme.dark })) {
        expect(token).toMatch(/^--m4x-/)
      }

      expect(Object.values(theme.shared).join(' ')).not.toMatch(/url\s*\(/i)
    }
  })

  it('gives every radius token a unit when it is zero so calc() stays valid', () => {
    for (const { theme } of catalog) {
      for (const [token, value] of Object.entries(theme.shared)) {
        if (token.startsWith('--m4x-radius-')) {
          expect(value, `${theme.name}: ${token}`).not.toBe('0')
        }
      }
    }
  })
})
