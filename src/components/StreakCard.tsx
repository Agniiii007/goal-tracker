import { useStore } from '@/store/useStore'
import { computeStreak, dateStr } from '@/lib/calc'

export default function StreakCard() {
  const { entries } = useStore()
  const today = dateStr(new Date())
  const streak = computeStreak(entries, today)

  return (
    <div className="card p-6 flex flex-col justify-between">
      <span className="label-eyebrow">Streak</span>
      <div className="flex items-end gap-2 my-2">
        <p className="text-3xl font-extrabold text-neutral-900 dark:text-white">{streak}</p>
        <span className="text-2xl mb-0.5">🔥</span>
      </div>
      <p className="text-xs font-medium text-neutral-400">
        {streak > 0 ? 'Income entered every day' : 'Log today to start a streak'}
      </p>
    </div>
  )
}
