import { useState } from 'react'
import { S } from '../../strings'
import { batchRows } from '../../data/batch'
import { prdRows } from '../../data/prd'
import { dlvRows } from '../../data/dlv'
import { invRows } from '../../data/inv'
import { custRows } from '../../data/cust'
import { rawMaterialOf } from '../../data/demo'
import { fill, num } from '../../lib/format'
import { material } from '../../store/db'
import { Badge, Button, Card, Input, Split, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, MTYPE, ST } from '../../data/codes'

export function Trace() {
  const T = S.trace
  const rm = batchRows.filter(b => material(b.material)?.type === MTYPE.RM && b.heatNo !== '—')
  const [q, setQ] = useState(rm.find(b => b.material === DEMO.RMCR12)?.heatNo ?? rm[0]?.heatNo ?? ''); const [input, setInput] = useState(q)
  const b = batchRows.find(x => x.heatNo === q || x.batch === q)
  const fgs = b ? Object.entries(rawMaterialOf).filter(([, r]) => r === b.material).map(([f]) => f) : []
  return (
    <>
      <WorkbenchHeader wb="trace" />
      <Split>
        <Card>
          <div className="flex gap-2"><Input className="!w-[220px]" value={input} onChange={e => setInput(e.target.value)} /><Button variant="primary" onClick={() => setQ(input.trim())}>{T.go}</Button></div>
          <div className="mt-3 text-[13px]">{!b ? <p className="text-subtle">{T.notFound}</p> : <>
            <b>{fill(T.heat, { h: b.heatNo })}</b> · {fill(T.coil, { c: b.coilNo })} · {b.mill} · {T.mtc} <Badge value={b.millTc} />
            <ul className="ml-2 mt-1 border-l border-dashed border-line pl-4"><li className="py-1">{fill(T.rmBatch, { b: b.batch })} {b.material} {material(b.material)?.description}
              <ul className="ml-2 border-l border-dashed border-line pl-4">{fgs.map(f => (
                <li key={f} className="py-1">{fill(T.production, { m: f })} {material(f)?.description}
                  <ul className="ml-2 border-l border-dashed border-line pl-4">{prdRows.filter(p => p.material === f && p.confirmedGood > 0).slice(0, 2).map(o => (
                    <li key={o.orderNo} className="py-1">{fill(T.order, { o: o.orderNo, q: num(o.confirmedGood), d: o.die })}
                      <ul className="ml-2 border-l border-dashed border-line pl-4"><li className="py-1">{fill(T.fgBatch, { b: 'B' + (2613500 + (Number(o.orderNo.slice(-3)) % 97)) })}
                        <ul className="ml-2 border-l border-dashed border-line pl-4">{(() => { const dl = dlvRows.filter(d => d.material === f && d.giPosted === ST.Yes).slice(0, 2); return dl.length ? dl.map(d => <li key={d.deliveryNo} className="py-1">{fill(T.delivery, { d: d.deliveryNo, c: custRows.find(c => c.customerNo === d.customer)?.name ?? '', q: num(d.qty), i: invRows.find(i => i.delivery === d.deliveryNo)?.invoiceNo ?? '—', v: d.vehicleNo })}</li>) : <li className="py-1 text-subtle">{T.inStock}</li> })()}</ul></li></ul>
                    </li>))}</ul>
                </li>))}</ul></li></ul></>}</div>
        </Card>
        <Card title={T.heats}><Table rows={rm.slice(0, 24)} onRow={x => { setQ(x.heatNo); setInput(x.heatNo) }} columns={[{ key: 'h', label: '', render: x => x.heatNo }, { key: 'm', label: '', render: x => x.material }, { key: 'b', label: '', render: x => x.batch }, { key: 't', label: '', render: x => <Badge value={x.millTc} /> }]} /></Card>
      </Split>
    </>
  )
}
