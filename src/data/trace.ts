// Entity: Batch where-used — PP05 - Shop Floor Performance. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface BatchWhereUsed {
  batch: string
  material: string
  usedInOrder: string
  producedBatch: string
  deliveredTo: string
  invoice: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const traceMeta: EntityMeta = {"key":"trace","file":"trace","type":"BatchWhereUsed","title":"Batch where-used","module":"PP","area":"PP05 - Shop Floor Performance","idField":"batch","master":false,"report":true,"transactional":false,"origins":[],"fields":[{"name":"batch","label":"Batch","kind":"text"},{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"usedInOrder","label":"Used in order","kind":"doc"},{"name":"producedBatch","label":"Produced batch","kind":"doc"},{"name":"deliveredTo","label":"Delivered to","kind":"ref","ref":"cust"},{"name":"invoice","label":"Invoice","kind":"doc"},{"name":"status","label":"Status","kind":"st","options":["Traced"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const traceSpec: EntitySpec = {"batch":{"label":"Batch","required":true},"material":{"label":"Material"},"usedInOrder":{"label":"Used in order"},"producedBatch":{"label":"Produced batch"},"deliveredTo":{"label":"Delivered to"},"invoice":{"label":"Invoice"},"status":{"label":"Status","enum":["Traced"]}}

export const traceRules: RuleSpec[] = [{"origin":"","id":"TRACE-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"TRACE-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Traced"],"title":"Status flow","logic":"Traced"},{"origin":"","id":"TRACE-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"TRACE-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"","id":"TRACE-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master, Customers (BP)"},{"origin":"","id":"TRACE-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"","id":"TRACE-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"TRACE-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"TRACE-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"},{"origin":"","id":"TRACE-REF-deliveredTo","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"deliveredTo","ref":"cust","title":"Delivered to must exist","logic":"Delivered to must exist in Customers (BP); referenced records cannot be deleted"}]

export const traceRows: BatchWhereUsed[] = [
  {"batch":"General","material":"RM-HR30","usedInOrder":"PRD49721","producedBatch":"B87711","deliveredTo":"C10003","invoice":"INV96615","status":"Traced","createdBy":"J. Bhatia","createdOn":"2026-10-22","changedOn":"2026-11-21"},
  {"batch":"General","material":"BRK-1023","usedInOrder":"PRD19881","producedBatch":"B15153","deliveredTo":"C10001","invoice":"INV23897","status":"Traced","createdBy":"P. Iyer","createdOn":"2026-10-28","changedOn":"2026-12-10"},
  {"batch":"Standard","material":"CRM-3301","usedInOrder":"PRD16565","producedBatch":"B23052","deliveredTo":"C10013","invoice":"INV95234","status":"Traced","createdBy":"R. Sharma","createdOn":"2026-08-19","changedOn":"2026-12-09"},
  {"batch":"General","material":"BRK-1024","usedInOrder":"PRD88737","producedBatch":"B72648","deliveredTo":"C10013","invoice":"INV75759","status":"Traced","createdBy":"M. Joshi","createdOn":"2026-09-18","changedOn":"2026-11-25"},
  {"batch":"General","material":"BLK-1023","usedInOrder":"PRD63478","producedBatch":"B90287","deliveredTo":"C10010","invoice":"INV70263","status":"Traced","createdBy":"H. Mehta","createdOn":"2026-08-22","changedOn":"2026-11-22"},
  {"batch":"Regular","material":"CN-MIG12","usedInOrder":"PRD60856","producedBatch":"B90619","deliveredTo":"C10009","invoice":"INV35953","status":"Traced","createdBy":"S. Kulkarni","createdOn":"2026-11-17","changedOn":"2026-12-06"},
  {"batch":"Standard","material":"PLT-9001","usedInOrder":"PRD83212","producedBatch":"B83164","deliveredTo":"C10004","invoice":"INV11268","status":"Traced","createdBy":"S. Kulkarni","createdOn":"2026-12-12","changedOn":"2026-12-01"},
  {"batch":"Regular","material":"BO-HB825","usedInOrder":"PRD84716","producedBatch":"B21219","deliveredTo":"C10003","invoice":"INV61955","status":"Traced","createdBy":"S. Kulkarni","createdOn":"2026-10-11","changedOn":"2026-12-07"},
  {"batch":"General","material":"SEAT-4410","usedInOrder":"PRD68584","producedBatch":"B42228","deliveredTo":"C10001","invoice":"INV43409","status":"Traced","createdBy":"K. Reddy","createdOn":"2026-10-30","changedOn":"2026-12-04"},
  {"batch":"General","material":"CRM-3301","usedInOrder":"PRD30693","producedBatch":"B36049","deliveredTo":"C10005","invoice":"INV39682","status":"Traced","createdBy":"T. Nair","createdOn":"2026-10-04","changedOn":"2026-12-04"},
  {"batch":"Regular","material":"PK-VCI","usedInOrder":"PRD78694","producedBatch":"B88992","deliveredTo":"C10011","invoice":"INV18639","status":"Traced","createdBy":"N. Gupta","createdOn":"2026-11-14","changedOn":"2026-11-17"},
  {"batch":"Regular","material":"BLK-1023","usedInOrder":"PRD53304","producedBatch":"B70410","deliveredTo":"C10003","invoice":"INV15360","status":"Traced","createdBy":"R. Sharma","createdOn":"2026-11-03","changedOn":"2026-11-29"},
  {"batch":"Regular","material":"BLK-1023","usedInOrder":"PRD62937","producedBatch":"B43014","deliveredTo":"C10009","invoice":"INV42870","status":"Traced","createdBy":"S. Kulkarni","createdOn":"2026-10-05","changedOn":"2026-11-21"},
  {"batch":"Regular","material":"BO-WN10","usedInOrder":"PRD82165","producedBatch":"B30830","deliveredTo":"C10010","invoice":"INV51555","status":"Traced","createdBy":"H. Mehta","createdOn":"2026-11-17","changedOn":"2026-11-18"},
  {"batch":"Regular","material":"SHF-2201","usedInOrder":"PRD76524","producedBatch":"B95504","deliveredTo":"C10007","invoice":"INV13073","status":"Traced","createdBy":"T. Nair","createdOn":"2026-08-27","changedOn":"2026-11-24"},
  {"batch":"General","material":"RM-ALC1","usedInOrder":"PRD51714","producedBatch":"B11894","deliveredTo":"C10008","invoice":"INV57416","status":"Traced","createdBy":"N. Gupta","createdOn":"2026-12-08","changedOn":"2026-12-05"},
  {"batch":"General","material":"RM-ALC1","usedInOrder":"PRD62071","producedBatch":"B17136","deliveredTo":"C10002","invoice":"INV27423","status":"Traced","createdBy":"H. Mehta","createdOn":"2026-11-12","changedOn":"2026-11-16"},
  {"batch":"Standard","material":"SP-HSK4","usedInOrder":"PRD30299","producedBatch":"B89801","deliveredTo":"C10008","invoice":"INV70581","status":"Traced","createdBy":"M. Joshi","createdOn":"2026-09-10","changedOn":"2026-11-20"},
  {"batch":"Regular","material":"PK-BIN64","usedInOrder":"PRD51111","producedBatch":"B55891","deliveredTo":"C10012","invoice":"INV30735","status":"Traced","createdBy":"P. Iyer","createdOn":"2026-10-27","changedOn":"2026-11-24"},
  {"batch":"Regular","material":"RM-CR16","usedInOrder":"PRD87525","producedBatch":"B29179","deliveredTo":"C10007","invoice":"INV61498","status":"Traced","createdBy":"R. Sharma","createdOn":"2026-08-19","changedOn":"2026-12-14"}
]
