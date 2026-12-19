export type TabId = 'colors' | 'effects' | 'layout' | 'typography'

export interface TokenGroup {
  id: string
  title: string
  names: readonly string[]
}

// First match wins, so a name lands in exactly one group.
const rules: readonly [TabId, string, RegExp][] = [
  ['colors', 'Primary', /color-(?:on-)?primary/],
  ['colors', 'Secondary', /color-(?:on-)?secondary/],
  ['colors', 'Surfaces', /color-(?:surface|background)/],
  ['colors', 'Text', /color-text/],
  ['colors', 'Borders and focus', /color-(?:border|focus)/],
  ['colors', 'Status', /color-(?:on-)?(?:danger|success|warning|info)/],
  ['colors', 'Charts', /color-chart/],
  ['colors', 'More colors', /--m4x-color-/],
  ['colors', 'Palette', /--m4x-(?:gray-\d+|black|white)$/],
  ['typography', 'Families', /--m4x-font-family/],
  ['typography', 'Sizes', /--m4x-font-size/],
  ['typography', 'Weights', /--m4x-font-weight/],
  ['typography', 'Line height', /--m4x-line-height/],
  ['layout', 'Corner roles', /--m4x-radius-(?:action|field|surface|overlay)$/],
  ['layout', 'Corners', /--m4x-radius/],
  ['layout', 'Spacing', /--m4x-spacing/],
  ['layout', 'Control sizes', /--m4x-(?:control-size|icon-size|item-height)/],
  ['layout', 'Icon stroke', /--m4x-icon-stroke/],
  ['layout', 'Containers', /--m4x-container-/],
  ['layout', 'Layers', /--m4x-layer-/],
  ['layout', 'Borders and focus', /--m4x-(?:border|focus)/],
  ['effects', 'Shadows', /--m4x-shadow/],
  ['effects', 'Blur', /--m4x-blur/],
  ['effects', 'States', /--m4x-opacity/],
  ['effects', 'Fills', /--m4x-image/],
  ['effects', 'Durations', /--m4x-duration/],
  ['effects', 'Easing', /--m4x-easing/],
  ['layout', 'Other', /./],
]

/** The variables of one tab, by group, narrowed to the names that hold the query. */
export function groupTokens(
  names: readonly string[],
  tab: TabId,
  query = '',
): readonly TokenGroup[] {
  const wanted = query.trim().toLowerCase()
  const owner = (name: string) => rules.findIndex(([, , match]) => match.test(name))

  return rules
    .map(([id, title], index) => ({
      tab: id,
      id: `${id}:${title}`,
      title,
      names: names.filter((name) => owner(name) === index && name.includes(wanted)),
    }))
    .filter((group) => group.tab === tab && group.names.length > 0)
    .map(({ id, title, names: held }) => ({ id, title, names: held }))
}

const tabTitles: readonly [TabId, string][] = [
  ['colors', 'Colors'],
  ['typography', 'Typography'],
  ['layout', 'Layout'],
  ['effects', 'Effects'],
]

/** The matches of every tab, each group saying where it comes from. */
export function searchTokens(names: readonly string[], query: string): readonly TokenGroup[] {
  return tabTitles.flatMap(([tab, tabTitle]) =>
    groupTokens(names, tab, query).map((group) => ({
      ...group,
      title: `${tabTitle}: ${group.title}`,
    })),
  )
}
