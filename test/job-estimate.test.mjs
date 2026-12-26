// Run with: npx tsx --test test/job-estimate.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { priceJob, quoteToHtml, quoteToText } from '../lib/job-estimate'

const quote = {
  businessName: 'Smith & Sons',
  clientName: 'J. Doe',
  jobTitle: 'Roof <replacement>',
  scope: 'Remove old shingles\n\n  Install new shingles  \n<script>alert(1)</script>',
  price: 10000,
  date: 'December 27, 2026',
}

test('20% markup on $8,000 gives $9,600, which is a 16.67% margin', () => {
  const r = priceJob(8000, 20, 'markup')
  assert.equal(r.price, 9600)
  assert.equal(r.profit, 1600)
  assert.equal(r.marginPct.toFixed(2), '16.67')
})

test('20% margin on $8,000 gives $10,000, which is a 25% markup', () => {
  const r = priceJob(8000, 20, 'margin')
  assert.equal(r.price, 10000)
  assert.equal(r.profit, 2000)
  assert.equal(r.markupPct, 25)
})

test('0% is break-even either way', () => {
  assert.equal(priceJob(500, 0, 'markup').price, 500)
  assert.equal(priceJob(500, 0, 'margin').price, 500)
})

test('markup may exceed 100%, margin may not reach it', () => {
  assert.equal(priceJob(100, 150, 'markup').price, 250)
  assert.equal(priceJob(100, 100, 'margin'), null)
})

test('invalid inputs give no price', () => {
  for (const [cost, pct] of [[0, 20], [-1, 20], [100, -5], [NaN, 20], [100, NaN]]) {
    assert.equal(priceJob(cost, pct, 'markup'), null)
  }
})

test('prices are rounded to cents', () => {
  assert.equal(priceJob(1000, 30, 'margin').price, 1428.57)
})

test('text quote holds the scope and price', () => {
  const text = quoteToText(quote)
  assert.match(text, /- Remove old shingles\n- Install new shingles\n/)
  assert.match(text, /Total price: \$10,000\.00/)
})

test('client output never mentions cost, profit, markup or margin', () => {
  const visible = quoteToHtml(quote).replace(/<style>[\s\S]*<\/style>/, '')
  for (const out of [quoteToText(quote), visible]) {
    assert.doesNotMatch(out, /cost|profit|markup|margin/i)
  }
})

test('html quote escapes user text', () => {
  const html = quoteToHtml(quote)
  assert.doesNotMatch(html, /<script>/)
  assert.match(html, /Smith &amp; Sons/)
  assert.match(html, /Roof &lt;replacement&gt;/)
})
