import { expect, it, vi } from 'vitest'

import { scanDocumentationContent } from '../../source/documentation/build/manifest.ts'
import { findPage, loadDocumentation } from '../../source/documentation/pages.ts'

vi.mock('../../source/documentation/build/manifest.ts', () => ({
  scanDocumentationContent: vi.fn(),
}))
vi.mock('../../source/documentation/build/guidelines.ts', () => ({
  scanGuidelines: () => Promise.resolve([]),
}))

it('picks up new component groups after the first request in development', async () => {
  const group = {
    file: 'components/editor/index.mdx',
    path: '/documentation/components/editor',
    frontmatter: { title: 'Editor' },
  }
  vi.mocked(scanDocumentationContent).mockResolvedValueOnce([]).mockResolvedValueOnce([group])
  expect((await loadDocumentation()).pages).toHaveLength(0)
  const next = await loadDocumentation()
  expect(findPage(next.pages, group.path)).toEqual(group)
  expect(next.navigationTree).toHaveLength(1)
})
