// Entity: Control plans — QM03 - New Part Development (APQP / PPAP). Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ControlPlan {
  controlPlan: string
  material: string
  phase: string
  characteristics: number
  specialCharacteristics: number
  rev: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const cplanMeta: EntityMeta = {"key":"cplan","file":"cplan","type":"ControlPlan","title":"Control plans","module":"QM","area":"QM03 - New Part Development (APQP / PPAP)","idField":"controlPlan","master":false,"report":false,"transactional":true,"origins":[],"fields":[{"name":"controlPlan","label":"Control plan","kind":"id","prefix":"CP-"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"phase","label":"Phase","kind":"pick","options":["Prototype","Pre-launch","Production"]},{"name":"characteristics","label":"Characteristics","kind":"qty"},{"name":"specialCharacteristics","label":"Special characteristics","kind":"qty"},{"name":"rev","label":"Rev","kind":"pick","options":["A","B","C"]},{"name":"status","label":"Status","kind":"st","options":["Released","Draft"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const cplanSpec: EntitySpec = {"controlPlan":{"label":"Control plan","required":true},"material":{"label":"Material","required":true},"phase":{"label":"Phase","enum":["Prototype","Pre-launch","Production"]},"characteristics":{"label":"Characteristics","type":"number","min":0},"specialCharacteristics":{"label":"Special characteristics","type":"number","min":0},"rev":{"label":"Rev","enum":["A","B","C"]},"status":{"label":"Status","enum":["Released","Draft"]}}

export const cplanRules: RuleSpec[] = [{"origin":"","id":"CPLAN-NUM","cls":"numbering","kind":"numbering","title":"Auto number Control plan","logic":"Next number = highest CP-… + 1, gap-free","field":"controlPlan","prefix":"CP-","start":100},{"origin":"","id":"CPLAN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"CPLAN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Released","Draft"],"title":"Status flow","logic":"Released → Draft"},{"origin":"","id":"CPLAN-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"","id":"CPLAN-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"","id":"CPLAN-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"","id":"CPLAN-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"","id":"CPLAN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"CPLAN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"CPLAN-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"},{"origin":"","id":"CPLAN-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["controlPlan"],"title":"Unique Control plan","logic":"Duplicate keys are rejected"}]

export const cplanRows: ControlPlan[] = [
  {"controlPlan":"CP-101","material":"PNL-6101","phase":"Pre-launch","characteristics":27,"specialCharacteristics":1,"rev":"B","status":"Released","createdBy":"H. Mehta","createdOn":"2026-09-09","changedOn":"2026-12-03"},
  {"controlPlan":"CP-102","material":"SHF-2201","phase":"Production","characteristics":20,"specialCharacteristics":3,"rev":"B","status":"Draft","createdBy":"P. Iyer","createdOn":"2026-10-08","changedOn":"2026-12-10"},
  {"controlPlan":"CP-103","material":"BO-WN08","phase":"Pre-launch","characteristics":10,"specialCharacteristics":3,"rev":"C","status":"Draft","createdBy":"N. Gupta","createdOn":"2026-09-09","changedOn":"2026-12-12"},
  {"controlPlan":"CP-104","material":"RM-EN8R","phase":"Prototype","characteristics":13,"specialCharacteristics":1,"rev":"C","status":"Released","createdBy":"S. Kulkarni","createdOn":"2026-11-07","changedOn":"2026-11-28"},
  {"controlPlan":"CP-105","material":"SEAT-4410","phase":"Production","characteristics":15,"specialCharacteristics":1,"rev":"C","status":"Released","createdBy":"J. Bhatia","createdOn":"2026-10-28","changedOn":"2026-11-26"},
  {"controlPlan":"CP-106","material":"RM-CR12","phase":"Production","characteristics":13,"specialCharacteristics":0,"rev":"C","status":"Released","createdBy":"D. Singh","createdOn":"2026-09-18","changedOn":"2026-11-25"},
  {"controlPlan":"CP-107","material":"RM-ALC1","phase":"Production","characteristics":23,"specialCharacteristics":0,"rev":"A","status":"Draft","createdBy":"H. Mehta","createdOn":"2026-09-12","changedOn":"2026-12-07"},
  {"controlPlan":"CP-108","material":"BO-RB12","phase":"Prototype","characteristics":26,"specialCharacteristics":2,"rev":"A","status":"Released","createdBy":"T. Nair","createdOn":"2026-09-21","changedOn":"2026-12-13"},
  {"controlPlan":"CP-109","material":"BO-WN08","phase":"Prototype","characteristics":14,"specialCharacteristics":3,"rev":"A","status":"Released","createdBy":"D. Singh","createdOn":"2026-11-27","changedOn":"2026-11-18"},
  {"controlPlan":"CP-110","material":"SP-HSK4","phase":"Prototype","characteristics":29,"specialCharacteristics":0,"rev":"A","status":"Released","createdBy":"S. Kulkarni","createdOn":"2026-08-25","changedOn":"2026-12-02"},
  {"controlPlan":"CP-111","material":"PK-VCI","phase":"Prototype","characteristics":7,"specialCharacteristics":4,"rev":"C","status":"Released","createdBy":"R. Sharma","createdOn":"2026-12-12","changedOn":"2026-12-04"},
  {"controlPlan":"CP-112","material":"BRK-7203","phase":"Production","characteristics":18,"specialCharacteristics":1,"rev":"B","status":"Released","createdBy":"A. Verma","createdOn":"2026-11-14","changedOn":"2026-11-19"}
]
