import React from 'react'
import { strings as s } from '../../strings'
import { plants } from '../../data/plant'
export function Header({ roles, selectedRole }) {
  return <header id="bar" className="flex items-center gap-2 bg-surface text-ink">
    <button className="btn" id="menu" aria-label={s.menu}>☰</button>
    <div className="pg"><b id="pgt">{s.dashboard}</b><span id="pgs" /></div>
    <span className="flex-1" />
    <button className="ib" id="srch" title={s.search} aria-label={s.search}><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
    <select id="plant" className="pillsel" aria-label={s.plant}>{plants.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
    <select id="role" className="pillsel" aria-label={s.role} defaultValue={selectedRole}>{roles.map(r => <option key={r}>{r}</option>)}</select>
    <button id="hlp" className="ib" aria-label={s.help} title={s.help}>?</button>
  </header>
}

