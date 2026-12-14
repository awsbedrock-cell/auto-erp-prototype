// Entity: Material ledger (actual cost) — CO05 - Material Ledger. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface MaterialLedger {
  material: string
  period: string
  standard: number
  periodicActual: number
  priceDiff: number
  exchangeDiff: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const mlMeta: EntityMeta = {"key":"ml","file":"ml","type":"MaterialLedger","title":"Material ledger (actual cost)","module":"CO","area":"CO05 - Material Ledger","idField":"material","master":false,"report":false,"transactional":true,"origins":["CO05A01-01","CO05A01-02"],"fields":[{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"period","label":"Period","kind":"pick","options":["Nov-26"]},{"name":"standard","label":"Standard ₹","kind":"money"},{"name":"periodicActual","label":"Periodic actual ₹","kind":"money"},{"name":"priceDiff","label":"Price diff ₹","kind":"money"},{"name":"exchangeDiff","label":"Exchange diff ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Closed","Open"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const mlSpec: EntitySpec = {"material":{"label":"Material","required":true},"period":{"label":"Period","enum":["Nov-26"]},"standard":{"label":"Standard ₹","type":"money","min":0},"periodicActual":{"label":"Periodic actual ₹","type":"money","min":0},"priceDiff":{"label":"Price diff ₹","type":"number"},"exchangeDiff":{"label":"Exchange diff ₹","type":"money","min":0},"status":{"label":"Status","enum":["Closed","Open"]}}

export const mlRules: RuleSpec[] = [{"origin":"CO05A01-01","id":"ML-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CO05A01-01","id":"ML-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Closed","Open"],"title":"Status flow","logic":"Closed → Open"},{"origin":"CO05A01-01","id":"ML-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CO05A01-01","id":"ML-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CO05A01-01","id":"ML-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"CO05A01-01","id":"ML-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"CO05A01-01","id":"ML-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CO05A01-01","id":"ML-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Costing"},{"origin":"CO05A01-01","id":"ML-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CO05A01-01","id":"ML-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"}]

export const mlRows: MaterialLedger[] = [
  {"material":"RM-ALC1","period":"Nov-26","standard":479.5,"periodicActual":348.5,"priceDiff":76020.5,"exchangeDiff":3535.5,"status":"Closed","createdBy":"V. Patil","createdOn":"2026-10-02","changedOn":"2026-11-27"},
  {"material":"RM-EN8R","period":"Nov-26","standard":258.5,"periodicActual":655.5,"priceDiff":69910,"exchangeDiff":901,"status":"Closed","createdBy":"A. Verma","createdOn":"2026-09-30","changedOn":"2026-11-17"},
  {"material":"CN-MIG12","period":"Nov-26","standard":391.5,"periodicActual":540.5,"priceDiff":29959,"exchangeDiff":4450.5,"status":"Closed","createdBy":"S. Kulkarni","createdOn":"2026-10-22","changedOn":"2026-12-03"},
  {"material":"RM-ALC1","period":"Nov-26","standard":483,"periodicActual":665,"priceDiff":-26548.5,"exchangeDiff":167,"status":"Open","createdBy":"T. Nair","createdOn":"2026-11-12","changedOn":"2026-11-21"},
  {"material":"CN-MIG12","period":"Nov-26","standard":371.5,"periodicActual":713.5,"priceDiff":-15562,"exchangeDiff":573.5,"status":"Open","createdBy":"H. Mehta","createdOn":"2026-09-23","changedOn":"2026-12-04"},
  {"material":"CN-MIG12","period":"Nov-26","standard":90.5,"periodicActual":362.5,"priceDiff":64914.5,"exchangeDiff":3434,"status":"Open","createdBy":"A. Verma","createdOn":"2026-12-01","changedOn":"2026-11-30"},
  {"material":"RM-EN8R","period":"Nov-26","standard":570.5,"periodicActual":544,"priceDiff":71966,"exchangeDiff":1297,"status":"Open","createdBy":"R. Sharma","createdOn":"2026-11-11","changedOn":"2026-12-11"},
  {"material":"RM-EN8R","period":"Nov-26","standard":607.5,"periodicActual":407,"priceDiff":70061.5,"exchangeDiff":1405,"status":"Closed","createdBy":"H. Mehta","createdOn":"2026-08-16","changedOn":"2026-12-13"},
  {"material":"CN-CO2","period":"Nov-26","standard":155,"periodicActual":119.5,"priceDiff":53935,"exchangeDiff":321.5,"status":"Open","createdBy":"T. Nair","createdOn":"2026-09-29","changedOn":"2026-11-24"},
  {"material":"PK-BIN64","period":"Nov-26","standard":123,"periodicActual":588,"priceDiff":74986.5,"exchangeDiff":3615.5,"status":"Closed","createdBy":"D. Singh","createdOn":"2026-12-03","changedOn":"2026-12-03"},
  {"material":"RM-CR16","period":"Nov-26","standard":81.5,"periodicActual":274.5,"priceDiff":-11417.5,"exchangeDiff":4887,"status":"Open","createdBy":"J. Bhatia","createdOn":"2026-11-08","changedOn":"2026-12-03"},
  {"material":"SEAT-4410","period":"Nov-26","standard":598,"periodicActual":575.5,"priceDiff":14373,"exchangeDiff":2497,"status":"Closed","createdBy":"N. Gupta","createdOn":"2026-11-21","changedOn":"2026-11-17"},
  {"material":"RM-CR12","period":"Nov-26","standard":565,"periodicActual":131.5,"priceDiff":-3821.5,"exchangeDiff":670,"status":"Closed","createdBy":"P. Iyer","createdOn":"2026-10-13","changedOn":"2026-12-04"},
  {"material":"SHF-2201","period":"Nov-26","standard":272.5,"periodicActual":232,"priceDiff":22043.5,"exchangeDiff":4787.5,"status":"Open","createdBy":"P. Iyer","createdOn":"2026-11-10","changedOn":"2026-12-03"},
  {"material":"BLK-1023","period":"Nov-26","standard":611,"periodicActual":77,"priceDiff":12983,"exchangeDiff":2428,"status":"Open","createdBy":"J. Bhatia","createdOn":"2026-09-02","changedOn":"2026-11-26"},
  {"material":"HNG-5502","period":"Nov-26","standard":314,"periodicActual":466,"priceDiff":53010.5,"exchangeDiff":862.5,"status":"Closed","createdBy":"H. Mehta","createdOn":"2026-10-11","changedOn":"2026-11-19"},
  {"material":"SP-PRX1","period":"Nov-26","standard":492,"periodicActual":35,"priceDiff":59410,"exchangeDiff":410.5,"status":"Closed","createdBy":"S. Kulkarni","createdOn":"2026-11-19","changedOn":"2026-11-19"},
  {"material":"RM-EN8R","period":"Nov-26","standard":168.5,"periodicActual":370,"priceDiff":14634.5,"exchangeDiff":3587,"status":"Open","createdBy":"H. Mehta","createdOn":"2026-11-05","changedOn":"2026-11-17"},
  {"material":"RM-HR25","period":"Nov-26","standard":649.5,"periodicActual":164,"priceDiff":17398,"exchangeDiff":3197.5,"status":"Closed","createdBy":"K. Reddy","createdOn":"2026-08-27","changedOn":"2026-11-18"},
  {"material":"RM-CR16","period":"Nov-26","standard":384,"periodicActual":354,"priceDiff":64229.5,"exchangeDiff":3775.5,"status":"Closed","createdBy":"H. Mehta","createdOn":"2026-09-07","changedOn":"2026-12-04"}
]
