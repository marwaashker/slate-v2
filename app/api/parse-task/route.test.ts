import { beforeEach, describe, expect, it, vi } from 'vitest'

const generateContent = vi.hoisted(() => {
  process.env.GEMINI_API_KEY = 'test-key'
  return vi.fn()
})

vi.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: class {
    getGenerativeModel() {
      return { generateContent }
    }
  },
}))

import { POST } from './route'

function request(body: unknown) {
  return new Request('http://localhost/api/parse-task', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

function geminiReplies(text: string) {
  generateContent.mockResolvedValue({ response: { text: () => text } })
}

describe('POST /api/parse-task', () => {
  beforeEach(() => {
    generateContent.mockReset()
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  it('returns the parsed task when Gemini replies with valid JSON', async () => {
    geminiReplies('{"label":"Buy milk","priority":"high","day":"today"}')

    const res = await POST(request({ input: 'buy milk asap' }))

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ label: 'Buy milk', priority: 'high', day: 'today' })
  })

  it('removes markdown fences that Gemini sometimes adds', async () => {
    geminiReplies('```json\n{"label":"Call Sara","priority":"low","day":"friday"}\n```')

    const res = await POST(request({ input: 'call Sara friday' }))

    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ label: 'Call Sara' })
  })

  it('returns 500 with an error message when Gemini replies with rubbish', async () => {
    geminiReplies('Sorry, I cannot help with that')

    const res = await POST(request({ input: 'blah' }))

    expect(res.status).toBe(500)
    expect(await res.json()).toHaveProperty('error')
  })
})