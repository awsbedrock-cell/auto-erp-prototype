// Entity: Cost per piece and conversion cost — CO06 - Margin Analysis. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CostPerPieceAndConversionCost {
  material: string
  month: string
  materialAmount: number
  conversion: number
  std: number
  actual: number
  actualVsStd: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const cppMeta: EntityMeta = {"key":"cpp","file":"cpp","type":"CostPerPieceAndConversionCost","title":"Cost per piece and conversion cost","module":"CO","area":"CO06 - Margin Analysis","idField":"material","master":false,"report":false,"transactional":false,"origins":["CO06A01-02"],"fields":[{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"month","label":"Month","kind":"pick","options":["Oct-26","Nov-26"]},{"name":"materialAmount","label":"Material ₹","kind":"money"},{"name":"conversion","label":"Conversion ₹","kind":"money"},{"name":"std","label":"Std ₹","kind":"money"},{"name":"actual","label":"Actual ₹","kind":"money"},{"name":"actualVsStd","label":"Actual vs std %","kind":"pct"},{"name":"status","label":"Status","kind":"st","options":["Final"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const cppSpec: EntitySpec = {"material":{"label":"Material","required":true},"month":{"label":"Month","enum":["Oct-26","Nov-26"]},"materialAmount":{"label":"Material ₹","type":"money","min":0},"conversion":{"label":"Conversion ₹","type":"money","min":0},"std":{"label":"Std ₹","type":"money","min":0},"actual":{"label":"Actual ₹","type":"money","min":0},"actualVsStd":{"label":"Actual vs std %","type":"number","min":0,"max":100},"status":{"label":"Status","enum":["Final"]}}

export const cppRules: RuleSpec[] = [{"origin":"CO06A01-02","id":"CPP-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"CO06A01-02","id":"CPP-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Final"],"title":"Status flow","logic":"Final"},{"origin":"CO06A01-02","id":"CPP-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"CO06A01-02","id":"CPP-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"CO06A01-02","id":"CPP-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"CO06A01-02","id":"CPP-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"CO06A01-02","id":"CPP-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"CO06A01-02","id":"CPP-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Costing"},{"origin":"CO06A01-02","id":"CPP-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"CO06A01-02","id":"CPP-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"}]

export const cppRows: CostPerPieceAndConversionCost[] = [
  {"material":"BRK-1023","month":"Oct-26","materialAmount":250,"conversion":67.5,"std":576,"actual":521,"actualVsStd":103.5,"status":"Final","createdBy":"H. Mehta","createdOn":"2026-11-07","changedOn":"2026-11-17"},
  {"material":"BRK-1024","month":"Nov-26","materialAmount":390,"conversion":100,"std":525,"actual":287.5,"actualVsStd":106.2,"status":"Final","createdBy":"V. Patil","createdOn":"2026-10-14","changedOn":"2026-12-03"},
  {"material":"BRK-2101","month":"Oct-26","materialAmount":38.5,"conversion":129.5,"std":242.5,"actual":54.5,"actualVsStd":98,"status":"Final","createdBy":"V. Patil","createdOn":"2026-09-08","changedOn":"2026-11-18"},
  {"material":"CRM-3301","month":"Oct-26","materialAmount":299.5,"conversion":31,"std":327,"actual":347.5,"actualVsStd":99.8,"status":"Final","createdBy":"T. Nair","createdOn":"2026-11-06","changedOn":"2026-11-21"},
  {"material":"SEAT-4410","month":"Nov-26","materialAmount":64.5,"conversion":18,"std":406,"actual":507,"actualVsStd":99.3,"status":"Final","createdBy":"H. Mehta","createdOn":"2026-10-03","changedOn":"2026-12-02"},
  {"material":"HNG-5502","month":"Nov-26","materialAmount":330.5,"conversion":92,"std":482.5,"actual":367,"actualVsStd":103.9,"status":"Final","createdBy":"S. Kulkarni","createdOn":"2026-11-21","changedOn":"2026-11-16"},
  {"material":"PNL-6101","month":"Nov-26","materialAmount":249.5,"conversion":155,"std":634,"actual":531.5,"actualVsStd":98.1,"status":"Final","createdBy":"K. Reddy","createdOn":"2026-11-16","changedOn":"2026-12-14"},
  {"material":"BRK-7203","month":"Oct-26","materialAmount":445,"conversion":74,"std":284,"actual":320.5,"actualVsStd":105.9,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-10-06","changedOn":"2026-11-16"},
  {"material":"MNT-8104","month":"Oct-26","materialAmount":175.5,"conversion":62,"std":627,"actual":583.5,"actualVsStd":94.9,"status":"Final","createdBy":"M. Joshi","createdOn":"2026-08-29","changedOn":"2026-12-03"},
  {"material":"PLT-9001","month":"Nov-26","materialAmount":30.5,"conversion":7,"std":509,"actual":32.5,"actualVsStd":94.3,"status":"Final","createdBy":"N. Gupta","createdOn":"2026-08-30","changedOn":"2026-12-13"},
  {"material":"SHF-2201","month":"Nov-26","materialAmount":315,"conversion":131,"std":96,"actual":464,"actualVsStd":103.5,"status":"Final","createdBy":"N. Gupta","createdOn":"2026-11-07","changedOn":"2026-12-12"},
  {"material":"HSG-2305","month":"Oct-26","materialAmount":45,"conversion":13,"std":327,"actual":652,"actualVsStd":109.4,"status":"Final","createdBy":"V. Patil","createdOn":"2026-10-10","changedOn":"2026-12-10"},
  {"material":"BRK-1023","month":"Nov-26","materialAmount":174.5,"conversion":73,"std":431,"actual":214.5,"actualVsStd":108.4,"status":"Final","createdBy":"S. Kulkarni","createdOn":"2026-09-19","changedOn":"2026-11-14"},
  {"material":"BRK-1024","month":"Oct-26","materialAmount":432,"conversion":18.5,"std":458,"actual":347.5,"actualVsStd":105.2,"status":"Final","createdBy":"T. Nair","createdOn":"2026-12-02","changedOn":"2026-11-16"},
  {"material":"BRK-2101","month":"Nov-26","materialAmount":418,"conversion":53.5,"std":419.5,"actual":443,"actualVsStd":108.5,"status":"Final","createdBy":"P. Iyer","createdOn":"2026-08-23","changedOn":"2026-11-21"},
  {"material":"CRM-3301","month":"Nov-26","materialAmount":342.5,"conversion":63,"std":296.5,"actual":99,"actualVsStd":105,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-11-30","changedOn":"2026-12-01"},
  {"material":"SEAT-4410","month":"Oct-26","materialAmount":184.5,"conversion":176.5,"std":296,"actual":426.5,"actualVsStd":103.8,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-12-04","changedOn":"2026-11-19"},
  {"material":"HNG-5502","month":"Oct-26","materialAmount":132.5,"conversion":106.5,"std":327.5,"actual":229.5,"actualVsStd":106.1,"status":"Final","createdBy":"V. Patil","createdOn":"2026-11-12","changedOn":"2026-11-29"},
  {"material":"PNL-6101","month":"Nov-26","materialAmount":225,"conversion":116.5,"std":64.5,"actual":641,"actualVsStd":101.6,"status":"Final","createdBy":"S. Kulkarni","createdOn":"2026-10-22","changedOn":"2026-12-01"},
  {"material":"BRK-7203","month":"Oct-26","materialAmount":75,"conversion":72.5,"std":428.5,"actual":268,"actualVsStd":100.5,"status":"Final","createdBy":"K. Reddy","createdOn":"2026-11-22","changedOn":"2026-12-01"},
  {"material":"MNT-8104","month":"Oct-26","materialAmount":73,"conversion":31,"std":70,"actual":64,"actualVsStd":101.1,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-09-06","changedOn":"2026-12-03"},
  {"material":"PLT-9001","month":"Oct-26","materialAmount":110.5,"conversion":127,"std":418,"actual":167,"actualVsStd":107.4,"status":"Final","createdBy":"S. Kulkarni","createdOn":"2026-11-23","changedOn":"2026-11-22"},
  {"material":"SHF-2201","month":"Oct-26","materialAmount":123,"conversion":119,"std":526.5,"actual":668.5,"actualVsStd":95.1,"status":"Final","createdBy":"A. Verma","createdOn":"2026-09-24","changedOn":"2026-12-01"},
  {"material":"HSG-2305","month":"Oct-26","materialAmount":276.5,"conversion":47,"std":137.5,"actual":298.5,"actualVsStd":108,"status":"Final","createdBy":"V. Patil","createdOn":"2026-09-26","changedOn":"2026-11-30"}
]
