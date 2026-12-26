'use client'
import React, { useEffect, useState } from 'react'
import FormCalculatorShell, { RetroInput, RetroSelect, ResultDisplay } from '../shared/FormCalculatorShell'
import { PRAYER_METHODS, prayerTimes, type PrayerMethod, type PrayerName } from '@/lib/islamic-times'

const LABELS: [PrayerName, string][] = [
  ['fajr', 'Fajr'],
  ['sunrise', 'Sunrise'],
  ['dhuhr', 'Dhuhr'],
  ['asr', 'Asr'],
  ['maghrib', 'Maghrib'],
  ['isha', 'Isha'],
]

const parse = (s: string) => (s.trim() === '' ? NaN : Number(s))

export default function PrayerTimesCalculator() {
  const [latStr, setLatStr] = useState('21.4225') // Makkah
  const [lngStr, setLngStr] = useState('39.8262')
  const [offsetStr, setOffsetStr] = useState('3')
  const [date, setDate] = useState('')
  const [method, setMethod] = useState<PrayerMethod>('mwl')
  const [asrShadow, setAsrShadow] = useState('1')

  // Set in the browser: the page is prerendered, so a date chosen during the
  // build would be out of date for visitors.
  useEffect(() => {
    const now = new Date()
    setDate(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`)
  }, [])

  const times = prayerTimes({
    date,
    latitude: parse(latStr),
    longitude: parse(lngStr),
    utcOffset: parse(offsetStr),
    method,
    asrShadow: asrShadow === '2' ? 2 : 1,
  })

  return (
    <FormCalculatorShell title="Prayer Times Calculator" subtitle="Calculate daily prayer times for any location and date" badge="ISLAMIC">
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[5fr_7fr] lg:gap-8">
        <div>
          <RetroInput label="Date" type="date" value={date} onChange={setDate} id="pt-date" />
          <RetroInput label="Latitude (south is negative)" value={latStr} onChange={setLatStr} id="pt-lat" />
          <RetroInput label="Longitude (west is negative)" value={lngStr} onChange={setLngStr} id="pt-lng" />
          <RetroInput label="Hours from UTC on that date" value={offsetStr} onChange={setOffsetStr} step={0.25} id="pt-utc" />
          <RetroSelect
            label="Calculation method"
            value={method}
            onChange={(v) => setMethod(v as PrayerMethod)}
            options={Object.entries(PRAYER_METHODS).map(([value, m]) => ({ value, label: m.label }))}
            id="pt-method"
          />
          <RetroSelect
            label="Asr"
            value={asrShadow}
            onChange={setAsrShadow}
            options={[
              { value: '1', label: "Shafi'i, Maliki, Hanbali" },
              { value: '2', label: 'Hanafi' },
            ]}
            id="pt-asr"
          />
        </div>
        <div className="space-y-4">
          {times ? (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {LABELS.map(([key, label]) => (
                  <ResultDisplay key={key} label={label} value={times[key] ?? 'None'} large />
                ))}
              </div>
              {Object.values(times).includes(null) && (
                <p className="text-sm text-neutral-700">
                  &quot;None&quot; means the sun does not reach the required angle at this latitude on this date. Follow your local mosque for that prayer.
                </p>
              )}
              <p className="text-sm text-neutral-600">
                Times are astronomical estimates in 24-hour format. Include daylight saving in the UTC hours. Mosques may add a few minutes, so confirm with your local mosque, especially for fasting.
              </p>
            </>
          ) : (
            <div className="p-6 text-center font-mono text-neutral-600">Enter a date, valid coordinates and the hours from UTC (-12 to 14).</div>
          )}
        </div>
      </div>
    </FormCalculatorShell>
  )
}
