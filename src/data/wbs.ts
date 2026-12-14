// Entity: WBS elements — PS01 - Project Setup. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface WbsElement {
  wbs: string
  project: string
  description: string
  budget: number
  actual: number
  settlement: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const wbsMeta: EntityMeta = {"key":"wbs","file":"wbs","type":"WbsElement","title":"WBS elements","module":"PS","area":"PS01 - Project Setup","idField":"wbs","master":false,"report":false,"transactional":false,"origins":["PS01A01-01","PS05A01-01"],"fields":[{"name":"wbs","label":"WBS","kind":"text"},{"name":"project","label":"Project","kind":"ref","ref":"proj"},{"name":"description","label":"Description","kind":"text"},{"name":"budget","label":"Budget ₹","kind":"money"},{"name":"actual","label":"Actual ₹","kind":"money"},{"name":"settlement","label":"Settlement","kind":"pick","options":["Asset (own tool)","Customer billing","Cost centre"]},{"name":"status","label":"Status","kind":"st","options":["Released"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const wbsSpec: EntitySpec = {"wbs":{"label":"WBS","required":true},"project":{"label":"Project","required":true},"description":{"label":"Description"},"budget":{"label":"Budget ₹","type":"money","min":0},"actual":{"label":"Actual ₹","type":"money","min":0},"settlement":{"label":"Settlement","enum":["Asset (own tool)","Customer billing","Cost centre"]},"status":{"label":"Status","enum":["Released"]}}

export const wbsRules: RuleSpec[] = [{"origin":"PS01A01-01","id":"WBS-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PS01A01-01","id":"WBS-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Released"],"title":"Status flow","logic":"Released"},{"origin":"PS01A01-01","id":"WBS-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"PS01A01-01","id":"WBS-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PS01A01-01","id":"WBS-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Projects (tooling / capex)"},{"origin":"PS01A01-01","id":"WBS-WB","cls":"cross-entity effects","kind":"effect","check":"workbench","title":"Workbench updates linked records","logic":"Actions on the workbench screen post stock, documents and status on related entities"},{"origin":"PS01A01-01","id":"WBS-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"PS01A01-01","id":"WBS-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PS01A01-01","id":"WBS-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: NPD, PMO, Finance"},{"origin":"PS01A01-01","id":"WBS-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PS01A01-01","id":"WBS-REF-project","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"project","ref":"proj","title":"Project must exist","logic":"Project must exist in Projects (tooling / capex); referenced records cannot be deleted"}]

export const wbsRows: WbsElement[] = [
  {"wbs":"PRJ-01.1","project":"PRJ-01","description":"Dies","budget":4730000,"actual":3120000,"settlement":"Customer billing","status":"Released","createdBy":"A. Verma","createdOn":"2026-10-20","changedOn":"2026-11-25"},
  {"wbs":"PRJ-01.2","project":"PRJ-01","description":"Fixtures","budget":1720000,"actual":1040000,"settlement":"Asset (own tool)","status":"Released","createdBy":"V. Patil","createdOn":"2026-10-24","changedOn":"2026-12-09"},
  {"wbs":"PRJ-01.3","project":"PRJ-01","description":"Gauges","budget":1032000,"actual":520000,"settlement":"Asset (own tool)","status":"Released","createdBy":"R. Sharma","createdOn":"2026-11-04","changedOn":"2026-11-17"},
  {"wbs":"PRJ-01.4","project":"PRJ-01","description":"Trials & PPAP","budget":1118000,"actual":520000,"settlement":"Asset (own tool)","status":"Released","createdBy":"A. Verma","createdOn":"2026-11-03","changedOn":"2026-11-25"},
  {"wbs":"PRJ-02.1","project":"PRJ-02","description":"Dies","budget":1760000,"actual":1806000,"settlement":"Customer billing","status":"Released","createdBy":"D. Singh","createdOn":"2026-08-21","changedOn":"2026-11-14"},
  {"wbs":"PRJ-02.2","project":"PRJ-02","description":"Fixtures","budget":640000,"actual":602000,"settlement":"Asset (own tool)","status":"Released","createdBy":"R. Sharma","createdOn":"2026-12-07","changedOn":"2026-11-28"},
  {"wbs":"PRJ-02.3","project":"PRJ-02","description":"Gauges","budget":384000,"actual":301000,"settlement":"Asset (own tool)","status":"Released","createdBy":"J. Bhatia","createdOn":"2026-12-05","changedOn":"2026-11-26"},
  {"wbs":"PRJ-02.4","project":"PRJ-02","description":"Trials & PPAP","budget":416000,"actual":301000,"settlement":"Asset (own tool)","status":"Released","createdBy":"K. Reddy","createdOn":"2026-12-01","changedOn":"2026-12-03"},
  {"wbs":"PRJ-03.1","project":"PRJ-03","description":"Machine","budget":9900000,"actual":3660000,"settlement":"Asset (own tool)","status":"Released","createdBy":"K. Reddy","createdOn":"2026-10-05","changedOn":"2026-11-20"},
  {"wbs":"PRJ-03.2","project":"PRJ-03","description":"Civil & foundation","budget":3600000,"actual":1220000,"settlement":"Asset (own tool)","status":"Released","createdBy":"M. Joshi","createdOn":"2026-08-25","changedOn":"2026-11-19"},
  {"wbs":"PRJ-03.3","project":"PRJ-03","description":"Electrical","budget":2160000,"actual":610000,"settlement":"Asset (own tool)","status":"Released","createdBy":"N. Gupta","createdOn":"2026-12-12","changedOn":"2026-11-27"},
  {"wbs":"PRJ-03.4","project":"PRJ-03","description":"Installation & trial","budget":2340000,"actual":610000,"settlement":"Asset (own tool)","status":"Released","createdBy":"P. Iyer","createdOn":"2026-09-10","changedOn":"2026-11-27"},
  {"wbs":"PRJ-04.1","project":"PRJ-04","description":"Machine","budget":22000000,"actual":5880000,"settlement":"Asset (own tool)","status":"Released","createdBy":"V. Patil","createdOn":"2026-12-09","changedOn":"2026-12-07"},
  {"wbs":"PRJ-04.2","project":"PRJ-04","description":"Civil & foundation","budget":8000000,"actual":1960000,"settlement":"Asset (own tool)","status":"Released","createdBy":"D. Singh","createdOn":"2026-12-06","changedOn":"2026-12-08"},
  {"wbs":"PRJ-04.3","project":"PRJ-04","description":"Electrical","budget":4800000,"actual":980000,"settlement":"Asset (own tool)","status":"Released","createdBy":"P. Iyer","createdOn":"2026-09-17","changedOn":"2026-11-22"},
  {"wbs":"PRJ-04.4","project":"PRJ-04","description":"Installation & trial","budget":5200000,"actual":980000,"settlement":"Asset (own tool)","status":"Released","createdBy":"T. Nair","createdOn":"2026-10-23","changedOn":"2026-12-09"},
  {"wbs":"PRJ-05.1","project":"PRJ-05","description":"Dies","budget":1320000,"actual":150000,"settlement":"Customer billing","status":"Released","createdBy":"P. Iyer","createdOn":"2026-08-19","changedOn":"2026-11-22"},
  {"wbs":"PRJ-05.2","project":"PRJ-05","description":"Fixtures","budget":480000,"actual":50000,"settlement":"Asset (own tool)","status":"Released","createdBy":"M. Joshi","createdOn":"2026-08-20","changedOn":"2026-12-07"},
  {"wbs":"PRJ-05.3","project":"PRJ-05","description":"Gauges","budget":288000,"actual":25000,"settlement":"Asset (own tool)","status":"Released","createdBy":"R. Sharma","createdOn":"2026-10-10","changedOn":"2026-11-25"},
  {"wbs":"PRJ-05.4","project":"PRJ-05","description":"Trials & PPAP","budget":312000,"actual":25000,"settlement":"Asset (own tool)","status":"Released","createdBy":"R. Sharma","createdOn":"2026-12-02","changedOn":"2026-11-25"}
]
