// Entity store helpers: rows by entity, lookups, stock and movement operations used by workbenches.
import { ENTITIES } from '../data'
import type { Row } from '../data/types'
import { stockRows, type StockItem } from '../data/stock'
import { matRows } from '../data/mat'
import { mvtRows } from '../data/mvt'
import { session, nextNo } from './session'
import { today } from '../lib/format'
import { DEMO, ST } from '../data/codes'

/** Key of an entity in the registry (data/index.ts). */
export type EntityKey = string

export const rowsOf = (key: string): Row[] => ENTITIES[key]?.rows ?? []
export const metaOf = (key: string) => ENTITIES[key].meta
export const idOf = (key: string, r: Row) => String(r[ENTITIES[key].meta.idField] ?? '')
export const findRow = (key: string, id: string) => rowsOf(key).find(r => idOf(key, r) === String(id))
export const plantRows = (key: string): Row[] => {
  const rows = rowsOf(key)
  if (session.plant === DEMO.AllPlants || !ENTITIES[key].meta.fields.some(f => f.name === 'plant')) return rows
  return rows.filter(r => !r.plant || r.plant === session.plant)
}
export const labelOf = (key: string, id: string) => {
  const r = findRow(key, id); if (!r) return id
  const nf = ENTITIES[key].meta.fields.find(f => /name|description|title/i.test(f.name) && f.name !== ENTITIES[key].meta.idField)
  return nf && r[nf.name] ? `${id} · ${r[nf.name]}` : id
}
export const material = (m: string) => matRows.find(x => x.material === m)
export const priceOf = (m: string) => material(m)?.standardPrice ?? 0

export const stockOf = (m: string, prefix?: string) => stockRows.filter(s => s.material === m && (!prefix || s.storageLoc.startsWith(prefix))).reduce((a, s) => a + s.unrestricted, 0)
export const fgStock = (m: string) => stockRows.filter(s => s.material === m && /FG0/.test(s.storageLoc)).reduce((a, s) => a + s.unrestricted, 0)
export function takeStock(m: string, q: number, prefix?: string) {
  let left = q
  for (const s of stockRows.filter(s => s.material === m && (!prefix || s.storageLoc.startsWith(prefix))).sort((a, b) => b.ageDays - a.ageDays)) {
    const t = Math.min(left, s.unrestricted); s.unrestricted -= t; s.value = Math.round(s.unrestricted * priceOf(m)); left -= t; if (!left) break
  }
  return q - left
}
export function addStock(m: string, q: number, storageLoc: string, batch: string, quality = false) {
  const row: StockItem = { material: m, plant: material(m)?.plant ?? DEMO.P100, storageLoc, batch, unrestricted: quality ? 0 : q, quality: quality ? q : 0, blocked: 0, value: Math.round(q * priceOf(m)), lastMovement: today(), ageDays: 0, status: ST.Active, createdBy: session.role, createdOn: today(), changedOn: today() }
  stockRows.unshift(row)
}
export function movement(type: string, m: string, q: number, from: string, to: string, ref: string) {
  mvtRows.unshift({ matDoc: nextNo('49', 900000), movementType: type, material: m, qty: q, batch: '', fromSloc: from, toSloc: to, postingDate: today(), reference: ref, status: ST.Posted, createdBy: session.role, createdOn: today(), changedOn: today() })
}
