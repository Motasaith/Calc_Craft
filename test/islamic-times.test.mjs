// Run with: npx tsx --test test/islamic-times.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { prayerTimes, ramadansInYear } from '../lib/islamic-times'

const karachi = { date: '2026-06-21', latitude: 24.8607, longitude: 67.0011, utcOffset: 5, method: 'karachi', asrShadow: 2 }

// Expected values were checked against api.aladhan.com.
test('prayer times match a published reference', () => {
  assert.deepEqual(prayerTimes(karachi), { fajr: '04:14', sunrise: '05:43', dhuhr: '12:34', asr: '17:16', maghrib: '19:24', isha: '20:53' })
  assert.deepEqual(
    prayerTimes({ date: '2026-12-27', latitude: 21.4225, longitude: 39.8262, utcOffset: 3, method: 'makkah', asrShadow: 1 }),
    { fajr: '05:35', sunrise: '06:57', dhuhr: '12:22', asr: '15:26', maghrib: '17:47', isha: '19:17' }
  )
})

test('high latitudes report no time instead of a wrong one', () => {
  const t = prayerTimes({ ...karachi, latitude: 59.33, longitude: 18.07, utcOffset: 2, method: 'mwl' })
  assert.equal(t.fajr, null)
  assert.match(t.dhuhr, /^\d\d:\d\d$/)
})

test('invalid input gives no times', () => {
  for (const bad of [{ date: '' }, { latitude: NaN }, { longitude: 200 }, { utcOffset: 20 }]) {
    assert.equal(prayerTimes({ ...karachi, ...bad }), null)
  }
})

test('Ramadan dates change with the year', () => {
  const starts = (y) => ramadansInYear(y).map((r) => r.start.toISOString().slice(0, 10))
  assert.deepEqual(starts(2026), ['2026-02-18'])
  assert.deepEqual(starts(2027), ['2027-02-08'])
  assert.equal(starts(2030).length, 2)
  assert.deepEqual(starts(1990), [])
})
