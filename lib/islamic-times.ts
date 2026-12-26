/**
 * Prayer times and Ramadan dates.
 *
 * Prayer times use the standard solar-position method published at
 * praytimes.org: find the sun's declination and the equation of time for the
 * date, then solve for when the sun reaches each prayer's angle.
 */

export type PrayerMethod = 'mwl' | 'isna' | 'egypt' | 'makkah' | 'karachi'

/** Fajr and Isha sun angles. Makkah sets Isha 90 minutes after Maghrib. */
export const PRAYER_METHODS: Record<PrayerMethod, { label: string; fajr: number; isha: number | { minutes: number } }> = {
  mwl: { label: 'Muslim World League', fajr: 18, isha: 17 },
  isna: { label: 'ISNA (North America)', fajr: 15, isha: 15 },
  egypt: { label: 'Egyptian General Authority', fajr: 19.5, isha: 17.5 },
  makkah: { label: 'Umm al-Qura, Makkah', fajr: 18.5, isha: { minutes: 90 } },
  karachi: { label: 'University of Karachi', fajr: 18, isha: 18 },
}

export interface PrayerTimesInput {
  /** YYYY-MM-DD */
  date: string
  latitude: number
  longitude: number
  /** Hours ahead of UTC on that date, including daylight saving. */
  utcOffset: number
  method: PrayerMethod
  /** Shadow length for Asr: 1 for most schools, 2 for Hanafi. */
  asrShadow: 1 | 2
}

export type PrayerName = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'

const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI
const wrap = (n: number, max: number) => ((n % max) + max) % max

function sunPosition(jd: number) {
  const d = jd - 2451545
  const g = rad(wrap(357.529 + 0.98560028 * d, 360))
  const q = wrap(280.459 + 0.98564736 * d, 360)
  const l = rad(wrap(q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g), 360))
  const e = rad(23.439 - 0.00000036 * d)
  const ra = wrap(deg(Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l))) / 15, 24)
  let equation = q / 15 - ra
  if (equation > 12) equation -= 24
  if (equation < -12) equation += 24
  return { declination: Math.asin(Math.sin(e) * Math.sin(l)), equation }
}

/**
 * Local clock times as "HH:MM". A time is null when the sun never reaches the
 * required angle that day, which happens at high latitudes.
 * Returns null when the inputs are invalid.
 */
export function prayerTimes(input: PrayerTimesInput): Record<PrayerName, string | null> | null {
  const { latitude, longitude, utcOffset, method, asrShadow } = input
  const midnight = /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? Date.parse(`${input.date}T00:00:00Z`) : NaN
  if (![midnight, latitude, longitude, utcOffset].every(Number.isFinite)) return null
  if (Math.abs(latitude) >= 90 || Math.abs(longitude) > 180 || utcOffset < -12 || utcOffset > 14) return null

  // Julian date at local solar midnight.
  const jd = midnight / 86400000 + 2440587.5 - longitude / 360
  const lat = rad(latitude)
  const noon = (guess: number) => 12 - sunPosition(jd + guess / 24).equation

  /** Hours from noon until the sun is `below` degrees below the horizon. */
  const hoursFromNoon = (below: number, guess: number) => {
    const { declination } = sunPosition(jd + guess / 24)
    const cos = (-Math.sin(rad(below)) - Math.sin(declination) * Math.sin(lat)) / (Math.cos(declination) * Math.cos(lat))
    return Math.abs(cos) > 1 ? NaN : deg(Math.acos(cos)) / 15
  }

  const settings = PRAYER_METHODS[method]
  // 0.833 degrees covers refraction and the sun's radius.
  const maghrib = noon(18) + hoursFromNoon(0.833, 18)
  const asrBelow = -deg(Math.atan(1 / (asrShadow + Math.tan(Math.abs(lat - sunPosition(jd + 13 / 24).declination)))))
  const solar: Record<PrayerName, number> = {
    fajr: noon(5) - hoursFromNoon(settings.fajr, 5),
    sunrise: noon(6) - hoursFromNoon(0.833, 6),
    dhuhr: noon(12),
    asr: noon(13) + hoursFromNoon(asrBelow, 13),
    maghrib,
    isha: typeof settings.isha === 'number' ? noon(18) + hoursFromNoon(settings.isha, 18) : maghrib + settings.isha.minutes / 60,
  }

  const toClock = (solarHours: number) => {
    if (!Number.isFinite(solarHours)) return null
    const minutes = wrap(Math.round((solarHours + utcOffset - longitude / 15) * 60), 1440)
    return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
  }
  return Object.fromEntries(Object.entries(solar).map(([k, v]) => [k, toClock(v)])) as Record<PrayerName, string | null>
}

export const RAMADAN_YEARS = { min: 2024, max: 2075 }

/**
 * First and last fasting days of each Ramadan starting in a Gregorian year, from
 * the Umm al-Qura calendar. Dates are UTC midnights. A few years (2030, for
 * example) contain two.
 */
export function ramadansInYear(year: number): { start: Date; end: Date }[] {
  if (!Number.isInteger(year) || year < RAMADAN_YEARS.min || year > RAMADAN_YEARS.max) return []
  const hijri = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric', day: 'numeric', timeZone: 'UTC' })
  const parts = (time: number) => {
    const p = hijri.formatToParts(time)
    const get = (type: string) => Number(p.find((x) => x.type === type)?.value)
    return { month: get('month'), day: get('day') }
  }
  const DAY = 86400000
  const found: { start: Date; end: Date }[] = []
  for (let t = Date.UTC(year, 0, 1); t < Date.UTC(year + 1, 0, 1); t += DAY) {
    const { month, day } = parts(t)
    if (month !== 9 || day !== 1) continue
    const last = parts(t + 29 * DAY).month === 9 ? 29 : 28
    found.push({ start: new Date(t), end: new Date(t + last * DAY) })
  }
  return found
}
