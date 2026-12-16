import { join } from 'node:path'

import { readTypes, typeNames } from './types.ts'

export interface PropDoc {
  name: string
  type: string
  required: boolean
  description: string
  fallback: string | undefined
}

interface Extracted extends PropDoc {
  written?: string
}

interface ComponentApi {
  experimental?: boolean
  props?: Extracted[]
  parts?: { [part: string]: ComponentApi }
}

const library = join(process.cwd(), '..', '..', 'packages', 'ui')

interface LibraryApi {
  [component: string]: ComponentApi | undefined
}

let api: Promise<LibraryApi> | undefined

// The MCP extractor type-checks the entire package. Share one extraction across all parts.
async function readApi(): Promise<LibraryApi> {
  const { extractApi } = await import('../../../../mcp/scripts/extract-api.mjs')
  return extractApi(library).components as LibraryApi
}

function lookup(components: LibraryApi, of: string): ComponentApi | undefined {
  const [component = '', ...parts] = of.split('.')
  let node = components[component]

  for (const part of parts) {
    node = node?.parts?.[part]
  }

  return node
}

async function readPart(of: string): Promise<ComponentApi | undefined> {
  const previous = api
  api ??= readApi()
  const node = lookup(await api, of)

  // A running dev server can discover a new page after extracting the library. Refresh
  // once on a cache miss, sharing that refresh with concurrent lookups on the same page.
  if (import.meta.env.DEV && previous && !node?.props) {
    if (api === previous) api = readApi()

    return lookup(await api, of)
  }

  return node
}

/** Whether the part is marked `@experimental` in the library. */
export async function readExperimental(of: string): Promise<boolean> {
  return (await readPart(of))?.experimental === true
}

/** The props of a component or one of its parts, written as `Avatar.Image`. */
export async function readProps(of: string): Promise<PropDoc[]> {
  const node = await readPart(of)

  if (!node?.props) {
    throw new Error(`The library has no component "${of}" with props.`)
  }

  return node.props.map(({ name, type, written, required, description, fallback }) => ({
    name,
    type: written ?? type,
    required,
    description,
    fallback,
  }))
}

/** The types a page names: in the tables it writes and in the ones generated for its parts. */
export async function pageTypeNames(source: string): Promise<string[]> {
  // The words of a keyboard table, such as Space or Close, are not types.
  const written = source.replace(/\n## Keyboard\n[\s\S]*?(?=\n## |$)/, '')
  const rows = written.split('\n').filter((line) => line.startsWith('|'))
  const parts = [...source.matchAll(/<ApiProps of="([^"]+)" \/>/g)].map(([, of = '']) => of)
  const generated = (await Promise.all(parts.map(readProps))).flat().map((prop) => prop.type)

  const types = await readTypes(typeNames([...rows, ...generated].join('\n')))

  return types.map((type) => type.name)
}
