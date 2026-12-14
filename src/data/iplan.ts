// Entity: Inspection plans — QM01 - Quality Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface InspectionPlan {
  plan: string
  material: string
  usage: string
  characteristics: number
  sampling: string
  frequency: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const iplanMeta: EntityMeta = {"key":"iplan","file":"iplan","type":"InspectionPlan","title":"Inspection plans","module":"QM","area":"QM01 - Quality Master Data","idField":"plan","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"plan","label":"Plan","kind":"id","prefix":"IP-"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"usage","label":"Usage","kind":"pick","options":["Incoming (01)","In-process (03)","Final (04)","PDI (10)"]},{"name":"characteristics","label":"Characteristics","kind":"qty"},{"name":"sampling","label":"Sampling","kind":"pick","options":["AQL 0.65 normal","AQL 1.0 normal","AQL 2.5 normal","100%","Skip-lot"]},{"name":"frequency","label":"Frequency","kind":"pick","options":["Every lot","Every 2 hours","First-off/last-off"]},{"name":"status","label":"Status","kind":"st","options":["Released"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const iplanSpec: EntitySpec = {"plan":{"label":"Plan","required":true},"material":{"label":"Material","required":true},"usage":{"label":"Usage","enum":["Incoming (01)","In-process (03)","Final (04)","PDI (10)"]},"characteristics":{"label":"Characteristics","type":"number","min":0},"sampling":{"label":"Sampling","enum":["AQL 0.65 normal","AQL 1.0 normal","AQL 2.5 normal","100%","Skip-lot"]},"frequency":{"label":"Frequency","enum":["Every lot","Every 2 hours","First-off/last-off"]},"status":{"label":"Status","enum":["Released"]}}

export const iplanRules: RuleSpec[] = [{"origin":"","id":"IPLAN-NUM","cls":"numbering","kind":"numbering","title":"Auto number Plan","logic":"Next number = highest IP-… + 1, gap-free","field":"plan","prefix":"IP-","start":300},{"origin":"","id":"IPLAN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"IPLAN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Released"],"title":"Status flow","logic":"Released"},{"origin":"","id":"IPLAN-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"","id":"IPLAN-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"","id":"IPLAN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"IPLAN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"IPLAN-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"},{"origin":"","id":"IPLAN-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["plan"],"title":"Unique Plan","logic":"Duplicate keys are rejected"}]

export const iplanRows: InspectionPlan[] = [
  {"plan":"IP-301","material":"HNG-5502","usage":"Final (04)","characteristics":12,"sampling":"Skip-lot","frequency":"Every 2 hours","status":"Released","createdBy":"P. Iyer","createdOn":"2026-10-21","changedOn":"2026-12-02"},
  {"plan":"IP-302","material":"RM-GI08","usage":"Incoming (01)","characteristics":12,"sampling":"AQL 0.65 normal","frequency":"Every 2 hours","status":"Released","createdBy":"D. Singh","createdOn":"2026-12-03","changedOn":"2026-12-05"},
  {"plan":"IP-303","material":"PK-BIN64","usage":"PDI (10)","characteristics":14,"sampling":"100%","frequency":"Every 2 hours","status":"Released","createdBy":"H. Mehta","createdOn":"2026-12-13","changedOn":"2026-12-12"},
  {"plan":"IP-304","material":"RM-CR12","usage":"PDI (10)","characteristics":5,"sampling":"AQL 0.65 normal","frequency":"Every 2 hours","status":"Released","createdBy":"A. Verma","createdOn":"2026-09-08","changedOn":"2026-12-12"},
  {"plan":"IP-305","material":"BO-RB12","usage":"Incoming (01)","characteristics":13,"sampling":"100%","frequency":"First-off/last-off","status":"Released","createdBy":"D. Singh","createdOn":"2026-12-12","changedOn":"2026-11-20"},
  {"plan":"IP-306","material":"BRK-1023","usage":"In-process (03)","characteristics":12,"sampling":"AQL 0.65 normal","frequency":"First-off/last-off","status":"Released","createdBy":"V. Patil","createdOn":"2026-10-03","changedOn":"2026-11-29"},
  {"plan":"IP-307","material":"BRK-1024","usage":"PDI (10)","characteristics":5,"sampling":"Skip-lot","frequency":"Every 2 hours","status":"Released","createdBy":"K. Reddy","createdOn":"2026-08-20","changedOn":"2026-11-30"},
  {"plan":"IP-308","material":"RBK-1023","usage":"Final (04)","characteristics":11,"sampling":"Skip-lot","frequency":"Every lot","status":"Released","createdBy":"P. Iyer","createdOn":"2026-10-24","changedOn":"2026-11-14"},
  {"plan":"IP-309","material":"BO-RB12","usage":"PDI (10)","characteristics":12,"sampling":"AQL 0.65 normal","frequency":"Every 2 hours","status":"Released","createdBy":"J. Bhatia","createdOn":"2026-10-19","changedOn":"2026-11-18"},
  {"plan":"IP-310","material":"BLK-1023","usage":"PDI (10)","characteristics":9,"sampling":"AQL 0.65 normal","frequency":"First-off/last-off","status":"Released","createdBy":"P. Iyer","createdOn":"2026-09-05","changedOn":"2026-12-14"},
  {"plan":"IP-311","material":"BRK-2101","usage":"Final (04)","characteristics":7,"sampling":"AQL 2.5 normal","frequency":"Every lot","status":"Released","createdBy":"D. Singh","createdOn":"2026-12-13","changedOn":"2026-11-25"},
  {"plan":"IP-312","material":"CN-CO2","usage":"PDI (10)","characteristics":5,"sampling":"Skip-lot","frequency":"Every 2 hours","status":"Released","createdBy":"K. Reddy","createdOn":"2026-11-05","changedOn":"2026-11-19"},
  {"plan":"IP-313","material":"BO-RB12","usage":"Incoming (01)","characteristics":11,"sampling":"Skip-lot","frequency":"Every lot","status":"Released","createdBy":"K. Reddy","createdOn":"2026-10-31","changedOn":"2026-11-27"},
  {"plan":"IP-314","material":"BO-WN08","usage":"Final (04)","characteristics":6,"sampling":"AQL 0.65 normal","frequency":"Every 2 hours","status":"Released","createdBy":"A. Verma","createdOn":"2026-11-24","changedOn":"2026-12-05"},
  {"plan":"IP-315","material":"RM-CR16","usage":"Incoming (01)","characteristics":4,"sampling":"AQL 1.0 normal","frequency":"Every 2 hours","status":"Released","createdBy":"M. Joshi","createdOn":"2026-08-30","changedOn":"2026-11-23"},
  {"plan":"IP-316","material":"SP-HSK4","usage":"PDI (10)","characteristics":5,"sampling":"AQL 2.5 normal","frequency":"Every lot","status":"Released","createdBy":"J. Bhatia","createdOn":"2026-09-21","changedOn":"2026-11-14"},
  {"plan":"IP-317","material":"BO-WN08","usage":"In-process (03)","characteristics":9,"sampling":"100%","frequency":"Every 2 hours","status":"Released","createdBy":"H. Mehta","createdOn":"2026-11-26","changedOn":"2026-11-29"},
  {"plan":"IP-318","material":"SP-PRX1","usage":"Final (04)","characteristics":11,"sampling":"AQL 0.65 normal","frequency":"Every lot","status":"Released","createdBy":"T. Nair","createdOn":"2026-11-08","changedOn":"2026-12-09"},
  {"plan":"IP-319","material":"HSG-2305","usage":"Final (04)","characteristics":8,"sampling":"AQL 2.5 normal","frequency":"First-off/last-off","status":"Released","createdBy":"V. Patil","createdOn":"2026-08-18","changedOn":"2026-11-25"},
  {"plan":"IP-320","material":"CRM-3301","usage":"PDI (10)","characteristics":13,"sampling":"100%","frequency":"Every lot","status":"Released","createdBy":"S. Kulkarni","createdOn":"2026-10-10","changedOn":"2026-12-02"},
  {"plan":"IP-321","material":"BRK-1023","usage":"In-process (03)","characteristics":10,"sampling":"AQL 0.65 normal","frequency":"Every lot","status":"Released","createdBy":"T. Nair","createdOn":"2026-09-25","changedOn":"2026-11-15"},
  {"plan":"IP-322","material":"SP-PRX1","usage":"In-process (03)","characteristics":12,"sampling":"100%","frequency":"Every 2 hours","status":"Released","createdBy":"P. Iyer","createdOn":"2026-10-02","changedOn":"2026-12-05"},
  {"plan":"IP-323","material":"BO-HB825","usage":"Final (04)","characteristics":13,"sampling":"AQL 1.0 normal","frequency":"Every lot","status":"Released","createdBy":"D. Singh","createdOn":"2026-11-14","changedOn":"2026-11-25"},
  {"plan":"IP-324","material":"PK-VCI","usage":"Incoming (01)","characteristics":11,"sampling":"Skip-lot","frequency":"Every 2 hours","status":"Released","createdBy":"M. Joshi","createdOn":"2026-10-09","changedOn":"2026-12-03"},
  {"plan":"IP-325","material":"CN-MIG12","usage":"In-process (03)","characteristics":4,"sampling":"100%","frequency":"Every 2 hours","status":"Released","createdBy":"K. Reddy","createdOn":"2026-09-11","changedOn":"2026-11-22"},
  {"plan":"IP-326","material":"RBK-1023","usage":"PDI (10)","characteristics":12,"sampling":"AQL 0.65 normal","frequency":"First-off/last-off","status":"Released","createdBy":"J. Bhatia","createdOn":"2026-12-06","changedOn":"2026-12-03"},
  {"plan":"IP-327","material":"BO-HB825","usage":"Incoming (01)","characteristics":9,"sampling":"Skip-lot","frequency":"Every 2 hours","status":"Released","createdBy":"H. Mehta","createdOn":"2026-11-25","changedOn":"2026-12-09"},
  {"plan":"IP-328","material":"RM-CR16","usage":"Final (04)","characteristics":5,"sampling":"Skip-lot","frequency":"Every 2 hours","status":"Released","createdBy":"R. Sharma","createdOn":"2026-12-06","changedOn":"2026-11-30"},
  {"plan":"IP-329","material":"RBK-1023","usage":"PDI (10)","characteristics":11,"sampling":"100%","frequency":"First-off/last-off","status":"Released","createdBy":"N. Gupta","createdOn":"2026-11-20","changedOn":"2026-11-15"},
  {"plan":"IP-330","material":"PLT-9001","usage":"Incoming (01)","characteristics":14,"sampling":"100%","frequency":"First-off/last-off","status":"Released","createdBy":"A. Verma","createdOn":"2026-10-11","changedOn":"2026-12-14"}
]
