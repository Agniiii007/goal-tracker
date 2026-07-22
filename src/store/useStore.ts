import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type RevenueSource =
  | 'Website'
  | 'Shopify'
  | 'Automation'
  | 'ERP'
  | 'Marketing'
  | 'Consultation'
  | 'Other'

export interface IncomeEntry {
  id: string
  amount: number
  source: RevenueSource
  client: string
  date: string // YYYY-MM-DD
  createdAt: number
}

export interface ChecklistState {
  [date: string]: {
    [taskId: string]: boolean
  }
}

export interface Achievement {
  id: string
  label: string
  emoji: string
  threshold: number
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first10k', label: 'First 10k', emoji: '🥇', threshold: 10000 },
  { id: 'first1L', label: '1 Lakh', emoji: '🚀', threshold: 100000 },
  { id: 'first5L', label: '5 Lakhs', emoji: '💰', threshold: 500000 },
  { id: 'halfway', label: 'Halfway There', emoji: '👑', threshold: 500000 },
  { id: 'first10L', label: '10 Lakhs', emoji: '🏆', threshold: 1000000 }
]

export const DEFAULT_CHECKLIST_TASKS = [
  { id: 'cold-calls', label: 'Cold Calls' },
  { id: 'linkedin', label: 'LinkedIn Post' },
  { id: 'instagram', label: 'Instagram Content' },
  { id: 'proposal', label: 'Proposal Sent' },
  { id: 'followups', label: 'Follow-ups' },
  { id: 'workout', label: 'Workout' },
  { id: 'read', label: 'Read 30 mins' }
]

interface AppState {
  goal: number
  totalDays: number
  startDate: string // YYYY-MM-DD
  entries: IncomeEntry[]
  checklist: ChecklistState
  darkMode: boolean
  unlockedAchievements: string[]
  celebrated: boolean

  addEntry: (entry: Omit<IncomeEntry, 'id' | 'createdAt'>) => void
  removeEntry: (id: string) => void
  toggleTask: (date: string, taskId: string) => void
  toggleDarkMode: () => void
  setGoal: (goal: number) => void
  markAchievementUnlocked: (id: string) => void
  setCelebrated: (v: boolean) => void
  restoreState: (state: Partial<AppState>) => void
  resetAll: () => void
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      goal: 1000000,
      totalDays: 100,
      startDate: todayStr(),
      entries: [],
      checklist: {},
      darkMode: false,
      unlockedAchievements: [],
      celebrated: false,

      addEntry: (entry) =>
        set((state) => ({
          entries: [
            {
              ...entry,
              id: crypto.randomUUID(),
              createdAt: Date.now()
            },
            ...state.entries
          ]
        })),

      removeEntry: (id) =>
        set((state) => ({ entries: state.entries.filter((e) => e.id !== id) })),

      toggleTask: (date, taskId) =>
        set((state) => {
          const day = state.checklist[date] || {}
          return {
            checklist: {
              ...state.checklist,
              [date]: { ...day, [taskId]: !day[taskId] }
            }
          }
        }),

      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      setGoal: (goal) => set({ goal }),

      markAchievementUnlocked: (id) =>
        set((state) =>
          state.unlockedAchievements.includes(id)
            ? state
            : { unlockedAchievements: [...state.unlockedAchievements, id] }
        ),

      setCelebrated: (v) => set({ celebrated: v }),

      restoreState: (partial) => set({ ...get(), ...partial }),

      resetAll: () =>
        set({
          goal: 1000000,
          totalDays: 100,
          startDate: todayStr(),
          entries: [],
          checklist: {},
          unlockedAchievements: [],
          celebrated: false
        })
    }),
    {
      name: 'goal-tracker-storage-v1'
    }
  )
)
