// Entity: Kanban control cycles — PP02 - Demand and Planning. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface KanbanControlCycle {
  controlCycle: string
  material: string
  supplyArea: string
  bins: number
  qtyPerBin: number
  full: number
  empty: number
  replenishment: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const kanbanMeta: EntityMeta = {"key":"kanban","file":"kanban","type":"KanbanControlCycle","title":"Kanban control cycles","module":"PP","area":"PP02 - Demand and Planning","idField":"controlCycle","master":false,"report":false,"transactional":false,"origins":["PP02A01-05"],"fields":[{"name":"controlCycle","label":"Control cycle","kind":"id","prefix":"KC-"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"supplyArea","label":"Supply area","kind":"pick","options":["Weld line","Assembly","Paint loading"]},{"name":"bins","label":"Bins","kind":"qty"},{"name":"qtyPerBin","label":"Qty per bin","kind":"qty"},{"name":"full","label":"Full","kind":"qty"},{"name":"empty","label":"Empty","kind":"qty"},{"name":"replenishment","label":"Replenishment","kind":"pick","options":["In-house","Stock transfer","External"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const kanbanSpec: EntitySpec = {"controlCycle":{"label":"Control cycle","required":true},"material":{"label":"Material","required":true},"supplyArea":{"label":"Supply area","enum":["Weld line","Assembly","Paint loading"]},"bins":{"label":"Bins","type":"number","min":0},"qtyPerBin":{"label":"Qty per bin","type":"number","min":0},"full":{"label":"Full","type":"number","min":0},"empty":{"label":"Empty","type":"number","min":0},"replenishment":{"label":"Replenishment","enum":["In-house","Stock transfer","External"]},"status":{"label":"Status","enum":["Active"]}}

export const kanbanRules: RuleSpec[] = [{"origin":"PP02A01-05","id":"KANBAN-NUM","cls":"numbering","kind":"numbering","title":"Auto number Control cycle","logic":"Next number = highest KC-… + 1, gap-free","field":"controlCycle","prefix":"KC-","start":10},{"origin":"PP02A01-05","id":"KANBAN-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PP02A01-05","id":"KANBAN-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"PP02A01-05","id":"KANBAN-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PP02A01-05","id":"KANBAN-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PP02A01-05","id":"KANBAN-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"PP02A01-05","id":"KANBAN-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PP02A01-05","id":"KANBAN-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Line, Stores"},{"origin":"PP02A01-05","id":"KANBAN-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PP02A01-05","id":"KANBAN-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"},{"origin":"PP02A01-05","id":"KANBAN-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["controlCycle"],"title":"Unique Control cycle","logic":"Duplicate keys are rejected"}]

export const kanbanRows: KanbanControlCycle[] = [
  {"controlCycle":"KC-11","material":"RBK-1023","supplyArea":"Paint loading","bins":12,"qtyPerBin":131,"full":4,"empty":6,"replenishment":"In-house","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-29","changedOn":"2026-11-23"},
  {"controlCycle":"KC-12","material":"WLD-2101","supplyArea":"Weld line","bins":7,"qtyPerBin":236,"full":4,"empty":0,"replenishment":"In-house","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-18","changedOn":"2026-12-03"},
  {"controlCycle":"KC-13","material":"CRM-3301","supplyArea":"Assembly","bins":12,"qtyPerBin":146,"full":1,"empty":3,"replenishment":"In-house","status":"Active","createdBy":"D. Singh","createdOn":"2026-11-01","changedOn":"2026-11-18"},
  {"controlCycle":"KC-14","material":"RM-CR12","supplyArea":"Weld line","bins":9,"qtyPerBin":254,"full":1,"empty":5,"replenishment":"In-house","status":"Active","createdBy":"P. Iyer","createdOn":"2026-08-21","changedOn":"2026-12-04"},
  {"controlCycle":"KC-15","material":"RM-HR25","supplyArea":"Paint loading","bins":7,"qtyPerBin":232,"full":1,"empty":3,"replenishment":"External","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-16","changedOn":"2026-12-12"},
  {"controlCycle":"KC-16","material":"RM-HR25","supplyArea":"Assembly","bins":12,"qtyPerBin":249,"full":7,"empty":1,"replenishment":"External","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-31","changedOn":"2026-11-25"},
  {"controlCycle":"KC-17","material":"SP-HSK4","supplyArea":"Paint loading","bins":9,"qtyPerBin":250,"full":1,"empty":4,"replenishment":"Stock transfer","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-11-10","changedOn":"2026-11-22"},
  {"controlCycle":"KC-18","material":"WLD-2101","supplyArea":"Assembly","bins":9,"qtyPerBin":98,"full":2,"empty":4,"replenishment":"Stock transfer","status":"Active","createdBy":"T. Nair","createdOn":"2026-11-29","changedOn":"2026-11-25"},
  {"controlCycle":"KC-19","material":"BRK-7203","supplyArea":"Weld line","bins":5,"qtyPerBin":273,"full":6,"empty":6,"replenishment":"In-house","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-03","changedOn":"2026-11-28"},
  {"controlCycle":"KC-20","material":"PNL-6101","supplyArea":"Paint loading","bins":4,"qtyPerBin":259,"full":3,"empty":0,"replenishment":"External","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-12-06","changedOn":"2026-11-28"},
  {"controlCycle":"KC-21","material":"CN-ED01","supplyArea":"Weld line","bins":11,"qtyPerBin":217,"full":2,"empty":0,"replenishment":"External","status":"Active","createdBy":"A. Verma","createdOn":"2026-12-01","changedOn":"2026-12-14"},
  {"controlCycle":"KC-22","material":"BRK-7203","supplyArea":"Assembly","bins":7,"qtyPerBin":53,"full":1,"empty":1,"replenishment":"In-house","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-22","changedOn":"2026-11-24"},
  {"controlCycle":"KC-23","material":"PK-BIN64","supplyArea":"Weld line","bins":6,"qtyPerBin":65,"full":6,"empty":5,"replenishment":"In-house","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-19","changedOn":"2026-12-10"},
  {"controlCycle":"KC-24","material":"RM-HR25","supplyArea":"Weld line","bins":12,"qtyPerBin":167,"full":6,"empty":5,"replenishment":"In-house","status":"Active","createdBy":"T. Nair","createdOn":"2026-10-04","changedOn":"2026-11-15"}
]
