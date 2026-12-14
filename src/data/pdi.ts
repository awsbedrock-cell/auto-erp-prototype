// Entity: PDI reports — QM05 - Final Inspection and Dispatch. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface PdiReport {
  pdiNo: string
  delivery: string
  material: string
  batch: string
  sample: number
  result: string
  inspector: string
  date: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const pdiMeta: EntityMeta = {"key":"pdi","file":"pdi","type":"PdiReport","title":"PDI reports","module":"QM","area":"QM05 - Final Inspection and Dispatch","idField":"pdiNo","master":false,"report":true,"transactional":false,"origins":["QM05A01-02"],"fields":[{"name":"pdiNo","label":"PDI no","kind":"id","prefix":"PDI-"},{"name":"delivery","label":"Delivery","kind":"text"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"batch","label":"Batch","kind":"text"},{"name":"sample","label":"Sample","kind":"qty"},{"name":"result","label":"Result","kind":"pick","options":["Pass","Fail"]},{"name":"inspector","label":"Inspector","kind":"person"},{"name":"date","label":"Date","kind":"date"},{"name":"status","label":"Status","kind":"st","options":["Pass","Fail","Pending"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const pdiSpec: EntitySpec = {"pdiNo":{"label":"PDI no","required":true},"delivery":{"label":"Delivery"},"material":{"label":"Material","required":true},"batch":{"label":"Batch"},"sample":{"label":"Sample","type":"number","min":0},"result":{"label":"Result","enum":["Pass","Fail"]},"inspector":{"label":"Inspector"},"date":{"label":"Date","type":"date"},"status":{"label":"Status","enum":["Pass","Fail","Pending"]}}

export const pdiRules: RuleSpec[] = [{"origin":"QM05A01-02","id":"PDI-NUM","cls":"numbering","kind":"numbering","title":"Auto number PDI no","logic":"Next number = highest PDI-… + 1, gap-free","field":"pdiNo","prefix":"PDI-","start":44000},{"origin":"QM05A01-02","id":"PDI-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM05A01-02","id":"PDI-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Pass","Fail","Pending"],"title":"Status flow","logic":"Pass → Fail → Pending"},{"origin":"QM05A01-02","id":"PDI-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM05A01-02","id":"PDI-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"QM05A01-02","id":"PDI-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"QM05A01-02","id":"PDI-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"QM05A01-02","id":"PDI-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: QC Inspector"},{"origin":"QM05A01-02","id":"PDI-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"QM05A01-02","id":"PDI-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"},{"origin":"QM05A01-02","id":"PDI-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["pdiNo"],"title":"Unique PDI no","logic":"Duplicate keys are rejected"}]

export const pdiRows: PdiReport[] = [
  {"pdiNo":"PDI-44109","delivery":"DLV800456","material":"SHF-2201","batch":"B2612038","sample":13,"result":"Pass","inspector":"V. Patil","date":"2026-12-14","status":"Pass","createdBy":"P. Iyer","createdOn":"2026-08-21","changedOn":"2026-12-04"},
  {"pdiNo":"PDI-44108","delivery":"DLV800455","material":"PLT-9001","batch":"B2612089","sample":13,"result":"Pass","inspector":"T. Nair","date":"2026-12-14","status":"Pass","createdBy":"N. Gupta","createdOn":"2026-09-26","changedOn":"2026-12-10"},
  {"pdiNo":"PDI-44107","delivery":"DLV800454","material":"BRK-7203","batch":"B2612014","sample":13,"result":"Fail","inspector":"R. Sharma","date":"2026-12-14","status":"Fail","createdBy":"P. Iyer","createdOn":"2026-08-26","changedOn":"2026-12-14"},
  {"pdiNo":"PDI-44106","delivery":"DLV800453","material":"PNL-6101","batch":"B2612082","sample":0,"result":"Pass","inspector":"P. Iyer","date":"2026-12-14","status":"Pending","createdBy":"V. Patil","createdOn":"2026-10-02","changedOn":"2026-11-22"},
  {"pdiNo":"PDI-44105","delivery":"DLV800452","material":"HNG-5502","batch":"B2612010","sample":13,"result":"Pass","inspector":"R. Sharma","date":"2026-12-14","status":"Pass","createdBy":"P. Iyer","createdOn":"2026-08-23","changedOn":"2026-11-26"},
  {"pdiNo":"PDI-44104","delivery":"DLV800451","material":"CRM-3301","batch":"B2612016","sample":13,"result":"Pass","inspector":"M. Joshi","date":"2026-12-14","status":"Pass","createdBy":"R. Sharma","createdOn":"2026-11-21","changedOn":"2026-12-01"},
  {"pdiNo":"PDI-44103","delivery":"DLV800450","material":"BRK-2101","batch":"B2612024","sample":13,"result":"Pass","inspector":"V. Patil","date":"2026-12-14","status":"Pass","createdBy":"T. Nair","createdOn":"2026-11-18","changedOn":"2026-11-15"},
  {"pdiNo":"PDI-44102","delivery":"DLV800449","material":"BRK-1024","batch":"B2612095","sample":0,"result":"Pass","inspector":"V. Patil","date":"2026-12-14","status":"Pending","createdBy":"S. Kulkarni","createdOn":"2026-12-04","changedOn":"2026-12-14"},
  {"pdiNo":"PDI-44101","delivery":"DLV800448","material":"BRK-1023","batch":"B2612056","sample":13,"result":"Pass","inspector":"S. Kulkarni","date":"2026-12-14","status":"Pass","createdBy":"V. Patil","createdOn":"2026-09-30","changedOn":"2026-11-24"}
]
