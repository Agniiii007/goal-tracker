import { FiCheck } from 'react-icons/fi'
import { DEFAULT_CHECKLIST_TASKS, useStore } from '@/store/useStore'
import { dateStr } from '@/lib/calc'

export default function ChecklistCard() {
  const { checklist, toggleTask } = useStore()
  const today = dateStr(new Date())
  const todayChecklist = checklist[today] || {}
  const doneCount = DEFAULT_CHECKLIST_TASKS.filter((t) => todayChecklist[t.id]).length
  const pct = Math.round((doneCount / DEFAULT_CHECKLIST_TASKS.length) * 100)

  return (
    <div className="card p-6 col-span-full lg:col-span-1">
      <div className="flex items-center justify-between mb-4">
        <span className="label-eyebrow">Daily Checklist</span>
        <span className="text-xs font-bold text-coral-500">{pct}%</span>
      </div>

      <div className="space-y-2">
        {DEFAULT_CHECKLIST_TASKS.map((t) => {
          const done = !!todayChecklist[t.id]
          return (
            <button
              key={t.id}
              onClick={() => toggleTask(today, t.id)}
              className="w-full flex items-center gap-3 text-left group"
            >
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                  done
                    ? 'bg-coral-500 border-coral-500 text-white'
                    : 'border-neutral-300 dark:border-white/20 text-transparent group-hover:border-coral-400'
                }`}
              >
                <FiCheck size={13} strokeWidth={3} />
              </span>
              <span
                className={`text-sm font-medium transition-colors ${
                  done
                    ? 'text-neutral-400 line-through'
                    : 'text-neutral-700 dark:text-neutral-200'
                }`}
              >
                {t.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
