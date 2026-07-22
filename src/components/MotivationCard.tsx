import { FiZap } from 'react-icons/fi'
import { dateStr, quoteOfTheDay } from '@/lib/calc'

export default function MotivationCard() {
  const today = dateStr(new Date())
  const quote = quoteOfTheDay(today)

  return (
    <div className="card p-6 flex flex-col justify-between">
      <div className="w-9 h-9 rounded-xl bg-coral-100 dark:bg-coral-500/15 text-coral-500 flex items-center justify-center mb-3">
        <FiZap size={16} />
      </div>
      <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-200 leading-relaxed">{quote}</p>
    </div>
  )
}
