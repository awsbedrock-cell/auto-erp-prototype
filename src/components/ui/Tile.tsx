import { Link } from 'react-router-dom'
import { Icon } from './Icon'

export function Tile({ to, icon, label }: { to: string; icon: string; label: string }) {
  return (
    <Link to={to} className="flex flex-col items-center justify-between gap-3 rounded-card border border-line bg-surface px-2 pb-2 pt-4 text-ink transition hover:-translate-y-0.5 hover:border-primary-soft hover:shadow-pop sm:min-h-[170px] sm:gap-[18px] sm:pt-[26px]">
      <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-muted shadow-[0_0_0_7px_rgb(var(--tile-ring))] sm:h-24 sm:w-24">
        <span className="grid h-[42px] w-[42px] place-items-center rounded-xl bg-gradient-to-br from-primary-soft to-primary-strong text-white shadow-glow sm:h-[54px] sm:w-[54px] sm:rounded-2xl"><Icon name={icon} className="h-[22px] w-[22px] sm:h-7 sm:w-7" /></span>
      </span>
      <span className="w-full rounded-ctl bg-peach px-1 py-1.5 text-center text-xs font-medium sm:py-2 sm:text-[13px]">{label}</span>
    </Link>
  )
}
