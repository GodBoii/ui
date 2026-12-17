import { describe, expect, it, vi } from 'vitest'

import { refusal } from '../source/guard.js'

const request = (headers: { [name: string]: string } = {}) =>
  new Request('http://x/mcp', { method: 'POST', headers })

describe('request guard', () => {
  it('lets a normal request through, counting it by address', async () => {
    const limit = vi.fn(() => Promise.resolve({ success: true }))

    expect(await refusal(request({ 'cf-connecting-ip': '1.2.3.4' }), { limit })).toBeUndefined()
    expect(limit).toHaveBeenCalledWith({ key: '1.2.3.4' })
  })

  it('leaves the body available to the MCP handler', async () => {
    const body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize' })
    const incoming = new Request('http://x/mcp', { method: 'POST', body })

    expect(await refusal(incoming, undefined)).toBeUndefined()
    expect(await incoming.text()).toBe(body)
  })

  it('turns away too many, and too much', async () => {
    const full = { limit: () => Promise.resolve({ success: false }) }

    expect((await refusal(request(), full))?.status).toBe(429)
    expect((await refusal(request({ 'content-length': '100000' }), undefined))?.status).toBe(413)
  })

  it('turns away an oversized body without a content length', async () => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array(65 * 1024))
        controller.close()
      },
    })

    expect(
      (
        await refusal(
          new Request('http://x/mcp', {
            method: 'POST',
            body,
            duplex: 'half',
          } as RequestInit),
          undefined,
        )
      )?.status,
    ).toBe(413)
  })
})
