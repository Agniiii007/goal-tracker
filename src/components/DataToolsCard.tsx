import { useRef } from 'react'
import { FiDownload, FiUpload, FiRefreshCw, FiFileText } from 'react-icons/fi'
import { useStore } from '@/store/useStore'
import { downloadBackup, exportCSV } from '@/lib/calc'

export default function DataToolsCard() {
  const state = useStore()
  const fileRef = useRef<HTMLInputElement>(null)

  function handleRestoreFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string)
        if (confirm('Restore this backup? Current data will be replaced.')) {
          state.restoreState(parsed)
        }
      } catch {
        alert('That file could not be read as a valid backup.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  function handleReset() {
    if (confirm('Reset all data? This cannot be undone.')) {
      state.resetAll()
    }
  }

  return (
    <div className="card p-6 col-span-full">
      <span className="label-eyebrow">Data</span>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-1 mb-4">Export & backup</h3>

      <div className="flex flex-wrap gap-3">
        <button onClick={() => exportCSV(state.entries)} className="btn-ghost flex items-center gap-2 text-sm">
          <FiFileText size={15} /> Export CSV
        </button>
        <button
          onClick={() =>
            downloadBackup({
              goal: state.goal,
              totalDays: state.totalDays,
              startDate: state.startDate,
              entries: state.entries,
              checklist: state.checklist,
              unlockedAchievements: state.unlockedAchievements
            })
          }
          className="btn-ghost flex items-center gap-2 text-sm"
        >
          <FiDownload size={15} /> Backup
        </button>
        <button onClick={() => fileRef.current?.click()} className="btn-ghost flex items-center gap-2 text-sm">
          <FiUpload size={15} /> Restore
        </button>
        <input ref={fileRef} type="file" accept="application/json" onChange={handleRestoreFile} className="hidden" />
        <button
          onClick={handleReset}
          className="flex items-center gap-2 text-sm font-medium text-coral-500 hover:text-coral-600 rounded-full px-5 py-2.5 transition-colors"
        >
          <FiRefreshCw size={15} /> Reset all
        </button>
      </div>
    </div>
  )
}
