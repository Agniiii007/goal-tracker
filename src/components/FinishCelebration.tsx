import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { fmtINR, totalAmount } from '@/lib/calc'

function fireConfettiBurst() {
  const duration = 3000
  const end = Date.now() + duration
  const colors = ['#FF6B4A', '#FFD9CB', '#2ECC71', '#F5B700']
  ;(function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 }, colors })
    confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 }, colors })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
  confetti({ particleCount: 150, spread: 100, origin: { y: 0.4 }, colors })
}

export default function FinishCelebration() {
  const { goal, entries, celebrated, setCelebrated } = useStore()
  const current = totalAmount(entries)
  const reached = current >= goal

  useEffect(() => {
    if (reached && !celebrated) {
      fireConfettiBurst()
    }
  }, [reached, celebrated])

  if (!reached || celebrated) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
      >
        <motion.div
          initial={{ scale: 0.85, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="bg-white dark:bg-card-dark rounded-bubble-lg shadow-premium p-8 max-w-sm w-full text-center"
        >
          <p className="text-5xl mb-3">🏆</p>
          <h2 className="text-2xl font-extrabold text-neutral-900 dark:text-white mb-2">Goal reached!</h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 font-medium mb-6">
            You hit {fmtINR(goal, true)} — total logged: {fmtINR(current)}
          </p>
          <button onClick={() => setCelebrated(true)} className="btn-coral w-full">
            Keep going
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
