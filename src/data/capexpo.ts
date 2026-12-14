// Entity: Capex POs — MM03 - Indirect and Service Procurement. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CapexPO {
  capexPo: string
  vendor: string
  item: string
  wbs: string
  value: number
  approval: string
  advance: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const capexpoMeta: EntityMeta = {"key":"capexpo","file":"capexpo","type":"CapexPO","title":"Capex POs","module":"MM","area":"MM03 - Indirect and Service Procurement","idField":"capexPo","master":false,"report":false,"transactional":true,"origins":["MM03A01-03"],"fields":[{"name":"capexPo","label":"Capex PO","kind":"id","prefix":"PO"},{"name":"vendor","label":"Vendor","kind":"ref","ref":"vend"},{"name":"item","label":"Item","kind":"pick","options":["250T servo press","Robotic weld cell","CMM","Laser cutting machine","Compressor"]},{"name":"wbs","label":"WBS","kind":"text"},{"name":"value","label":"Value ₹","kind":"money"},{"name":"approval","label":"Approval","kind":"st","options":["Approved","Pending"]},{"name":"advance","label":"Advance %","kind":"pct"},{"name":"status","label":"Status","kind":"st","options":["Open","Delivered"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const capexpoSpec: EntitySpec = {"capexPo":{"label":"Capex PO","required":true},"vendor":{"label":"Vendor"},"item":{"label":"Item","enum":["250T servo press","Robotic weld cell","CMM","Laser cutting machine","Compressor"]},"wbs":{"label":"WBS"},"value":{"label":"Value ₹","type":"money","min":0},"approval":{"label":"Approval","enum":["Approved","Pending"]},"advance":{"label":"Advance %","type":"number","min":0,"max":100},"status":{"label":"Status","enum":["Open","Delivered"]}}

export const capexpoRules: RuleSpec[] = [{"origin":"MM03A01-03","id":"R-MM-09","cls":"completeness / maker-checker","kind":"policy","title":"Capex PO needs budget","logic":"Capex PO cannot exceed available WBS budget (budget − commitment)."},{"origin":"MM03A01-03","id":"CAPEXPO-NUM","cls":"numbering","kind":"numbering","title":"Auto number Capex PO","logic":"Next number = highest PO… + 1, gap-free","field":"capexPo","prefix":"PO","start":4500080000},{"origin":"MM03A01-03","id":"CAPEXPO-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"MM03A01-03","id":"CAPEXPO-FLOW","cls":"status flow","kind":"flow","field":"approval","states":["Approved","Pending"],"title":"Status flow","logic":"Approved → Pending"},{"origin":"MM03A01-03","id":"CAPEXPO-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"MM03A01-03","id":"CAPEXPO-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"MM03A01-03","id":"CAPEXPO-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Vendors (BP)"},{"origin":"MM03A01-03","id":"CAPEXPO-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"MM03A01-03","id":"CAPEXPO-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"approval","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"MM03A01-03","id":"CAPEXPO-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Purchase"},{"origin":"MM03A01-03","id":"CAPEXPO-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"MM03A01-03","id":"CAPEXPO-REF-vendor","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"vendor","ref":"vend","title":"Vendor must exist","logic":"Vendor must exist in Vendors (BP); referenced records cannot be deleted"},{"origin":"MM03A01-03","id":"CAPEXPO-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["capexPo"],"title":"Unique Capex PO","logic":"Duplicate keys are rejected"}]

export const capexpoRows: CapexPO[] = [
  {"capexPo":"PO4500080001","vendor":"V20005","item":"Robotic weld cell","wbs":"Standard","value":39197998.5,"approval":"Approved","advance":24.9,"status":"Delivered","createdBy":"V. Patil","createdOn":"2026-08-22","changedOn":"2026-11-29"},
  {"capexPo":"PO4500080002","vendor":"V20011","item":"Laser cutting machine","wbs":"General","value":34172282,"approval":"Pending","advance":12.9,"status":"Delivered","createdBy":"P. Iyer","createdOn":"2026-09-16","changedOn":"2026-12-04"},
  {"capexPo":"PO4500080003","vendor":"V20001","item":"CMM","wbs":"Standard","value":27788282,"approval":"Approved","advance":11.4,"status":"Open","createdBy":"J. Bhatia","createdOn":"2026-11-24","changedOn":"2026-12-07"},
  {"capexPo":"PO4500080004","vendor":"V20011","item":"Compressor","wbs":"Regular","value":38760939.5,"approval":"Pending","advance":21.5,"status":"Delivered","createdBy":"N. Gupta","createdOn":"2026-08-24","changedOn":"2026-11-19"},
  {"capexPo":"PO4500080005","vendor":"V20001","item":"Robotic weld cell","wbs":"Regular","value":20443231.5,"approval":"Approved","advance":13.2,"status":"Open","createdBy":"A. Verma","createdOn":"2026-10-20","changedOn":"2026-12-01"},
  {"capexPo":"PO4500080006","vendor":"V20009","item":"CMM","wbs":"Regular","value":16738998.5,"approval":"Approved","advance":20.1,"status":"Open","createdBy":"T. Nair","createdOn":"2026-09-05","changedOn":"2026-11-16"},
  {"capexPo":"PO4500080007","vendor":"V20006","item":"CMM","wbs":"General","value":39522110,"approval":"Pending","advance":28.9,"status":"Open","createdBy":"P. Iyer","createdOn":"2026-10-23","changedOn":"2026-11-23"},
  {"capexPo":"PO4500080008","vendor":"V20005","item":"Laser cutting machine","wbs":"Regular","value":35032501.5,"approval":"Pending","advance":25.5,"status":"Open","createdBy":"N. Gupta","createdOn":"2026-11-14","changedOn":"2026-12-03"}
]
