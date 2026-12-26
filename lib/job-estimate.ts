/**
 * Pricing maths and client-quote output for the Job Estimate calculator.
 *
 * Markup is a percentage of COST, margin is a percentage of PRICE. The same
 * 20% therefore gives two different prices on an $8,000 job:
 *   markup: 8000 * 1.20 = 9,600
 *   margin: 8000 / 0.80 = 10,000
 */

export type PricingMethod = 'markup' | 'margin'

export interface PriceBreakdown {
  price: number
  profit: number
  /** Profit as a percentage of cost. */
  markupPct: number
  /** Profit as a percentage of price. */
  marginPct: number
}

/**
 * Everything a client is allowed to see. Costs, profit and percentages are
 * deliberately not part of this type, so the export cannot leak them.
 */
export interface ClientQuote {
  businessName: string
  clientName: string
  jobTitle: string
  /** One scope item per line. */
  scope: string
  price: number
  date: string
}

const roundCents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100

/** Returns null when the inputs cannot produce a price (e.g. a 100% margin). */
export function priceJob(cost: number, percent: number, method: PricingMethod): PriceBreakdown | null {
  if (!Number.isFinite(cost) || !Number.isFinite(percent) || cost <= 0 || percent < 0) return null
  if (method === 'margin' && percent >= 100) return null

  const price = roundCents(method === 'markup' ? cost * (1 + percent / 100) : (cost * 100) / (100 - percent))
  const profit = roundCents(price - cost)
  return {
    price,
    profit,
    markupPct: (profit / cost) * 100,
    marginPct: (profit / price) * 100,
  }
}

export function formatUSD(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export function scopeLines(scope: string): string[] {
  return scope.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
}

export function quoteToText(q: ClientQuote): string {
  const header = [
    q.businessName.trim(),
    `QUOTE: ${q.jobTitle.trim() || 'Untitled job'}`,
    q.clientName.trim() && `Prepared for: ${q.clientName.trim()}`,
    `Date: ${q.date}`,
  ].filter(Boolean)
  const scope = scopeLines(q.scope).map((line) => `- ${line}`)
  return [
    ...header,
    ...(scope.length ? ['', 'Scope of work', ...scope] : []),
    '',
    `Total price: ${formatUSD(q.price)}`,
  ].join('\n')
}

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESCAPES[c])

/** Standalone printable document. All user text is escaped. */
export function quoteToHtml(q: ClientQuote): string {
  const title = esc(q.jobTitle.trim() || 'Untitled job')
  const business = esc(q.businessName.trim())
  const client = esc(q.clientName.trim())
  const items = scopeLines(q.scope).map((line) => `<li>${esc(line)}</li>`).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Quote - ${title}</title>
<style>
  body { font-family: -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #1a1a1f; line-height: 1.5; max-width: 720px; margin: 0 auto; padding: 40px; }
  h1 { font-size: 26px; margin: 4px 0 12px; overflow-wrap: anywhere; }
  h2 { font-size: 13px; margin: 32px 0 8px; color: #5a5a62; }
  p { margin: 2px 0; overflow-wrap: anywhere; }
  li { margin-bottom: 6px; overflow-wrap: anywhere; }
  .total { display: flex; justify-content: space-between; border-top: 2px solid #1a1a1f; margin-top: 32px; padding-top: 14px; font-size: 20px; font-weight: 700; break-inside: avoid; }
  @media print { body { padding: 0; } }
</style>
</head>
<body>
${business ? `<p><strong>${business}</strong></p>` : ''}
<h1>Quote: ${title}</h1>
${client ? `<p>Prepared for: ${client}</p>` : ''}
<p>Date: ${esc(q.date)}</p>
${items ? `<h2>Scope of work</h2><ul>${items}</ul>` : ''}
<div class="total"><span>Total price</span><span>${formatUSD(q.price)}</span></div>
</body>
</html>`
}
