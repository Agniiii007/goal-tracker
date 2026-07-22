import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useStore } from '@/store/useStore'
import { fmtINR, revenueBySource } from '@/lib/calc'

const COLORS = ['#FF6B4A', '#FF9F7F', '#2ECC71', '#3B82F6', '#F5B700', '#8B5CF6', '#94A3B8']

export default function RevenuePieCard() {
  const { entries } = useStore()
  const data = revenueBySource(entries)

  return (
    <div className="card p-6">
      <span className="label-eyebrow">Revenue Sources</span>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-1 mb-2">Breakdown</h3>

      {data.length === 0 ? (
        <p className="text-sm text-neutral-400 font-medium py-10 text-center">No income logged yet.</p>
      ) : (
        <>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" innerRadius={40} outerRadius={65} paddingAngle={3}>
                  {data.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => fmtINR(v)} contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2">
            {data.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">{d.name}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
