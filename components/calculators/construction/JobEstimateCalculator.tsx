'use client'
import React, { useState } from 'react'
import FormCalculatorShell, { RetroActionButton, RetroInput, RetroSelect, ResultDisplay } from '../shared/FormCalculatorShell'
import { formatUSD, priceJob, quoteToHtml, quoteToText, type ClientQuote, type PricingMethod } from '@/lib/job-estimate'

const COST_FIELDS = [
  { key: 'materials', label: 'Materials ($)' },
  { key: 'labor', label: 'Labor ($)' },
  { key: 'subs', label: 'Subcontractors ($)' },
  { key: 'overhead', label: 'Overhead and other ($)' },
] as const

type CostKey = (typeof COST_FIELDS)[number]['key']

/** A blank cost line means "none", not an error. */
const parseCost = (s: string) => (s.trim() === '' ? 0 : Number(s))

export default function JobEstimateCalculator() {
  const [costs, setCosts] = useState<Record<CostKey, string>>({ materials: '4500', labor: '2500', subs: '0', overhead: '1000' })
  const [method, setMethod] = useState<PricingMethod>('margin')
  const [percentStr, setPercentStr] = useState('20')
  const [businessName, setBusinessName] = useState('')
  const [clientName, setClientName] = useState('')
  const [jobTitle, setJobTitle] = useState('')
  const [scope, setScope] = useState('')
  const [status, setStatus] = useState('')

  const costValues = COST_FIELDS.map((f) => parseCost(costs[f.key]))
  const costsValid = costValues.every((v) => Number.isFinite(v) && v >= 0)
  const totalCost = costValues.reduce((a, b) => a + b, 0)
  const percent = percentStr.trim() === '' ? NaN : Number(percentStr)

  const asMarkup = costsValid ? priceJob(totalCost, percent, 'markup') : null
  const asMargin = costsValid ? priceJob(totalCost, percent, 'margin') : null
  const chosen = method === 'markup' ? asMarkup : asMargin

  const error = !costsValid
    ? 'Costs must be zero or more.'
    : totalCost <= 0
      ? 'Enter at least one job cost.'
      : !Number.isFinite(percent) || percent < 0
        ? 'Enter a percentage of zero or more.'
        : 'A margin must be below 100%, because profit cannot be the whole price.'

  const buildQuote = (price: number): ClientQuote => ({
    businessName,
    clientName,
    jobTitle,
    scope,
    price,
    date: new Date().toLocaleDateString('en-US', { dateStyle: 'long' }),
  })

  const handlePrint = (price: number) => {
    const win = window.open('', '_blank')
    if (!win) {
      setStatus('Your browser blocked the quote window. Allow pop-ups, or use Copy quote text.')
      return
    }
    setStatus('')
    win.document.write(quoteToHtml(buildQuote(price)))
    win.document.close()
    win.focus()
    // Let the new document lay out before the print dialog freezes it.
    win.setTimeout(() => win.print(), 300)
  }

  const handleCopy = async (price: number) => {
    try {
      await navigator.clipboard.writeText(quoteToText(buildQuote(price)))
      setStatus('Quote copied. It contains only the scope and price.')
    } catch {
      setStatus('Could not copy. Use Print or save PDF instead.')
    }
  }

  return (
    <FormCalculatorShell title="Job Estimate Calculator" subtitle="Price a job by markup or target margin, then export a client quote" badge="CONSTRUCTION">
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[5fr_7fr] lg:gap-8">
        <div>
          {COST_FIELDS.map((f) => (
            <RetroInput
              key={f.key}
              id={`je-${f.key}`}
              label={f.label}
              value={costs[f.key]}
              onChange={(v) => setCosts((prev) => ({ ...prev, [f.key]: v }))}
              min={0}
            />
          ))}
          <RetroSelect
            id="je-method"
            label="Price the job by"
            value={method}
            onChange={(v) => setMethod(v as PricingMethod)}
            options={[
              { value: 'margin', label: 'Target margin (% of price)' },
              { value: 'markup', label: 'Markup (% of cost)' },
            ]}
          />
          <RetroInput id="je-percent" label={method === 'margin' ? 'Target margin' : 'Markup'} value={percentStr} onChange={setPercentStr} min={0} unit="%" />
        </div>

        <div className="space-y-4">
          {chosen ? (
            <>
              <ResultDisplay label="Price to quote" value={formatUSD(chosen.price)} large />
              <div className="grid grid-cols-2 gap-3">
                <ResultDisplay label="Total cost" value={formatUSD(totalCost)} />
                <ResultDisplay label="Profit" value={formatUSD(chosen.profit)} />
                <ResultDisplay label="Markup on cost" value={`${chosen.markupPct.toFixed(2)}%`} />
                <ResultDisplay label="Margin on price" value={`${chosen.marginPct.toFixed(2)}%`} />
              </div>

              <div className="rounded-xl border border-neutral-300 bg-white/60 p-3 font-mono text-xs text-neutral-800 space-y-1.5">
                <p className="font-bold">The same {percent}% used both ways</p>
                {asMarkup && <p>As markup: {formatUSD(totalCost)} × {(1 + percent / 100).toFixed(4)} = {formatUSD(asMarkup.price)}</p>}
                {asMargin
                  ? <p>As margin: {formatUSD(totalCost)} ÷ {(1 - percent / 100).toFixed(4)} = {formatUSD(asMargin.price)}</p>
                  : <p>As margin: not possible at 100% or more</p>}
              </div>

              <fieldset className="border-t-2 border-[#dad6cd] pt-4">
                <legend className="sr-only">Client quote</legend>
                <p className="mb-1 text-sm font-bold text-neutral-700 font-mono">Client quote</p>
                <p className="mb-3 text-xs text-neutral-600 font-mono">Shows the scope and final price only. Your costs and profit stay here.</p>
                <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
                  <RetroInput id="je-business" type="text" label="Your business" value={businessName} onChange={setBusinessName} />
                  <RetroInput id="je-client" type="text" label="Client name" value={clientName} onChange={setClientName} />
                </div>
                <RetroInput id="je-title" type="text" label="Job title" value={jobTitle} onChange={setJobTitle} placeholder="Roof replacement" />
                <label htmlFor="je-scope" className="mb-1.5 block text-[11px] font-bold text-neutral-600 font-mono uppercase tracking-wider">
                  Scope of work (one item per line)
                </label>
                <textarea
                  id="je-scope"
                  rows={4}
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder={'Remove existing shingles\nInstall underlayment and new shingles'}
                  className="mb-3 w-full rounded-lg border-2 border-neutral-300 bg-[#fcfbfa] p-3 text-sm font-mono text-neutral-800 shadow-inner placeholder:text-neutral-400 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                />
                <div className="flex flex-wrap gap-2">
                  <RetroActionButton onClick={() => handlePrint(chosen.price)}>Print or save PDF</RetroActionButton>
                  <RetroActionButton variant="secondary" onClick={() => handleCopy(chosen.price)}>Copy quote text</RetroActionButton>
                </div>
                <p role="status" className="mt-2 min-h-4 text-xs text-neutral-700 font-mono">{status}</p>
              </fieldset>
            </>
          ) : (
            <div role="alert" className="p-6 text-center font-mono text-neutral-600">{error}</div>
          )}
        </div>
      </div>
    </FormCalculatorShell>
  )
}
