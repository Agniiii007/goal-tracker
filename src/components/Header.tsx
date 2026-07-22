import { motion } from 'framer-motion'
import { FiMoon, FiSun, FiTarget } from 'react-icons/fi'
import { useStore } from '@/store/useStore'
import { daysBetween, dateStr } from '@/lib/calc'

export default function Header() {
  const { darkMode, toggleDarkMode, startDate, totalDays } = useStore()
  const today = dateStr(new Date())
  const elapsed = Math.min(totalDays, Math.max(1, daysBetween(startDate, today) + 1))

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between mb-6"
    >
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-coral-500 shadow-glow flex items-center justify-center text-white">
          <FiTarget size={20} />
        </div>
        <div>
          <h1 className="text-lg font-extrabold text-neutral-900 dark:text-white leading-tight">
            10L Challenge
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
            Day {elapsed} of {totalDays}
          </p>
        </div>
      </div>
      <button
        onClick={toggleDarkMode}
        aria-label="Toggle dark mode"
        className="w-11 h-11 rounded-full glass flex items-center justify-center text-neutral-700 dark:text-neutral-200 active:scale-90 transition-transform"
      >
        {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
      </button>
    </motion.header>
  )
}
