import type { ReactNode } from 'react'

const tones = { up: 'text-ok', dn: 'text-bad', '': 'text-ink' }
export function StatCard({ label, value, hint, tone = '' }: { label: ReactNode; value: ReactNode; hint?: ReactNode; tone?: 'up' | 'dn' | '' }) {
  return (
    <div className="rounded-card border border-line bg-surface p-4 shadow-card">
      <div className="text-[12.5px] font-medium text-subtle">{label}</div>
      <div className={`mt-1 text-[22px] font-bold leading-tight sm:text-[25px] ${tones[tone]}`}>{value}</div>
      {hint && <div className="mt-0.5 text-xs text-subtle">{hint}</div>}
    </div>
  )
}
