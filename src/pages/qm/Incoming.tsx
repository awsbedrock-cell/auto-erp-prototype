import { useState } from 'react'
import { S } from '../../strings'
import { lotRows } from '../../data/lot'
import { vendRows } from '../../data/vend'
import { samplingRows } from '../../data/sampling'
import { gaugeRows } from '../../data/gauge'
import { stockRows } from '../../data/stock'
import { batchRows } from '../../data/batch'
import { grnRows } from '../../data/grn'
import { dnRows } from '../../data/dn'
import { retvendRows } from '../../data/retvend'
import { suppcompRows } from '../../data/suppcomp'
import { deviationRows } from '../../data/deviation'
import { approvalRows } from '../../data/approval'
import { inspectionSpec } from '../../data/qualityRefs'
import { allPass, ruleParam, runGuards, type CheckResult } from '../../lib/rules'
import { addDays, fill, money, num, rnd, today } from '../../lib/format'
import { material, movement } from '../../store/db'
import { addDoc, commit, nextNo, recordRule, session, toast, useStore } from '../../store/session'
import { Badge, Button, Card, Field, FormGrid, Input, Notice, RuleBox, Select, Split, Table } from '../../components/ui'
import { WorkbenchHeader } from '../../components/governance/WorkbenchHeader'
import { DEMO, KIND, MTYPE, MVT, NR, ROLE, SLOC, ST } from '../../data/codes'

export function Incoming() {
  useStore()
  const T = S.incoming; const stamp = { createdBy: session.role, createdOn: today(), changedOn: today() }
  const lots = lotRows.filter(l => l.status === ST.Open); const [sel, setSel] = useState<string | null>(null); const l = lots.find(x => x.lotNo === sel) ?? lots[0]
  const m = l ? material(l.material) : undefined; const sp = m ? inspectionSpec[m.type] ?? inspectionSpec.FG : []
  const [vals, setVals] = useState<Record<string, string>>({}); const [def, setDef] = useState(0); const [ud, setUd] = useState<string>(ST.Accept); const [res, setRes] = useState<CheckResult[]>([])
  const aql = l ? samplingRows.find(s => l.lotQty >= s.lotSizeFrom && l.lotQty <= s.lotSizeTo) : undefined
  const gOver = gaugeRows.find(g => g.nextDue < today()); const steel = m?.type === MTYPE.RM
  const valOf = (i: number) => vals[`${l?.lotNo}-${i}`] ?? (() => { const s = sp[i]; return s.lsl != null && s.usl != null ? (s.target! + (rnd() - 0.5) * (s.usl - s.lsl) * 0.5).toFixed(3) : ST.OK })()
  const decide = () => { if (!l || !m) return
    const out = sp.filter((s, i) => { const v = valOf(i); return s.lsl != null ? Number(v) < s.lsl || Number(v) > s.usl! : v === ST.NG }).length
    const ac = m.baseUom === MTYPE.KG ? 0 : Number(String(aql?.aql10AcRe ?? DEMO.AcRe01).split('/')[0]); const dfx = def + out
    if (out) recordRule('R-QM-02', false, fill(T.outOfSpec, { n: out }), T.result)
    const r = runGuards('lot', 'decide', l, { decision: ud, defects: dfx, ac, steel }); setRes(r); if (!allPass(r)) { commit(); return }
    if (ud === ST.AcceptWithDeviation) { const no = nextNo(NR.Dev, 320); deviationRows.unshift({ deviation: no, material: l.material, batch: l.batch, characteristic: sp[0].name, actualVsSpec: l.lotNo, customerConsent: ST.Pending, approver: ROLE.QualityHead, validTill: addDays(today(), 30), status: ST.Pending, ...stamp })
      approvalRows.unshift({ id: NR.WF + (70300 + approvalRows.length), m: 'QM', type: KIND.UsageDecision, doc: l.lotNo, what: fill(T.devWhat, { no, m: l.material }), amt: 0, role: ROLE.QualityHead, age: 0, rule: 'R-QM-08', st: ST.Pending }); commit(); toast(fill(T.devSent, { no }), 'warn'); return }
    const accept = ud === ST.Accept; const st = stockRows.find(s => s.batch === l.batch && s.quality > 0); l.defects = dfx; l.usageDecision = accept ? ST.Accepted : ST.Rejected; l.decidedBy = session.role; l.status = ST.Closed
    if (st) { if (accept) st.unrestricted += st.quality; else st.blocked += st.quality; movement(accept ? MVT.C321QIUnrestricted : MVT.C350QIBlocked, l.material, st.quality, SLOC.QI01, accept ? ST.Unrestricted : SLOC.RJ01, l.lotNo); st.quality = 0 }
    const b = batchRows.find(x => x.batch === l.batch); if (b) b.status = accept ? ST.Unrestricted : ST.Blocked; let tail = ''
    if (!accept) { const grn = grnRows.find(g => g.batch === l.batch); const amt = Math.round(l.lotQty * m.standardPrice); const dn = nextNo(NR.DN, 7200)
      dnRows.unshift({ debitNote: dn, vendor: l.vendor, reason: KIND.IncomingRejection, refDoc: grn?.grnNo ?? l.lotNo, amount: amt, gst: Math.round(amt * (ruleParam('dlv', 'creditWithinLimit', 'gstFactor', 1) - 1)), status: ST.Posted, ...stamp })
      retvendRows.unshift({ return: nextNo(NR.Rtv, 300), vendor: l.vendor, material: l.material, qty: l.lotQty, reason: KIND.IncomingRejection, debitNote: dn, gatePass: '', status: 'Open', ...stamp })
      suppcompRows.unshift({ complaint: nextNo(NR.Sc, 900), vendor: l.vendor, material: l.material, defect: '', qty: l.lotQty, debit: amt, supplier8d: 'Pending', status: ST.Open, ...stamp }); recordRule('R-FI-16', true, dn, T.reject); tail = fill(T.rejectTail, { dn, amt: money(amt) }) }
    recordRule('R-QM-04', true, l.usageDecision, T.decision); addDoc(KIND.UsageDecision, l.lotNo, l.batch, l.usageDecision, 'QM'); commit()
    toast(fill(T.decided, { lot: l.lotNo, ud: l.usageDecision.toLowerCase(), to: accept ? T.unrestricted : T.blocked }) + tail, accept ? 'ok' : 'warn') }
  return (
    <>
      <WorkbenchHeader wb="incoming" />
      <Split>
        <Card title={fill(T.waiting, { n: lots.length })}><Table rows={lots} onRow={x => { setSel(x.lotNo); setRes([]); setDef(0); setUd(ST.Accept) }} selected={x => x === l} columns={[
          { key: 'l', label: T.lot, render: x => x.lotNo }, { key: 'm', label: T.material, render: x => x.material }, { key: 'v', label: T.vendor, render: x => <span className="text-xs">{vendRows.find(v => v.vendorNo === x.vendor)?.name}</span> },
          { key: 'q', label: T.qty, numeric: true, render: x => num(x.lotQty) }, { key: 't', label: T.mtc, render: x => <Badge value={x.millTc} /> }]} /></Card>
        <Card>{!l || !m ? <p className="text-subtle">{T.none}</p> : <>
          <div className="flex items-center gap-2"><h2 className="flex-1">{l.lotNo}</h2><Badge value={l.usageDecision} /></div>
          <div className="text-xs text-subtle">{l.material} {m.description} · {l.batch} · {num(l.lotQty)} {m.baseUom} · {vendRows.find(v => v.vendorNo === l.vendor)?.name}</div>
          <RuleBox r={{ id: 'R-QM-01', ok: true, title: '', msg: m.baseUom === 'KG' ? T.coil : fill(T.aql, { lot: num(l.lotQty), code: aql?.codeLetter ?? '—', n: aql?.sampleSize ?? 5, acre: aql?.aql10AcRe ?? DEMO.AcRe01 }) }} />
          {steel && <RuleBox r={runGuards('lot', 'decide', l, { decision: ST.Accept, steel: true, defects: 0, ac: 0 }, false).find(x => x.id === 'R-QM-03')!} />}
          {gOver && <Notice tone="warn">{fill(T.gauge, { g: gOver.gauge, d: gOver.description })}</Notice>}
          <Table rows={sp} columns={[{ key: 'c', label: T.char, render: s => s.name },
            { key: 'l', label: T.lsl, numeric: true, render: s => s.lsl ?? '' }, { key: 't', label: T.target, numeric: true, render: s => s.target ?? (s.lsl == null ? T.attribute : '') }, { key: 'u', label: T.usl, numeric: true, render: s => s.usl ?? '' },
            { key: 'r', label: T.result, render: (s, i) => s.lsl != null ? <Input className="!w-[110px]" type="number" step="any" value={valOf(i)} onChange={e => setVals(v => ({ ...v, [`${l.lotNo}-${i}`]: e.target.value }))} /> : <Select className="!w-[90px]" value={valOf(i)} onChange={e => setVals(v => ({ ...v, [`${l.lotNo}-${i}`]: e.target.value }))} options={[T.ok, T.ng]} /> }]} />
          <div className="mt-2"><FormGrid><Field label={T.defects}><Input type="number" value={def} onChange={e => setDef(Number(e.target.value))} /></Field>
            <Field label={T.decision}><Select value={ud} onChange={e => setUd(e.target.value)} options={[T.accept, T.reject, T.deviation]} /></Field></FormGrid></div>
          <Button variant="primary" className="mt-2" onClick={decide}>{T.go}</Button>
          {res.filter(r => r.ok !== true).map(r => <RuleBox key={r.id} r={r} />)}
        </>}</Card>
      </Split>
    </>
  )
}
