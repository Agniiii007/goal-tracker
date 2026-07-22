import { motion } from 'framer-motion'
import { ACHIEVEMENTS, useStore } from '@/store/useStore'
import { fmtINR, totalAmount } from '@/lib/calc'

export default function AchievementsCard() {
  const { entries } = useStore()
  const current = totalAmount(entries)

  return (
    <div className="card p-6 col-span-full">
      <span className="label-eyebrow">Achievements</span>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-1 mb-4">Milestones</h3>

      <div className="flex flex-wrap gap-3">
        {ACHIEVEMENTS.map((a) => {
          const unlocked = current >= a.threshold
          return (
            <motion.div
              key={a.id}
              initial={false}
              animate={unlocked ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 0.4 }}
              className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 border ${
                unlocked
                  ? 'bg-coral-50 dark:bg-coral-500/10 border-coral-200 dark:border-coral-500/30'
                  : 'bg-neutral-50 dark:bg-white/5 border-transparent grayscale opacity-50'
              }`}
            >
              <span className="text-xl">{a.emoji}</span>
              <div>
                <p className="text-xs font-bold text-neutral-800 dark:text-neutral-100">{a.label}</p>
                <p className="text-[11px] text-neutral-400 font-medium">{fmtINR(a.threshold, true)}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
