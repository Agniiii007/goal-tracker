import { useStore } from '@/store/useStore'
import { biggestClient, fmtINR } from '@/lib/calc'

export default function BiggestClientCard() {
  const { entries } = useStore()
  const best = biggestClient(entries)

  return (
    <div className="card p-6 bg-gradient-to-br from-coral-500 to-coral-600 text-white">
      <span className="label-eyebrow !text-white/70">Best Deal</span>
      <p className="text-2xl font-extrabold mt-2 mb-1">{best ? fmtINR(best.amount) : fmtINR(0)}</p>
      <p className="text-sm font-semibold text-white/85">{best ? best.client : 'No entries yet'}</p>
    </div>
  )
}
