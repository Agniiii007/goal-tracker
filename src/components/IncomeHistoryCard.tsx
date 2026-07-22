import { FiTrash2 } from 'react-icons/fi'
import { useStore } from '@/store/useStore'
import { fmtINR } from '@/lib/calc'

export default function IncomeHistoryCard() {
  const { entries, removeEntry } = useStore()

  return (
    <div className="card p-6">
      <span className="label-eyebrow">History</span>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-1 mb-4">Recent entries</h3>

      {entries.length === 0 ? (
        <p className="text-sm text-neutral-400 font-medium py-6 text-center">
          Nothing logged yet — add your first entry today.
        </p>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto no-scrollbar pr-1">
          {entries.slice(0, 25).map((e) => (
            <div
              key={e.id}
              className="group flex items-center justify-between bg-neutral-50 dark:bg-white/5 rounded-2xl px-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-neutral-800 dark:text-neutral-100 truncate">
                  {fmtINR(e.amount)}
                </p>
                <p className="text-xs text-neutral-400 font-medium truncate">
                  {e.source} · {e.client}
                </p>
              </div>
              <button
                onClick={() => removeEntry(e.id)}
                aria-label="Delete entry"
                className="opacity-0 group-hover:opacity-100 text-neutral-300 hover:text-coral-500 transition-all p-2 shrink-0"
              >
                <FiTrash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
