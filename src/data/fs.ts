// Entity: Financial statements (Schedule III) — FI08 - Period End Closing. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface FinancialStatement {
  line: string
  note: string
  nov26: number
  ytd: number
  prevYtd: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const fsMeta: EntityMeta = {"key":"fs","file":"fs","type":"FinancialStatement","title":"Financial statements (Schedule III)","module":"FI","area":"FI08 - Period End Closing","idField":"line","master":false,"report":true,"transactional":false,"origins":["FI08B01-01","FI08B01-02"],"fields":[{"name":"line","label":"Line","kind":"pick","options":["Revenue from operations","Other income","Cost of materials consumed","Changes in inventories","Employee benefit expense","Finance costs","Depreciation","Other expenses","Profit before tax","Trade receivables","Inventories","Trade payables – MSME","Trade payables – others"]},{"name":"note","label":"Note","kind":"pick","options":["21","22","23","24","25","26","27","28","—","12","10","17"]},{"name":"nov26","label":"Nov-26 ₹","kind":"money"},{"name":"ytd","label":"YTD ₹","kind":"money"},{"name":"prevYtd","label":"Prev YTD ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Draft"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const fsSpec: EntitySpec = {"line":{"label":"Line","required":true,"enum":["Revenue from operations","Other income","Cost of materials consumed","Changes in inventories","Employee benefit expense","Finance costs","Depreciation","Other expenses","Profit before tax","Trade receivables","Inventories","Trade payables – MSME","Trade payables – others"]},"note":{"label":"Note","enum":["21","22","23","24","25","26","27","28","—","12","10","17"]},"nov26":{"label":"Nov-26 ₹","type":"money","min":0},"ytd":{"label":"YTD ₹","type":"money","min":0},"prevYtd":{"label":"Prev YTD ₹","type":"money","min":0},"status":{"label":"Status","enum":["Draft"]}}

export const fsRules: RuleSpec[] = [{"origin":"FI08A01-04","id":"R-FI-22","cls":"time-based jobs","kind":"guard","title":"Posting period lock","logic":"No posting dated in a closed period; only Finance Head can reopen.","on":"closePeriod","check":"closeTasksDone"},{"origin":"FI02C02-04","id":"R-FI-11","cls":"time-based jobs","kind":"guard","title":"MSME 45-day rule (Sec 43B(h))","logic":"Micro/Small vendor bills unpaid beyond 45 days of acceptance are disallowed as expense for the year; alert at day 35, block close at day 45.","on":"closePeriod","check":"noMsmeOverdue"},{"origin":"FI08B01-01","id":"FS-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI08B01-01","id":"FS-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Draft"],"title":"Status flow","logic":"Draft"},{"origin":"FI08B01-01","id":"FS-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI08B01-01","id":"FS-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI08B01-01","id":"FS-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"FI08B01-01","id":"FS-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI08B01-01","id":"FS-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI08B01-01","id":"FS-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Finance, Treasury"},{"origin":"FI08B01-01","id":"FS-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const fsRows: FinancialStatement[] = [
  {"line":"Trade receivables","note":"17","nov26":31506517,"ytd":5251653.5,"prevYtd":17302109,"status":"Draft","createdBy":"N. Gupta","createdOn":"2026-11-30","changedOn":"2026-11-21"},
  {"line":"Inventories","note":"24","nov26":86823957.5,"ytd":896827003.5,"prevYtd":449160916.5,"status":"Draft","createdBy":"M. Joshi","createdOn":"2026-11-18","changedOn":"2026-12-05"},
  {"line":"Revenue from operations","note":"12","nov26":21177172,"ytd":809702705,"prevYtd":103725360,"status":"Draft","createdBy":"A. Verma","createdOn":"2026-12-13","changedOn":"2026-12-10"},
  {"line":"Inventories","note":"21","nov26":151742901.5,"ytd":495576275.5,"prevYtd":628377938,"status":"Draft","createdBy":"S. Kulkarni","createdOn":"2026-08-30","changedOn":"2026-12-04"},
  {"line":"Other income","note":"23","nov26":115308579,"ytd":645835298.5,"prevYtd":498919301.5,"status":"Draft","createdBy":"J. Bhatia","createdOn":"2026-10-16","changedOn":"2026-12-13"},
  {"line":"Revenue from operations","note":"17","nov26":111659444,"ytd":784739575,"prevYtd":535850262.5,"status":"Draft","createdBy":"K. Reddy","createdOn":"2026-11-06","changedOn":"2026-11-18"},
  {"line":"Other expenses","note":"22","nov26":3550618,"ytd":588623802.5,"prevYtd":206505432,"status":"Draft","createdBy":"P. Iyer","createdOn":"2026-10-09","changedOn":"2026-12-08"},
  {"line":"Other income","note":"17","nov26":28120467.5,"ytd":829310082,"prevYtd":434595905,"status":"Draft","createdBy":"V. Patil","createdOn":"2026-10-21","changedOn":"2026-11-19"},
  {"line":"Trade payables – others","note":"26","nov26":66601743,"ytd":527009228,"prevYtd":386105869,"status":"Draft","createdBy":"T. Nair","createdOn":"2026-10-13","changedOn":"2026-11-21"},
  {"line":"Other income","note":"25","nov26":117153964,"ytd":368539454.5,"prevYtd":125039656,"status":"Draft","createdBy":"A. Verma","createdOn":"2026-10-04","changedOn":"2026-12-12"},
  {"line":"Other expenses","note":"24","nov26":153014300,"ytd":619423641.5,"prevYtd":720891660,"status":"Draft","createdBy":"J. Bhatia","createdOn":"2026-10-17","changedOn":"2026-12-12"},
  {"line":"Cost of materials consumed","note":"17","nov26":104185358,"ytd":103146044.5,"prevYtd":15141733.5,"status":"Draft","createdBy":"R. Sharma","createdOn":"2026-10-10","changedOn":"2026-12-11"},
  {"line":"Other income","note":"—","nov26":166295989.5,"ytd":169668202.5,"prevYtd":377067802,"status":"Draft","createdBy":"J. Bhatia","createdOn":"2026-11-09","changedOn":"2026-11-27"}
]
