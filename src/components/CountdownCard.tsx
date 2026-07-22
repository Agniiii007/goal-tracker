import { useStore } from '@/store/useStore'
import { daysBetween, dateStr } from '@/lib/calc'

export default function CountdownCard() {
  const { startDate, totalDays } = useStore()
  const today = dateStr(new Date())
  const elapsedRaw = daysBetween(startDate, today) + 1
  const elapsed = Math.min(totalDays, Math.max(1, elapsedRaw))
  const left = Math.max(0, totalDays - elapsed)

  return (
    <div className="card p-6 bg-neutral-900 dark:bg-black text-white flex flex-col justify-between">
      <span className="label-eyebrow !text-white/50">Countdown</span>
      <div className="my-2">
        <p className="text-3xl font-extrabold">
          Day {elapsed} <span className="text-white/40">/ {totalDays}</span>
        </p>
      </div>
      <p className="text-sm font-medium text-coral-300">{left} days left</p>
    </div>
  )
}
