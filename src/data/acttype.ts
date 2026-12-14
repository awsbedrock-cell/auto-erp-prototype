// Entity: Activity types and planned rates — CO01 - Controlling Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ActivityTypesAndPlannedRate {
  activity: string
  costCentre: string
  plannedQtyHrs: number
  plannedRate: number
  fixed: number
  variable: number
  fiscalYear: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const acttypeMeta: EntityMeta = {"key":"acttype","file":"acttype","type":"ActivityTypesAndPlannedRate","title":"Activity types and planned rates","module":"CO","area":"CO01 - Controlling Master Data","idField":"activity","master":true,"report":false,"transactional":false,"origins":["CO01A02-01","CO01A02-02"],"fields":[{"name":"activity","label":"Activity","kind":"pick","options":["MCH-PR Press machine hr","MCH-WL Weld machine hr","MCH-CN CNC machine hr","LAB Labour hr","SET Setup hr"]},{"name":"costCentre","label":"Cost centre","kind":"ref","ref":"cc"},{"name":"plannedQtyHrs","label":"Planned qty hrs","kind":"qty"},{"name":"plannedRate","label":"Planned rate ₹","kind":"money"},{"name":"fixed","label":"Fixed ₹","kind":"money"},{"name":"variable","label":"Variable ₹","kind":"money"},{"name":"fiscalYear","label":"Fiscal year","kind":"pick","options":["2026-27"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const acttypeSpec: EntitySpec = {"activity":{"label":"Activity","required":true,"enum":["MCH-PR Press machine hr","MCH-WL Weld machine hr","MCH-CN CNC machine hr","LAB Labour hr","SET Setup hr"]},"costCentre":{"label":"Cost centre","required":true},"plannedQtyHrs":{"label":"Planned qty hrs","type":"number","min":0},"plannedRate":{"label":"Planned rate ₹","type":"money","min":0},"fixed":{"label":"Fixed ₹","type":"money","min":0},"variable":{"label":"Variable ₹","type":"money","min":0},"fiscalYear":{"label":"Fiscal year","enum":["2026-27"]},"status":{"label":"Status","enum":["Active"]}}

export const acttypeRules: RuleSpec[] = [{"origin":"CO01A02-01","id":"ACTTYPE-KEY","cls":"numbering","kind":"unique","title":"Activity is the key","logic":"Entered by user, must be unique","fields":["activity"]},{"origin":"CO01A02-01","id":"ACTTYPE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CO01A02-01","id":"ACTTYPE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"CO01A02-01","id":"ACTTYPE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CO01A02-01","id":"ACTTYPE-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Cost centres"},{"origin":"CO01A02-01","id":"ACTTYPE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Costing"},{"origin":"CO01A02-01","id":"ACTTYPE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CO01A02-01","id":"ACTTYPE-REF-costCentre","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"costCentre","ref":"cc","title":"Cost centre must exist","logic":"Cost centre must exist in Cost centres; referenced records cannot be deleted"},{"origin":"CO01A02-01","id":"ACTTYPE-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["activity"],"title":"Unique Activity","logic":"Duplicate keys are rejected"}]

export const acttypeRows: ActivityTypesAndPlannedRate[] = [
  {"activity":"MCH-CN CNC machine hr","costCentre":"1100","plannedQtyHrs":2596,"plannedRate":1018,"fixed":4453407.5,"variable":2646613,"fiscalYear":"2026-27","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-22","changedOn":"2026-12-13"},
  {"activity":"MCH-PR Press machine hr","costCentre":"2900","plannedQtyHrs":6306,"plannedRate":2070,"fixed":850952.5,"variable":3907837.5,"fiscalYear":"2026-27","status":"Active","createdBy":"A. Verma","createdOn":"2026-12-06","changedOn":"2026-12-10"},
  {"activity":"SET Setup hr","costCentre":"1700","plannedQtyHrs":5770,"plannedRate":265,"fixed":1925367,"variable":716489,"fiscalYear":"2026-27","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-24","changedOn":"2026-11-22"},
  {"activity":"MCH-PR Press machine hr","costCentre":"2900","plannedQtyHrs":7256,"plannedRate":197,"fixed":1066564,"variable":3324496,"fiscalYear":"2026-27","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-06","changedOn":"2026-12-12"},
  {"activity":"SET Setup hr","costCentre":"2100","plannedQtyHrs":7146,"plannedRate":1465,"fixed":1549644.5,"variable":1458609.5,"fiscalYear":"2026-27","status":"Active","createdBy":"N. Gupta","createdOn":"2026-11-20","changedOn":"2026-11-27"},
  {"activity":"MCH-CN CNC machine hr","costCentre":"1900","plannedQtyHrs":7575,"plannedRate":1366.5,"fixed":549231,"variable":1769271.5,"fiscalYear":"2026-27","status":"Active","createdBy":"D. Singh","createdOn":"2026-11-27","changedOn":"2026-12-01"},
  {"activity":"MCH-WL Weld machine hr","costCentre":"1700","plannedQtyHrs":8262,"plannedRate":519,"fixed":3255118,"variable":3845388,"fiscalYear":"2026-27","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-13","changedOn":"2026-11-15"},
  {"activity":"LAB Labour hr","costCentre":"1400","plannedQtyHrs":8050,"plannedRate":2197,"fixed":3313085,"variable":2455679,"fiscalYear":"2026-27","status":"Active","createdBy":"K. Reddy","createdOn":"2026-09-25","changedOn":"2026-12-03"},
  {"activity":"SET Setup hr","costCentre":"1700","plannedQtyHrs":3227,"plannedRate":399.5,"fixed":1527928,"variable":2903952.5,"fiscalYear":"2026-27","status":"Active","createdBy":"D. Singh","createdOn":"2026-09-06","changedOn":"2026-11-23"},
  {"activity":"MCH-CN CNC machine hr","costCentre":"1400","plannedQtyHrs":7034,"plannedRate":903.5,"fixed":3693344,"variable":2747162,"fiscalYear":"2026-27","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-17","changedOn":"2026-11-15"},
  {"activity":"MCH-PR Press machine hr","costCentre":"1400","plannedQtyHrs":3954,"plannedRate":421,"fixed":1684217,"variable":2729081.5,"fiscalYear":"2026-27","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-27","changedOn":"2026-11-19"},
  {"activity":"MCH-CN CNC machine hr","costCentre":"2100","plannedQtyHrs":4148,"plannedRate":532,"fixed":1727027.5,"variable":2154303.5,"fiscalYear":"2026-27","status":"Active","createdBy":"P. Iyer","createdOn":"2026-11-16","changedOn":"2026-11-27"},
  {"activity":"MCH-CN CNC machine hr","costCentre":"2100","plannedQtyHrs":8872,"plannedRate":1692,"fixed":1096079.5,"variable":1246229.5,"fiscalYear":"2026-27","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-12-03","changedOn":"2026-11-15"},
  {"activity":"LAB Labour hr","costCentre":"1100","plannedQtyHrs":8834,"plannedRate":1480.5,"fixed":561556,"variable":3000272,"fiscalYear":"2026-27","status":"Active","createdBy":"H. Mehta","createdOn":"2026-10-16","changedOn":"2026-12-05"},
  {"activity":"SET Setup hr","costCentre":"1600","plannedQtyHrs":4956,"plannedRate":1436,"fixed":2643370,"variable":2951807,"fiscalYear":"2026-27","status":"Active","createdBy":"N. Gupta","createdOn":"2026-08-20","changedOn":"2026-11-24"}
]
