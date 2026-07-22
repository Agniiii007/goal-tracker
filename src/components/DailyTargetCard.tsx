import { useStore } from '@/store/useStore'
import { amountOnDate, dateStr, fmtINR, projection } from '@/lib/calc'

export default function DailyTargetCard() {
  const { goal, entries, startDate, totalDays } = useStore()
  const today = dateStr(new Date())
  const { daysLeft } = projection(entries, startDate, totalDays, today)
  const remaining = Math.max(0, goal - entries.reduce((s, e) => s + e.amount, 0))
  const target = daysLeft > 0 ? remaining / daysLeft : remaining
  const todayAmount = amountOnDate(entries, today)
  const progress = target > 0 ? Math.min(100, (todayAmount / target) * 100) : 100

  return (
    <div className="card p-6">
      <span className="label-eyebrow">Daily Target</span>
      <p className="text-2xl font-extrabold text-neutral-900 dark:text-white mt-2 mb-4">
        {fmtINR(target, true)}
        <span className="text-sm font-semibold text-neutral-400">/day</span>
      </p>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2.5 rounded-full bg-neutral-100 dark:bg-white/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-coral-500 transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-bold text-coral-500">{Math.round(progress)}%</span>
      </div>
      <p className="text-xs text-neutral-400 font-medium mt-2">Today's progress</p>
    </div>
  )
}
