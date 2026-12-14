import { useState } from 'react'
import { S } from '../../strings'
import { matRows } from '../../data/mat'
import { stockRows } from '../../data/stock'
import { batchRows } from '../../data/batch'
import { fill, lakh, money, num, sum } from '../../lib/format'
import { session, useStore } from '../../store/session'
import { Badge, Button, Card, Grid, HBars, Input, Modal, Select, Split, StatCard, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, MTYPE } from '../../data/codes'

const TYPES = ['RM', MTYPE.SFG, MTYPE.FG, MTYPE.BOP, MTYPE.CONS, MTYPE.PKG, MTYPE.SPR]
export function Stock() {
  useStore()
  const T = S.stock; const [ty, setTy] = useState(''); const [q, setQ] = useState(''); const [mat, setMat] = useState<string | null>(null)
  const mats = matRows.filter(m => (!ty || m.type === ty) && (session.plant === DEMO.AllPlants || m.plant === session.plant) && (!q || (m.material + m.description).toLowerCase().includes(q.toLowerCase())))
  const rows = mats.map(m => { const s = stockRows.filter(x => x.material === m.material); return { m, u: sum(s, x => x.unrestricted), qi: sum(s, x => x.quality), b: sum(s, x => x.blocked), val: sum(s, x => (x.unrestricted + x.quality + x.blocked) * m.standardPrice), age: Math.max(0, ...s.map(x => x.ageDays)) } })
  const price = (m: string) => matRows.find(x => x.material === m)?.standardPrice ?? 0
  const buckets: [string, number, number][] = [['0-30', 0, 30], ['31-90', 31, 90], ['91-180', 91, 180], ['181-365', 181, 365], ['>365', 366, 99999]]
  const bv = buckets.map(([l, a, b], i) => ({ label: l, value: sum(stockRows.filter(s => s.ageDays >= a && s.ageDays <= b), s => (s.unrestricted + s.quality + s.blocked) * price(s.material)), tone: i > 2 ? 'bad' as const : i > 1 ? 'warn' as const : undefined }))
  const batches = mat ? stockRows.filter(s => s.material === mat).sort((a, b) => b.ageDays - a.ageDays) : []
  return (
    <>
      <WorkbenchHeader wb="stock" />
      <Grid cols={4}>
        <StatCard label={T.value} value={lakh(sum(rows, r => r.val))} hint={T.allPlants} />
        <StatCard label={T.inQi} value={lakh(sum(rows, r => r.qi * r.m.standardPrice))} hint={T.waitingUd} />
        <StatCard label={T.below} value={fill(T.materials, { n: rows.filter(r => r.u < r.m.safetyStock).length })} tone="dn" />
        <StatCard label={T.nonMoving} value={lakh(bv[3].value + bv[4].value)} hint={T.provision} />
      </Grid>
      <div className="mt-3"><Split><Card title={T.byAge}><HBars items={bv} format={lakh} /></Card><Card title={T.byType}><HBars items={TYPES.map(t => ({ label: t, value: sum(rows.filter(r => r.m.type === t), r => r.val) }))} format={lakh} /></Card></Split></div>
      <Card className="mt-3">
        <div className="mb-2 flex flex-wrap gap-2"><Input className="!w-[220px]" placeholder={T.search} value={q} onChange={e => setQ(e.target.value)} /><Select className="!w-auto" value={ty} onChange={e => setTy(e.target.value)} options={[{ value: '', label: T.allTypes }, ...TYPES]} /></div>
        <Table rows={rows} onRow={r => setMat(r.m.material)} rowTone={r => (r.u < r.m.safetyStock ? 'warn' : '')} columns={[
          { key: 'm', label: T.material, render: r => <><b>{r.m.material}</b> <span className="text-xs text-subtle">{r.m.description}</span></> }, { key: 't', label: T.type, render: r => r.m.type }, { key: 'p', label: T.plant, render: r => r.m.plant },
          { key: 'u', label: T.unr, numeric: true, render: r => `${num(r.u)} ${r.m.baseUom}` }, { key: 'q', label: T.qi, numeric: true, render: r => num(r.qi) }, { key: 'b', label: T.blk, numeric: true, render: r => num(r.b) },
          { key: 's', label: T.safety, numeric: true, render: r => num(r.m.safetyStock) }, { key: 'v', label: T.val, numeric: true, render: r => money(r.val) }, { key: 'a', label: T.oldest, numeric: true, render: r => r.age },
          { key: 'f', label: T.flag, render: r => (r.age > 365 ? <Badge value={T.fNon} tone="bad" /> : r.age > 180 ? <Badge value={T.fSlow} tone="warn" /> : r.u < r.m.safetyStock ? <Badge value={T.fBelow} tone="warn" /> : null) }]} />
      </Card>
      <Modal open={!!mat} wide onClose={() => setMat(null)} title={fill(T.batches, { m: mat ?? '' })} actions={<Button onClick={() => setMat(null)}>{T.close}</Button>}>
        <Table rows={batches} columns={[
          { key: 'i', label: '#', render: (_x, i) => (i === 0 ? <Badge value={T.next} tone="ok" /> : i + 1) }, { key: 'b', label: T.batch, render: x => x.batch }, { key: 'h', label: T.heat, render: x => batchRows.find(b => b.batch === x.batch)?.heatNo ?? '—' },
          { key: 's', label: T.sloc, render: x => x.storageLoc }, { key: 'u', label: T.unr, numeric: true, render: x => num(x.unrestricted) }, { key: 'q', label: T.qi, numeric: true, render: x => num(x.quality) }, { key: 'a', label: T.age, numeric: true, render: x => fill(T.days, { n: x.ageDays }) }]} />
      </Modal>
    </>
  )
}
