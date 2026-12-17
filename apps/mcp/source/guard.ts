/** What the platform's rate limiter binding offers. */
export interface RateLimiter {
  limit: (options: { key: string }) => Promise<{ success: boolean }>
}

/** The largest request the tools need: a stylesheet to check, and room around it. */
const maximumBytes = 64 * 1024

/** The answer to a request that has to be turned away, or nothing when it may go on. */
export async function refusal(
  request: Request,
  limiter: RateLimiter | undefined,
): Promise<Response | undefined> {
  if (Number(request.headers.get('content-length') ?? 0) > maximumBytes) {
    return new Response('The request is too large.', { status: 413 })
  }

  // Inspect a copy so the MCP handler can still read the original request.
  const body = request.clone().body

  if (body) {
    let bytes = 0
    const limited = body.pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          bytes += chunk.byteLength

          if (bytes > maximumBytes) {
            throw new RangeError('The request is too large.')
          }

          controller.enqueue(chunk)
        },
      }),
    )

    try {
      await new Response(limited).arrayBuffer()
    } catch (error) {
      if (error instanceof RangeError) {
        return new Response('The request is too large.', { status: 413 })
      }

      throw error
    }
  }

  // The server is public and without accounts, so the address is what there is to count by.
  const key = request.headers.get('cf-connecting-ip') ?? 'unknown'

  if (limiter && !(await limiter.limit({ key })).success) {
    return new Response('Too many requests. Try again in a minute.', {
      status: 429,
      headers: { 'retry-after': '60' },
    })
  }

  return undefined
}
