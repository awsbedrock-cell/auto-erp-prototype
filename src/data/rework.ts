// Entity: Rework orders — PP03 - Production Execution. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ReworkOrder {
  reworkOrder: string
  material: string
  qty: number
  defect: string
  sourceOrder: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const reworkMeta: EntityMeta = {"key":"rework","file":"rework","type":"ReworkOrder","title":"Rework orders","module":"PP","area":"PP03 - Production Execution","idField":"reworkOrder","master":false,"report":false,"transactional":true,"origins":["PP03C01-01"],"fields":[{"name":"reworkOrder","label":"Rework order","kind":"id","prefix":"RWK"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"qty","label":"Qty","kind":"qty"},{"name":"defect","label":"Defect","kind":"pick","options":["Burr","Dimension NG","Weld spatter","Plating defect"]},{"name":"sourceOrder","label":"Source order","kind":"ref","ref":"prd"},{"name":"status","label":"Status","kind":"st","options":["Open","Completed"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const reworkSpec: EntitySpec = {"reworkOrder":{"label":"Rework order","required":true},"material":{"label":"Material","required":true},"qty":{"label":"Qty","type":"number","min":0},"defect":{"label":"Defect","enum":["Burr","Dimension NG","Weld spatter","Plating defect"]},"sourceOrder":{"label":"Source order"},"status":{"label":"Status","enum":["Open","Completed"]}}

export const reworkRules: RuleSpec[] = [{"origin":"PP03C01-01","id":"REWORK-NUM","cls":"numbering","kind":"numbering","title":"Auto number Rework order","logic":"Next number = highest RWK… + 1, gap-free","field":"reworkOrder","prefix":"RWK","start":8000},{"origin":"PP03C01-01","id":"REWORK-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PP03C01-01","id":"REWORK-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Open","Completed"],"title":"Status flow","logic":"Open → Completed"},{"origin":"PP03C01-01","id":"REWORK-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PP03C01-01","id":"REWORK-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PP03C01-01","id":"REWORK-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master, Production orders"},{"origin":"PP03C01-01","id":"REWORK-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PP03C01-01","id":"REWORK-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: PPC, Quality"},{"origin":"PP03C01-01","id":"REWORK-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PP03C01-01","id":"REWORK-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"},{"origin":"PP03C01-01","id":"REWORK-REF-sourceOrder","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"sourceOrder","ref":"prd","title":"Source order must exist","logic":"Source order must exist in Production orders; referenced records cannot be deleted"},{"origin":"PP03C01-01","id":"REWORK-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["reworkOrder"],"title":"Unique Rework order","logic":"Duplicate keys are rejected"}]

export const reworkRows: ReworkOrder[] = [
  {"reworkOrder":"RWK8001","material":"BO-WN08","qty":264,"defect":"Plating defect","sourceOrder":"PRD1000405","status":"Open","createdBy":"A. Verma","createdOn":"2026-11-06","changedOn":"2026-11-21"},
  {"reworkOrder":"RWK8002","material":"BLK-1023","qty":266,"defect":"Plating defect","sourceOrder":"PRD1000412","status":"Open","createdBy":"A. Verma","createdOn":"2026-12-07","changedOn":"2026-12-06"},
  {"reworkOrder":"RWK8003","material":"CN-CO2","qty":499,"defect":"Plating defect","sourceOrder":"PRD1000427","status":"Open","createdBy":"R. Sharma","createdOn":"2026-11-06","changedOn":"2026-12-08"},
  {"reworkOrder":"RWK8004","material":"CN-CO2","qty":163,"defect":"Weld spatter","sourceOrder":"PRD1000438","status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-10-27","changedOn":"2026-12-04"},
  {"reworkOrder":"RWK8005","material":"PK-VCI","qty":300,"defect":"Burr","sourceOrder":"PRD1000403","status":"Completed","createdBy":"N. Gupta","createdOn":"2026-10-16","changedOn":"2026-12-02"},
  {"reworkOrder":"RWK8006","material":"RM-EN8R","qty":415,"defect":"Burr","sourceOrder":"PRD1000419","status":"Open","createdBy":"D. Singh","createdOn":"2026-10-14","changedOn":"2026-11-15"},
  {"reworkOrder":"RWK8007","material":"SHF-2201","qty":110,"defect":"Plating defect","sourceOrder":"PRD1000438","status":"Open","createdBy":"D. Singh","createdOn":"2026-09-04","changedOn":"2026-12-04"},
  {"reworkOrder":"RWK8008","material":"RM-HR30","qty":214,"defect":"Dimension NG","sourceOrder":"PRD1000420","status":"Completed","createdBy":"A. Verma","createdOn":"2026-09-28","changedOn":"2026-11-24"},
  {"reworkOrder":"RWK8009","material":"RM-ALC1","qty":228,"defect":"Weld spatter","sourceOrder":"PRD1000421","status":"Open","createdBy":"H. Mehta","createdOn":"2026-10-13","changedOn":"2026-11-18"},
  {"reworkOrder":"RWK8010","material":"RM-EN8R","qty":454,"defect":"Plating defect","sourceOrder":"PRD1000431","status":"Completed","createdBy":"N. Gupta","createdOn":"2026-09-03","changedOn":"2026-12-05"},
  {"reworkOrder":"RWK8011","material":"BRK-1024","qty":521,"defect":"Burr","sourceOrder":"PRD1000415","status":"Open","createdBy":"P. Iyer","createdOn":"2026-12-07","changedOn":"2026-12-14"},
  {"reworkOrder":"RWK8012","material":"RM-HR30","qty":244,"defect":"Plating defect","sourceOrder":"PRD1000414","status":"Open","createdBy":"D. Singh","createdOn":"2026-10-17","changedOn":"2026-11-20"}
]
