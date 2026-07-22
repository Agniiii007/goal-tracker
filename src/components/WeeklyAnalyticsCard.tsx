import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts'
import { useStore } from '@/store/useStore'
import { dateStr, fmtINR, weeklyStats } from '@/lib/calc'

export default function WeeklyAnalyticsCard() {
  const { entries } = useStore()
  const today = dateStr(new Date())
  const { byDay, average, best, worst } = weeklyStats(entries, today)

  return (
    <div className="card p-6 col-span-full lg:col-span-2">
      <div className="flex items-center justify-between mb-1">
        <span className="label-eyebrow">Weekly Analytics</span>
      </div>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-4">Last 7 days</h3>

      <div className="h-40 -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={byDay}>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fontWeight: 600, fill: '#A3A3A3' }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(255,107,74,0.08)' }}
              formatter={(v: number) => fmtINR(v)}
              contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12, fontWeight: 600 }}
            />
            <Bar dataKey="amount" radius={[8, 8, 8, 8]} maxBarSize={28}>
              {byDay.map((d, i) => (
                <Cell key={i} fill={d.date === today ? '#FF6B4A' : '#FFD9CB'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-neutral-100 dark:border-white/5">
        <div>
          <p className="label-eyebrow mb-1">Average</p>
          <p className="text-sm font-bold text-neutral-800 dark:text-neutral-100">{fmtINR(average, true)}</p>
        </div>
        <div>
          <p className="label-eyebrow mb-1">Best Day</p>
          <p className="text-sm font-bold text-emerald-500">{fmtINR(best?.amount || 0, true)}</p>
        </div>
        <div>
          <p className="label-eyebrow mb-1">Worst Day</p>
          <p className="text-sm font-bold text-neutral-400">{fmtINR(worst?.amount || 0, true)}</p>
        </div>
      </div>
    </div>
  )
}
