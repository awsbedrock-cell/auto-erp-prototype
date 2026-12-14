// API seam — mock implementations of the external interfaces (IRP e-invoice, e-way bill, OEM portal / EDI, bank H2H).
// Swap these bodies for real HTTP calls; screens only ever call api.*.
import { intfRows } from '../data/intf'
import { session, nextNo } from '../store/session'
import { ri, today } from './format'

function log(iface: string, object: string) {
  const ms = ri(400, 1400)
  intfRows.unshift({ message: nextNo('MSG-', 990000), interface: iface, direction: 'Outbound', object, timestamp: today(), responseMs: ms, attempts: 1, error: '—', status: 'Success', createdBy: session.role, createdOn: today(), changedOn: today() })
  return ms
}
const hex = (n: number) => Array.from({ length: n }, () => ri(0, 15).toString(16)).join('')
export const api = {
  generateIrn(invoiceNo: string) { const ms = log('E-invoice IRP (via GSP)', invoiceNo); const irn = hex(16); return { irn: irn.slice(0, 10) + '…' + irn.slice(-4), ackNo: '1121' + ri(10000000, 99999999), ms } },
  generateEwb(invoiceNo: string) { log('E-way bill (NIC)', invoiceNo); return '3412' + ri(10000000, 99999999) },
  sendAsn(deliveryNo: string, edi: boolean) { log(edi ? 'EDI – DESADV' : 'OEM portal – Maruti', deliveryNo); return 'Accepted' },
  bankHostToHost(runId: string) { log('Bank H2H – SBI', runId) },
}
