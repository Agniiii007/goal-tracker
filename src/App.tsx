import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { useStore, ACHIEVEMENTS } from '@/store/useStore'
import { totalAmount } from '@/lib/calc'

import Header from '@/components/Header'
import GoalProgressCard from '@/components/GoalProgressCard'
import CountdownCard from '@/components/CountdownCard'
import StreakCard from '@/components/StreakCard'
import DailyTargetCard from '@/components/DailyTargetCard'
import AddIncomeCard from '@/components/AddIncomeCard'
import IncomeHistoryCard from '@/components/IncomeHistoryCard'
import WeeklyAnalyticsCard from '@/components/WeeklyAnalyticsCard'
import RevenuePieCard from '@/components/RevenuePieCard'
import BiggestClientCard from '@/components/BiggestClientCard'
import ProjectionCard from '@/components/ProjectionCard'
import AchievementsCard from '@/components/AchievementsCard'
import MotivationCard from '@/components/MotivationCard'
import ChecklistCard from '@/components/ChecklistCard'
import HeatmapCard from '@/components/HeatmapCard'
import DataToolsCard from '@/components/DataToolsCard'
import FinishCelebration from '@/components/FinishCelebration'

export default function App() {
  const { darkMode, entries, unlockedAchievements, markAchievementUnlocked } = useStore()
  const current = totalAmount(entries)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  // Fire a small confetti pop the moment a new achievement threshold is crossed
  useEffect(() => {
    for (const a of ACHIEVEMENTS) {
      if (current >= a.threshold && !unlockedAchievements.includes(a.id)) {
        markAchievementUnlocked(a.id)
        confetti({
          particleCount: 60,
          spread: 55,
          origin: { y: 0.3 },
          colors: ['#FF6B4A', '#FFD9CB', '#F5B700']
        })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  return (
    <div className="min-h-screen w-full bg-surface-light dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-16">
        <Header />

        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <GoalProgressCard />

          <CountdownCard />
          <StreakCard />
          <DailyTargetCard />
          <BiggestClientCard />

          <AddIncomeCard />
          <IncomeHistoryCard />
          <ChecklistCard />
          <MotivationCard />

          <WeeklyAnalyticsCard />
          <RevenuePieCard />

          <ProjectionCard />
          <AchievementsCard />

          <HeatmapCard />
          <DataToolsCard />
        </main>

        <footer className="text-center text-xs text-neutral-400 font-medium mt-10">
          Built for the 10L Challenge · data stays on this device
        </footer>
      </div>

      <FinishCelebration />
    </div>
  )
}
