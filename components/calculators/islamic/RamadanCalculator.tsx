'use client'
import React, { useEffect, useMemo, useState } from 'react'
import FormCalculatorShell, { RetroInput, ResultDisplay } from '../shared/FormCalculatorShell'
import { RAMADAN_YEARS, ramadansInYear } from '@/lib/islamic-times'

const DAY = 86400000
const format = (d: Date) => d.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })

export default function RamadanCalculator() {
  const [yearStr, setYearStr] = useState('')
  const [today, setToday] = useState<number | null>(null)

  // Set in the browser: the page is prerendered, so "today" at build time would
  // be wrong for visitors. Starts on the year of the next Ramadan.
  useEffect(() => {
    const now = new Date()
    const utcToday = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
    const thisYear = now.getFullYear()
    const stillToCome = ramadansInYear(thisYear).some((r) => r.end.getTime() >= utcToday)
    setToday(utcToday)
    setYearStr(String(stillToCome ? thisYear : thisYear + 1))
  }, [])

  const ramadans = useMemo(() => ramadansInYear(Number(yearStr)), [yearStr])

  const status = (start: Date, end: Date) => {
    if (today === null) return ''
    if (today > end.getTime()) return 'Already passed'
    if (today >= start.getTime()) return `Day ${(today - start.getTime()) / DAY + 1} of Ramadan`
    return `${(start.getTime() - today) / DAY} days`
  }

  return (
    <FormCalculatorShell title="Ramadan Calculator" subtitle="Find expected Ramadan dates and the days remaining" badge="ISLAMIC">
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[5fr_7fr] lg:gap-8">
        <div className="space-y-4">
          <RetroInput label="Gregorian year" value={yearStr} onChange={setYearStr} min={RAMADAN_YEARS.min} max={RAMADAN_YEARS.max} id="ram-yr" />
        </div>
        <div className="space-y-4">
          {ramadans.map(({ start, end }) => (
            <div key={start.getTime()} className="space-y-3">
              <ResultDisplay label="Time until Ramadan" value={status(start, end)} large />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <ResultDisplay label="Expected first fast" value={format(start)} />
                <ResultDisplay label="Expected last fast" value={format(end)} />
              </div>
            </div>
          ))}
          {ramadans.length > 0 ? (
            <p className="text-sm text-neutral-600">
              Dates follow the Umm al-Qura calendar. Ramadan may begin a day earlier or later where you live, depending on the moon sighting.
            </p>
          ) : (
            <div className="p-6 text-center font-mono text-neutral-600">
              Enter a year from {RAMADAN_YEARS.min} to {RAMADAN_YEARS.max}.
            </div>
          )}
        </div>
      </div>
    </FormCalculatorShell>
  )
}
