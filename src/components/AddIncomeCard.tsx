import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus } from 'react-icons/fi'
import { useStore, type RevenueSource } from '@/store/useStore'
import { dateStr } from '@/lib/calc'

const SOURCES: RevenueSource[] = [
  'Website',
  'Shopify',
  'Automation',
  'ERP',
  'Marketing',
  'Consultation',
  'Other'
]

export default function AddIncomeCard() {
  const addEntry = useStore((s) => s.addEntry)
  const [amount, setAmount] = useState('')
  const [source, setSource] = useState<RevenueSource>('Website')
  const [client, setClient] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSave() {
    const value = Number(amount)
    if (!value || value <= 0) return
    addEntry({
      amount: value,
      source,
      client: client.trim() || 'Unnamed client',
      date: dateStr(new Date())
    })
    setAmount('')
    setClient('')
    setSaved(true)
    setTimeout(() => setSaved(false), 1400)
  }

  return (
    <div className="card p-6">
      <span className="label-eyebrow">Today</span>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-1 mb-4">Add Money</h3>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold text-neutral-400 mb-1 block">Amount</label>
          <input
            type="number"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="input-field"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-neutral-400 mb-1 block">Source</label>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value as RevenueSource)}
            className="input-field appearance-none"
          >
            {SOURCES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-neutral-400 mb-1 block">Client Name</label>
          <input
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="e.g. ABC Pvt Ltd"
            className="input-field"
          />
        </div>

        <button onClick={handleSave} className="btn-coral w-full flex items-center justify-center gap-2 mt-1">
          <FiPlus />
          Save
        </button>
      </div>

      <AnimatePresence>
        {saved && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs font-semibold text-emerald-500 text-center mt-3"
          >
            Saved ✓
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
