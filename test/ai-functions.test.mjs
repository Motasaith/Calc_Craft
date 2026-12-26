// Run with: npx tsx --test test/ai-functions.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildSiteContext } from '../functions/_shared/site-context.js'
import { extractMessage } from '../functions/_shared/llm.js'
import { onRequestPost as chat } from '../functions/api/chat.js'
import { onRequestPost as solve } from '../functions/api/solve.js'

const index = JSON.parse(readFileSync(new URL('../public/site-index.json', import.meta.url), 'utf8'))
const env = { LLM_BASE_URL: 'https://ai.test/v1/', LLM_API_KEY: 'k' }

/** Runs a handler with fetch stubbed, returning the response and AI request. */
async function run(handler, body, { status = 200, reply = 'hello', environment = env } = {}) {
  const realFetch = globalThis.fetch
  let sent = null
  globalThis.fetch = async (url, init) => {
    if (String(url).endsWith('/site-index.json')) return Response.json(index)
    sent = { url: String(url), body: JSON.parse(init.body) }
    return Response.json({ choices: [{ message: { content: reply } }] }, { status })
  }
  try {
    const request = new Request('https://site.test/api/x', { method: 'POST', body: JSON.stringify(body) })
    const res = await handler({ request, env: environment })
    return { status: res.status, data: await res.json(), sent }
  } finally {
    globalThis.fetch = realFetch
  }
}

const firstCalculator = (q) => buildSiteContext(index, q).match(/calculators\/([a-z0-9-]+)\)/)?.[1]

test('site context finds the calculator being asked about', () => {
  assert.match(buildSiteContext(index, 'How do I work out my BMI?'), /calculators\/bmi\)/)
  assert.equal(firstCalculator('I want a mortgage calculator'), 'mortgage')
  assert.match(buildSiteContext(index, 'price a roofing job for a client'), /calculators\/job-estimate/)
})

test('site context stays small and falls back to categories', () => {
  assert.ok(buildSiteContext(index, 'area volume length weight finance health time').length < 10_000)
  const none = buildSiteContext(index, 'zzzz')
  assert.match(none, /nothing matched/)
  assert.match(none, /categories\/math/)
  assert.doesNotMatch(none, /undefined/)
})

test('chat sends a compact prompt and uses earlier turns for follow-ups', async () => {
  const { status, data, sent } = await run(chat, {
    message: 'and in metric?',
    history: [{ role: 'user', content: 'mortgage' }, { role: 'assistant', content: 'Sure' }],
  })
  assert.equal(status, 200)
  assert.equal(data.reply, 'hello')
  assert.equal(sent.url, 'https://ai.test/v1/chat/completions')
  assert.equal(sent.body.model, '@cf/openai/gpt-oss-120b')
  assert.match(sent.body.messages[0].content, /calculators\/mortgage/)
  assert.ok(JSON.stringify(sent.body).length < 16_000)
})

test('solver sends images in the OpenAI object form to the vision model', async () => {
  const { sent } = await run(solve, { question: 'solve', image: 'data:image/png;base64,AAAA' }, { reply: '{"answer":"4","steps":"2+2"}' })
  assert.equal(sent.body.model, '@cf/google/gemma-4-26b-a4b-it')
  assert.deepEqual(sent.body.messages.at(-1).content[1], { type: 'image_url', image_url: { url: 'data:image/png;base64,AAAA' } })
  assert.equal('modalities' in sent.body, false)
})

test('errors reach the visitor instead of being replaced by Cloudflare', async () => {
  assert.equal((await run(chat, { message: 'hi' }, { status: 400 })).status, 503)
  const limited = await run(chat, { message: 'hi' }, { status: 429 })
  assert.equal(limited.status, 429)
  assert.match(limited.data.error, /daily limit/)
  const unset = await run(chat, { message: 'hi' }, { environment: { LLM_API_KEY: 'k' } })
  assert.match(unset.data.error, /LLM_BASE_URL/)
})

test('unfinished reasoning is never shown as an answer', () => {
  const msg = (finish_reason) => ({ choices: [{ finish_reason, message: { content: null, reasoning: 'thinking' } }] })
  assert.equal(extractMessage(msg('length')), '')
  assert.equal(extractMessage(msg('stop')), 'thinking')
})
