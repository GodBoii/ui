import { expect, it, vi } from 'vitest'

import { readExperimental, readProps } from '../../../source/documentation/build/props.ts'

const extractApi = vi.hoisted(() => vi.fn())
vi.mock('../../../../mcp/scripts/extract-api.mjs', () => ({ extractApi }))

it('refreshes an older API once when a new compound component appears in development', async () => {
  const button = { props: [] }
  const root = {
    props: [{ name: 'onDrop', type: 'Callback', required: true, description: 'Transfer' }],
  }
  extractApi.mockReturnValueOnce({ components: { Button: button } }).mockReturnValue({
    components: {
      Button: button,
      DragDrop: { parts: { Root: root, Handle: { props: [], experimental: true } } },
    },
  })

  await readProps('Button')
  await readProps('Button')
  expect(extractApi).toHaveBeenCalledTimes(1)

  const [props, experimental] = await Promise.all([
    readProps('DragDrop.Root'),
    readExperimental('DragDrop.Handle'),
  ])
  expect(props[0]?.name).toBe('onDrop')
  expect(experimental).toBe(true)
  expect(extractApi).toHaveBeenCalledTimes(2)
  await expect(readProps('DragDrop.Unknown')).rejects.toThrow('DragDrop.Unknown')
})
