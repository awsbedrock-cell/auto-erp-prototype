import { Link, useLocation } from 'react-router-dom'
import { ENTITIES, ENTITY_ORDER } from '../../data'
import { GOV_MENU, MODULE_ICON, MODULE_ORDER, WORKBENCHES, entityPath, wbPath } from '../../config/navigation'
import { S } from '../../strings'
import { session, useStore } from '../../store/session'
import { approvalRows } from '../../data/approval'
import { Icon } from '../ui'
import { DEMO, ST } from '../../data/codes'

function Item({ to, label, icon, extra, active }: { to: string; label: string; icon?: string; extra?: React.ReactNode; active: boolean }) {
  return (
    <Link to={to} className={`my-0 flex items-center gap-2.5 rounded-[9px] px-2.5 py-[5px] text-[13px] ${icon ? '' : 'pl-[37px] text-[12.5px] text-subtle'} ${active ? 'bg-primary !text-white shadow-glow' : 'hover:bg-muted'}`}>
      {icon && <Icon name={icon} className="h-[17px] w-[17px] opacity-80" />}<span className="flex-1">{label}</span>{extra}
    </Link>
  )
}
function Group({ icon, label, open, children }: { icon: string; label: string; open: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group">
      <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-[9px] px-2.5 py-[5px] text-[13px] hover:bg-muted [&::-webkit-details-marker]:hidden">
        <Icon name={icon} className="h-[17px] w-[17px] opacity-80" /><span className="flex-1">{label}</span><Icon name="chevron" className="h-3.5 w-3.5 text-subtle transition group-open:rotate-90" />
      </summary>
      {children}
    </details>
  )
}
export function Sidebar({ open, onClose, onClient }: { open: boolean; onClose: () => void; onClient: () => void }) {
  useStore()
  const { pathname } = useLocation()
  const pending = approvalRows.filter(a => a.st === ST.Pending).length
  const mod = (m: string) => {
    const wbs = WORKBENCHES.filter(w => w.module === m)
    const ents = ENTITY_ORDER.filter(k => ENTITIES[k].meta.module === m)
    const isOpen = wbs.some(w => pathname === wbPath(w.key)) || ents.some(k => pathname === entityPath(k))
    return (
      <Group key={m} icon={MODULE_ICON[m]} label={S.modules[m]} open={isOpen}>
        {wbs.map(w => <Item key={w.key} to={wbPath(w.key)} label={S.wb[w.key].title} active={pathname === wbPath(w.key)} />)}
        {wbs.length > 0 && <div className="my-1 ml-[37px] mr-2.5 h-px bg-line" />}
        {ents.map(k => <Item key={k} to={entityPath(k)} label={ENTITIES[k].meta.title} active={pathname === entityPath(k)} />)}
      </Group>
    )
  }
  const govOpen = GOV_MENU.some(k => pathname === wbPath(k))
  return (
    <>
      <nav className={`fixed inset-y-0 left-0 z-[80] flex w-[min(290px,86vw)] flex-col gap-2.5 bg-bg p-2.5 transition-transform lg:sticky lg:top-4 lg:z-auto lg:h-[calc(100vh-32px)] lg:w-auto lg:translate-x-0 lg:bg-transparent lg:p-0 ${open ? 'translate-x-0 shadow-pop' : '-translate-x-[105%]'}`}>
        <div className="flex items-center gap-2.5 rounded-card border border-line bg-surface px-3.5 py-2.5 shadow-card">
          <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-gradient-to-br from-primary-soft to-primary font-bold text-white">{session.company[0]}</span>
          <b className="truncate text-[13.5px]">{session.company}</b>
        </div>
        <div className="flex-1 overflow-auto rounded-card border border-line bg-surface p-1.5 shadow-card">
          <Item to="/" label={S.nav.dashboard} icon="home" active={pathname === '/'} />
          {MODULE_ORDER.map(mod)}
          <Item to={wbPath('approvals')} label={S.nav.approvals} icon="apr" active={pathname === wbPath('approvals')} extra={<span className="rounded-pill bg-bad/10 px-2 text-xs text-bad">{pending}</span>} />
          <Group icon="gov" label={S.nav.governance} open={govOpen}>{GOV_MENU.map(k => <Item key={k} to={wbPath(k)} label={S.wb[k].title} active={pathname === wbPath(k)} />)}</Group>
          {mod('ADM')}
        </div>
        <button type="button" onClick={onClient} className="flex items-center gap-2.5 rounded-card border border-line bg-surface px-3 py-2 text-left shadow-card hover:border-primary-soft" title={S.nav.changeClient}>
          <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-peach font-bold">{session.role.split(' ').map(w => w[0]).join('').slice(0, 2)}</span>
          <span className="min-w-0 flex-1"><b className="block text-[13px]">{session.role}</b><span className="text-xs text-subtle">{session.plant === DEMO.AllPlants ? S.nav.allPlants : session.plant}</span></span>
        </button>
      </nav>
      {open && <div className="fixed inset-0 z-[79] bg-scrim/30 lg:hidden" onClick={onClose} />}
    </>
  )
}
