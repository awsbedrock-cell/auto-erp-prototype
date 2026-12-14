// Entity: Measuring points and counters — PM01 - Maintenance Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface MeasuringPointsAndCounter {
  point: string
  equipment: string
  type: string
  lastReading: number
  limit: number
  readOn: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const mpointMeta: EntityMeta = {"key":"mpoint","file":"mpoint","type":"MeasuringPointsAndCounter","title":"Measuring points and counters","module":"PM","area":"PM01 - Maintenance Master Data","idField":"point","master":true,"report":false,"transactional":false,"origins":["PM01A01-05"],"fields":[{"name":"point","label":"Point","kind":"id","prefix":"MPT-"},{"name":"equipment","label":"Equipment","kind":"ref","ref":"eq"},{"name":"type","label":"Type","kind":"pick","options":["Stroke counter","Running hours","Oil temperature","Vibration mm/s"]},{"name":"lastReading","label":"Last reading","kind":"num"},{"name":"limit","label":"Limit","kind":"num"},{"name":"readOn","label":"Read on","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["OK","Warning"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const mpointSpec: EntitySpec = {"point":{"label":"Point","required":true},"equipment":{"label":"Equipment","required":true},"type":{"label":"Type","enum":["Stroke counter","Running hours","Oil temperature","Vibration mm/s"]},"lastReading":{"label":"Last reading","type":"number","min":0},"limit":{"label":"Limit","type":"number","min":0},"readOn":{"label":"Read on","type":"date"},"status":{"label":"Status","enum":["OK","Warning"]}}

export const mpointRules: RuleSpec[] = [{"origin":"PM01A01-05","id":"MPOINT-NUM","cls":"numbering","kind":"numbering","title":"Auto number Point","logic":"Next number = highest MPT-… + 1, gap-free","field":"point","prefix":"MPT-","start":100},{"origin":"PM01A01-05","id":"MPOINT-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PM01A01-05","id":"MPOINT-FLOW","cls":"status flow","kind":"flow","field":"status","states":["OK","Warning"],"title":"Status flow","logic":"OK → Warning"},{"origin":"PM01A01-05","id":"MPOINT-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PM01A01-05","id":"MPOINT-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Equipment"},{"origin":"PM01A01-05","id":"MPOINT-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Maintenance"},{"origin":"PM01A01-05","id":"MPOINT-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PM01A01-05","id":"MPOINT-REF-equipment","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"equipment","ref":"eq","title":"Equipment must exist","logic":"Equipment must exist in Equipment; referenced records cannot be deleted"},{"origin":"PM01A01-05","id":"MPOINT-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["point"],"title":"Unique Point","logic":"Duplicate keys are rejected"}]

export const mpointRows: MeasuringPointsAndCounter[] = [
  {"point":"MPT-101","equipment":"EQ10024","type":"Running hours","lastReading":19928,"limit":470665,"readOn":"2026-12-14","status":"OK","createdBy":"R. Sharma","createdOn":"2026-09-14","changedOn":"2026-11-28"},
  {"point":"MPT-102","equipment":"EQ10024","type":"Vibration mm/s","lastReading":371700,"limit":114076,"readOn":"2026-12-13","status":"Warning","createdBy":"T. Nair","createdOn":"2026-10-20","changedOn":"2026-11-27"},
  {"point":"MPT-103","equipment":"EQ10022","type":"Oil temperature","lastReading":377286,"limit":239186,"readOn":"2026-12-13","status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-11-23","changedOn":"2026-12-11"},
  {"point":"MPT-104","equipment":"EQ10016","type":"Vibration mm/s","lastReading":349230,"limit":516986,"readOn":"2026-12-12","status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-08-16","changedOn":"2026-12-04"},
  {"point":"MPT-105","equipment":"EQ10015","type":"Stroke counter","lastReading":112269,"limit":584601,"readOn":"2026-12-14","status":"OK","createdBy":"N. Gupta","createdOn":"2026-10-07","changedOn":"2026-11-23"},
  {"point":"MPT-106","equipment":"EQ10019","type":"Oil temperature","lastReading":68332,"limit":33125,"readOn":"2026-12-12","status":"OK","createdBy":"T. Nair","createdOn":"2026-11-29","changedOn":"2026-12-13"},
  {"point":"MPT-107","equipment":"EQ10014","type":"Oil temperature","lastReading":12638,"limit":574008,"readOn":"2026-12-13","status":"OK","createdBy":"R. Sharma","createdOn":"2026-09-12","changedOn":"2026-11-18"},
  {"point":"MPT-108","equipment":"EQ10019","type":"Vibration mm/s","lastReading":157318,"limit":404992,"readOn":"2026-12-11","status":"Warning","createdBy":"V. Patil","createdOn":"2026-11-20","changedOn":"2026-11-26"},
  {"point":"MPT-109","equipment":"EQ10002","type":"Running hours","lastReading":449798,"limit":10361,"readOn":"2026-12-11","status":"OK","createdBy":"D. Singh","createdOn":"2026-08-16","changedOn":"2026-12-10"},
  {"point":"MPT-110","equipment":"EQ10017","type":"Stroke counter","lastReading":206457,"limit":119700,"readOn":"2026-12-13","status":"Warning","createdBy":"D. Singh","createdOn":"2026-08-28","changedOn":"2026-12-11"},
  {"point":"MPT-111","equipment":"EQ10011","type":"Stroke counter","lastReading":446633,"limit":186917,"readOn":"2026-12-12","status":"OK","createdBy":"H. Mehta","createdOn":"2026-09-04","changedOn":"2026-11-26"},
  {"point":"MPT-112","equipment":"EQ10001","type":"Vibration mm/s","lastReading":394635,"limit":360201,"readOn":"2026-12-14","status":"OK","createdBy":"K. Reddy","createdOn":"2026-09-26","changedOn":"2026-11-15"},
  {"point":"MPT-113","equipment":"EQ10012","type":"Oil temperature","lastReading":220435,"limit":428804,"readOn":"2026-12-14","status":"OK","createdBy":"K. Reddy","createdOn":"2026-10-17","changedOn":"2026-11-15"},
  {"point":"MPT-114","equipment":"EQ10015","type":"Vibration mm/s","lastReading":341293,"limit":92528,"readOn":"2026-12-12","status":"Warning","createdBy":"V. Patil","createdOn":"2026-09-16","changedOn":"2026-11-28"},
  {"point":"MPT-115","equipment":"EQ10024","type":"Vibration mm/s","lastReading":379838,"limit":150523,"readOn":"2026-12-13","status":"Warning","createdBy":"J. Bhatia","createdOn":"2026-11-04","changedOn":"2026-11-24"},
  {"point":"MPT-116","equipment":"EQ10008","type":"Stroke counter","lastReading":138961,"limit":286304,"readOn":"2026-12-12","status":"OK","createdBy":"P. Iyer","createdOn":"2026-10-29","changedOn":"2026-11-28"},
  {"point":"MPT-117","equipment":"EQ10016","type":"Oil temperature","lastReading":468289,"limit":140471,"readOn":"2026-12-14","status":"OK","createdBy":"A. Verma","createdOn":"2026-09-17","changedOn":"2026-11-22"},
  {"point":"MPT-118","equipment":"EQ10017","type":"Oil temperature","lastReading":101467,"limit":240285,"readOn":"2026-12-11","status":"OK","createdBy":"D. Singh","createdOn":"2026-09-28","changedOn":"2026-11-19"},
  {"point":"MPT-119","equipment":"EQ10009","type":"Running hours","lastReading":341945,"limit":536684,"readOn":"2026-12-14","status":"Warning","createdBy":"R. Sharma","createdOn":"2026-11-25","changedOn":"2026-12-02"},
  {"point":"MPT-120","equipment":"EQ10021","type":"Vibration mm/s","lastReading":100254,"limit":487076,"readOn":"2026-12-12","status":"OK","createdBy":"N. Gupta","createdOn":"2026-10-22","changedOn":"2026-11-26"}
]
