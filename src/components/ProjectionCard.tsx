import { useStore } from '@/store/useStore'
import { dateStr, fmtINR, projection, totalAmount } from '@/lib/calc'

export default function ProjectionCard() {
  const { entries, startDate, totalDays, goal } = useStore()
  const today = dateStr(new Date())
  const { expectedFinal, daysLeft } = projection(entries, startDate, totalDays, today)
  const onPace = expectedFinal >= goal
  const remaining = Math.max(0, goal - totalAmount(entries))
  const neededPerDay = daysLeft > 0 ? remaining / daysLeft : remaining

  return (
    <div className="card p-6">
      <span className="label-eyebrow">Projection</span>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-1 mb-3">
        If current pace continues
      </h3>

      <p className="text-2xl font-extrabold text-neutral-900 dark:text-white">{fmtINR(expectedFinal, true)}</p>

      {onPace ? (
        <p className="text-xs font-semibold text-emerald-500 mt-2">
          Expected — on pace to hit your goal 🎯
        </p>
      ) : (
        <p className="text-xs font-semibold text-coral-500 mt-2">
          Behind target — need {fmtINR(neededPerDay, true)}/day to catch up
        </p>
      )}
    </div>
  )
}
