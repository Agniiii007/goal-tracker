import type { IncomeEntry } from '@/store/useStore'

export function fmtINR(n: number, compact = false): string {
  if (compact) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 1,
      notation: 'compact'
    }).format(n)
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(n)
}

export function dateStr(d: Date): string {
  return d.toISOString().slice(0, 10)
}

export function daysBetween(a: string, b: string): number {
  const A = new Date(a + 'T00:00:00')
  const B = new Date(b + 'T00:00:00')
  return Math.round((B.getTime() - A.getTime()) / 86400000)
}

export function totalAmount(entries: IncomeEntry[]): number {
  return entries.reduce((s, e) => s + e.amount, 0)
}

export function amountOnDate(entries: IncomeEntry[], date: string): number {
  return entries.filter((e) => e.date === date).reduce((s, e) => s + e.amount, 0)
}

export function computeStreak(entries: IncomeEntry[], today: string): number {
  const daysWithIncome = new Set(entries.map((e) => e.date))
  let streak = 0
  const cursor = new Date(today + 'T00:00:00')
  // if nothing entered today yet, start checking from yesterday so streak doesn't
  // reset to 0 the moment the clock ticks past midnight
  if (!daysWithIncome.has(dateStr(cursor))) {
    cursor.setDate(cursor.getDate() - 1)
  }
  while (daysWithIncome.has(dateStr(cursor))) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function last7Days(today: string): string[] {
  const out: string[] = []
  const cursor = new Date(today + 'T00:00:00')
  for (let i = 6; i >= 0; i--) {
    const d = new Date(cursor)
    d.setDate(cursor.getDate() - i)
    out.push(dateStr(d))
  }
  return out
}

export function weeklyStats(entries: IncomeEntry[], today: string) {
  const days = last7Days(today)
  const byDay = days.map((d) => ({
    date: d,
    label: new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short' }),
    amount: amountOnDate(entries, d)
  }))
  const nonZero = byDay.filter((d) => d.amount > 0)
  const total = byDay.reduce((s, d) => s + d.amount, 0)
  const average = total / 7
  const best = byDay.reduce((a, b) => (b.amount > a.amount ? b : a), byDay[0])
  const worst = nonZero.length
    ? nonZero.reduce((a, b) => (b.amount < a.amount ? b : a), nonZero[0])
    : byDay[0]
  return { byDay, total, average, best, worst }
}

export function revenueBySource(entries: IncomeEntry[]) {
  const map = new Map<string, number>()
  for (const e of entries) {
    map.set(e.source, (map.get(e.source) || 0) + e.amount)
  }
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }))
}

export function biggestClient(entries: IncomeEntry[]): IncomeEntry | null {
  if (!entries.length) return null
  return entries.reduce((a, b) => (b.amount > a.amount ? b : a), entries[0])
}

export function projection(entries: IncomeEntry[], startDate: string, totalDays: number, today: string) {
  const elapsed = Math.max(1, daysBetween(startDate, today) + 1)
  const clampedElapsed = Math.min(elapsed, totalDays)
  const current = totalAmount(entries)
  const avgPerDay = current / clampedElapsed
  const expectedFinal = avgPerDay * totalDays
  const daysLeft = Math.max(0, totalDays - clampedElapsed)
  return { avgPerDay, expectedFinal, elapsed: clampedElapsed, daysLeft }
}

export function heatmapData(entries: IncomeEntry[], startDate: string, totalDays: number) {
  const map = new Map<string, number>()
  for (const e of entries) {
    map.set(e.date, (map.get(e.date) || 0) + e.amount)
  }
  const days: { date: string; amount: number }[] = []
  const cursor = new Date(startDate + 'T00:00:00')
  for (let i = 0; i < totalDays; i++) {
    const d = dateStr(cursor)
    days.push({ date: d, amount: map.get(d) || 0 })
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

export function exportCSV(entries: IncomeEntry[]) {
  const header = ['Date', 'Amount', 'Source', 'Client']
  const rows = entries.map((e) => [e.date, String(e.amount), e.source, e.client.replaceAll(',', ' ')])
  const csv = [header, ...rows].map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `goal-tracker-export-${dateStr(new Date())}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export function downloadBackup(state: unknown) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `goal-tracker-backup-${dateStr(new Date())}.json`
  a.click()
  URL.revokeObjectURL(url)
}

const QUOTES = [
  'Every no gets you closer to the yes. Make one more call today.',
  'Consistency compounds. Today\'s entry is tomorrow\'s streak.',
  'Follow up. The fortune is in the fifth contact, not the first.',
  'Sell the outcome, not the deliverable.',
  'A slow day still counts if you showed up. Log it.',
  'Your best client today started as a cold DM once.',
  'Discipline beats motivation on the days motivation doesn\'t show up.',
  'Ship the proposal. Perfect is the enemy of sent.',
  'Small daily wins beat one big lucky month.',
  'Track it to trust it. Guessing your revenue is how targets slip.',
  'The goal doesn\'t care how you feel today. Log the number anyway.',
  'Reply to that lead before someone else does.',
  'Systems compound. You\'re not chasing money, you\'re building a machine.',
  'Ask for the referral. Happy clients forget to offer.',
  'Momentum is a decision you make every morning.'
]

export function quoteOfTheDay(dateSeed: string): string {
  let hash = 0
  for (let i = 0; i < dateSeed.length; i++) {
    hash = (hash * 31 + dateSeed.charCodeAt(i)) >>> 0
  }
  return QUOTES[hash % QUOTES.length]
}
