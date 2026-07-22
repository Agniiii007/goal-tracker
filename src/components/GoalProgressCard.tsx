import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { fmtINR, totalAmount } from '@/lib/calc'
import AnimatedNumber from './AnimatedNumber'

export default function GoalProgressCard() {
  const { goal, entries } = useStore()
  const current = totalAmount(entries)
  const remaining = Math.max(0, goal - current)
  const pct = Math.min(100, (current / goal) * 100)

  return (
    <div className="card p-6 col-span-full">
      <div className="flex items-center justify-between mb-4">
        <span className="label-eyebrow">Goal</span>
        <span className="text-sm font-bold text-coral-500">{fmtINR(goal, true)}</span>
      </div>

      <div className="h-4 w-full rounded-full bg-neutral-100 dark:bg-white/5 overflow-hidden mb-5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-coral-400 to-coral-600"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="label-eyebrow mb-1">Current</p>
          <p className="text-2xl font-extrabold text-neutral-900 dark:text-white">
            <AnimatedNumber value={current} format={(n) => fmtINR(n)} />
          </p>
        </div>
        <div className="text-right">
          <p className="label-eyebrow mb-1">Remaining</p>
          <p className="text-2xl font-extrabold text-neutral-400 dark:text-neutral-500">
            <AnimatedNumber value={remaining} format={(n) => fmtINR(n)} />
          </p>
        </div>
      </div>
    </div>
  )
}
