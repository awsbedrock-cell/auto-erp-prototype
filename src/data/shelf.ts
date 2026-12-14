// Entity: Shelf life / FIFO — MM06 - Inventory Management. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ShelfLifeFIFO {
  material: string
  batch: string
  expiry: string
  daysLeft: number
  qty: number
  fifoNext: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const shelfMeta: EntityMeta = {"key":"shelf","file":"shelf","type":"ShelfLifeFIFO","title":"Shelf life / FIFO","module":"MM","area":"MM06 - Inventory Management","idField":"material","master":false,"report":true,"transactional":false,"origins":["MM06D01-03"],"fields":[{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"batch","label":"Batch","kind":"doc"},{"name":"expiry","label":"Expiry","kind":"date"},{"name":"daysLeft","label":"Days left","kind":"num"},{"name":"qty","label":"Qty","kind":"qty"},{"name":"fifoNext","label":"FIFO next","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["OK","Expiring","Expired"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const shelfSpec: EntitySpec = {"material":{"label":"Material","required":true},"batch":{"label":"Batch"},"expiry":{"label":"Expiry","type":"date"},"daysLeft":{"label":"Days left","type":"number","min":0},"qty":{"label":"Qty","type":"number","min":0},"fifoNext":{"label":"FIFO next","enum":["Yes","No"]},"status":{"label":"Status","enum":["OK","Expiring","Expired"]}}

export const shelfRules: RuleSpec[] = [{"origin":"MM06D01-03","id":"R-MM-20","cls":"time-based jobs","kind":"policy","title":"FIFO and shelf life","logic":"Issue proposes oldest batch first; expired batch is blocked from issue."},{"origin":"MM06D01-03","id":"SHELF-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"MM06D01-03","id":"SHELF-FLOW","cls":"status flow","kind":"flow","field":"status","states":["OK","Expiring","Expired"],"title":"Status flow","logic":"OK → Expiring → Expired"},{"origin":"MM06D01-03","id":"SHELF-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"MM06D01-03","id":"SHELF-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"MM06D01-03","id":"SHELF-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"MM06D01-03","id":"SHELF-DUE-expiry","cls":"time-based jobs","kind":"flag","check":"overdue","field":"expiry","title":"Expiry passed","logic":"Open record with Expiry before today is flagged (nightly job)"},{"origin":"MM06D01-03","id":"SHELF-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"MM06D01-03","id":"SHELF-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Stores"},{"origin":"MM06D01-03","id":"SHELF-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"MM06D01-03","id":"SHELF-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"}]

export const shelfRows: ShelfLifeFIFO[] = [
  {"material":"RM-HR30","batch":"B23541","expiry":"2027-05-12","daysLeft":157,"qty":504,"fifoNext":"Yes","status":"OK","createdBy":"R. Sharma","createdOn":"2026-10-31","changedOn":"2026-11-23"},
  {"material":"PK-VCI","batch":"B75519","expiry":"2027-03-15","daysLeft":63,"qty":412,"fifoNext":"No","status":"OK","createdBy":"M. Joshi","createdOn":"2026-10-29","changedOn":"2026-12-07"},
  {"material":"RM-HR25","batch":"B93799","expiry":"2027-03-05","daysLeft":43,"qty":348,"fifoNext":"No","status":"OK","createdBy":"N. Gupta","createdOn":"2026-11-18","changedOn":"2026-11-27"},
  {"material":"RBK-1023","batch":"B35526","expiry":"2027-03-06","daysLeft":134,"qty":659,"fifoNext":"No","status":"Expiring","createdBy":"M. Joshi","createdOn":"2026-11-25","changedOn":"2026-11-28"},
  {"material":"BO-RB12","batch":"B86771","expiry":"2027-04-23","daysLeft":184,"qty":661,"fifoNext":"No","status":"OK","createdBy":"R. Sharma","createdOn":"2026-10-03","changedOn":"2026-11-26"},
  {"material":"BO-RB12","batch":"B97330","expiry":"2026-12-09","daysLeft":35,"qty":265,"fifoNext":"No","status":"OK","createdBy":"R. Sharma","createdOn":"2026-12-01","changedOn":"2026-12-05"},
  {"material":"BO-WN10","batch":"B60937","expiry":"2027-05-24","daysLeft":22,"qty":660,"fifoNext":"Yes","status":"Expired","createdBy":"S. Kulkarni","createdOn":"2026-10-29","changedOn":"2026-12-07"},
  {"material":"RM-CR12","batch":"B99547","expiry":"2027-03-13","daysLeft":113,"qty":743,"fifoNext":"No","status":"OK","createdBy":"P. Iyer","createdOn":"2026-10-25","changedOn":"2026-11-28"},
  {"material":"SP-PRX1","batch":"B44571","expiry":"2027-06-23","daysLeft":82,"qty":138,"fifoNext":"No","status":"OK","createdBy":"K. Reddy","createdOn":"2026-10-02","changedOn":"2026-11-17"},
  {"material":"PK-BIN64","batch":"B48389","expiry":"2027-05-17","daysLeft":68,"qty":288,"fifoNext":"Yes","status":"OK","createdBy":"N. Gupta","createdOn":"2026-08-25","changedOn":"2026-12-03"},
  {"material":"RBK-1023","batch":"B53283","expiry":"2027-04-05","daysLeft":91,"qty":427,"fifoNext":"No","status":"OK","createdBy":"M. Joshi","createdOn":"2026-09-27","changedOn":"2026-12-02"},
  {"material":"BO-WN08","batch":"B97787","expiry":"2027-03-24","daysLeft":182,"qty":314,"fifoNext":"No","status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-10-12","changedOn":"2026-11-18"},
  {"material":"BO-RB12","batch":"B62839","expiry":"2027-04-26","daysLeft":48,"qty":330,"fifoNext":"No","status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-09-12","changedOn":"2026-12-12"},
  {"material":"RM-HR30","batch":"B16131","expiry":"2027-04-19","daysLeft":191,"qty":196,"fifoNext":"Yes","status":"OK","createdBy":"T. Nair","createdOn":"2026-09-08","changedOn":"2026-12-12"}
]
