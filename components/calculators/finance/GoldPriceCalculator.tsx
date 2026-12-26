'use client'
import React, { useMemo, useState } from 'react'
import FormCalculatorShell, { RetroInput, ResultDisplay } from '../shared/FormCalculatorShell'

export default function GoldPriceCalculator() {
  const [weightStr, setWeightStr] = useState('1') // ounces
  const [purityStr, setPurityStr] = useState('24') // karats
  const [spotStr, setSpotStr] = useState('2400') // example only, entered by the user

  const results = useMemo(() => {
    const defaultObj = { error: null as string | null, value: 0 }
    const w = parseFloat(weightStr)
    const k = parseFloat(purityStr)
    const spot = parseFloat(spotStr)

    if (isNaN(w) || isNaN(k) || isNaN(spot) || spot <= 0 || w <= 0 || k <= 0 || k > 24) {
      return { ...defaultObj, error: 'Please enter valid parameters (max 24 Karats).' }
    }

    const value = w * (k / 24) * spot
    return { error: null, value }
  }, [weightStr, purityStr, spotStr])

  return (
    <FormCalculatorShell title="Gold Valuation Karat Solver" subtitle="Estimate gold market value based on weight and karat purity" badge="FINANCE">
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[5fr_7fr] lg:gap-8">
        <div className="space-y-4">
          <RetroInput label="Gold Weight (Troy Ounces)" value={weightStr} onChange={setWeightStr} id="gp-w" />
          <RetroInput label="Karat Purity (K, 1-24)" value={purityStr} onChange={setPurityStr} id="gp-k" />
          <RetroInput label="Gold price per troy ounce ($)" value={spotStr} onChange={setSpotStr} id="gp-s" />
          <p className="text-sm text-neutral-600">The price shown is an example. Enter today&apos;s price for an accurate value.</p>
        </div>
        <div className="min-h-[440px] space-y-4">
          {!results.error ? (
            <ResultDisplay label="Estimated Market Value" value={results.value.toLocaleString(undefined, {style: 'currency', currency: 'USD'})} large />
          ) : <div className="text-neutral-500 font-mono p-6 text-center">{results.error}</div>}
        </div>
      </div>
    </FormCalculatorShell>
  )
}
