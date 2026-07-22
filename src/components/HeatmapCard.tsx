import { useStore } from '@/store/useStore'
import { dateStr, fmtINR, heatmapData } from '@/lib/calc'

function intensityClass(amount: number, max: number) {
  if (amount <= 0) return 'bg-neutral-100 dark:bg-white/5'
  const ratio = amount / (max || 1)
  if (ratio > 0.75) return 'bg-coral-600'
  if (ratio > 0.5) return 'bg-coral-500'
  if (ratio > 0.25) return 'bg-coral-300'
  return 'bg-coral-100 dark:bg-coral-500/20'
}

export default function HeatmapCard() {
  const { entries, startDate, totalDays } = useStore()
  const today = dateStr(new Date())
  const days = heatmapData(entries, startDate, totalDays)
  const max = Math.max(1, ...days.map((d) => d.amount))

  return (
    <div className="card p-6 col-span-full">
      <span className="label-eyebrow">Heatmap</span>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-1 mb-4">100-day activity</h3>

      <div className="grid grid-cols-10 sm:grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5">
        {days.map((d) => (
          <div
            key={d.date}
            title={`${d.date}: ${fmtINR(d.amount)}`}
            className={`aspect-square rounded-[4px] ${intensityClass(d.amount, max)} ${
              d.date === today ? 'ring-2 ring-coral-500 ring-offset-1 ring-offset-white dark:ring-offset-card-dark' : ''
            }`}
          />
        ))}
      </div>
    </div>
  )
}
