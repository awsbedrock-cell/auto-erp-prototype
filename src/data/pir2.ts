// Entity: Planned independent requirements — PP02 - Demand and Planning. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface PlannedIndependentRequirement {
  material: string
  month: string
  forecastQty: number
  source: string
  version: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const pir2Meta: EntityMeta = {"key":"pir2","file":"pir2","type":"PlannedIndependentRequirement","title":"Planned independent requirements","module":"PP","area":"PP02 - Demand and Planning","idField":"material","master":false,"report":true,"transactional":false,"origins":["PP02A01-01"],"fields":[{"name":"material","label":"Material","kind":"ref","ref":"mat"},{"name":"month","label":"Month","kind":"pick","options":["Dec-26","Jan-27","Feb-27","Mar-27"]},{"name":"forecastQty","label":"Forecast qty","kind":"qty"},{"name":"source","label":"Source","kind":"pick","options":["OEM forecast (LAB)","Sales plan","Aftermarket forecast"]},{"name":"version","label":"Version","kind":"pick","options":["00 Active","01 Draft"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const pir2Spec: EntitySpec = {"material":{"label":"Material","required":true},"month":{"label":"Month","enum":["Dec-26","Jan-27","Feb-27","Mar-27"]},"forecastQty":{"label":"Forecast qty","type":"number","min":0},"source":{"label":"Source","enum":["OEM forecast (LAB)","Sales plan","Aftermarket forecast"]},"version":{"label":"Version","enum":["00 Active","01 Draft"]},"status":{"label":"Status","enum":["Active"]}}

export const pir2Rules: RuleSpec[] = [{"origin":"PP02A01-01","id":"PIR2-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PP02A01-01","id":"PIR2-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"PP02A01-01","id":"PIR2-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PP02A01-01","id":"PIR2-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PP02A01-01","id":"PIR2-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Material master"},{"origin":"PP02A01-01","id":"PIR2-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PP02A01-01","id":"PIR2-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: PPC"},{"origin":"PP02A01-01","id":"PIR2-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PP02A01-01","id":"PIR2-REF-material","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"material","ref":"mat","title":"Material must exist","logic":"Material must exist in Material master; referenced records cannot be deleted"}]

export const pir2Rows: PlannedIndependentRequirement[] = [
  {"material":"RM-HR30","month":"Mar-27","forecastQty":9040,"source":"OEM forecast (LAB)","version":"01 Draft","status":"Active","createdBy":"H. Mehta","createdOn":"2026-08-30","changedOn":"2026-11-29"},
  {"material":"HNG-5502","month":"Dec-26","forecastQty":30770,"source":"Aftermarket forecast","version":"01 Draft","status":"Active","createdBy":"D. Singh","createdOn":"2026-10-23","changedOn":"2026-12-08"},
  {"material":"BLK-1023","month":"Feb-27","forecastQty":38042,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-01","changedOn":"2026-12-13"},
  {"material":"CN-ED01","month":"Mar-27","forecastQty":30187,"source":"Aftermarket forecast","version":"01 Draft","status":"Active","createdBy":"K. Reddy","createdOn":"2026-11-05","changedOn":"2026-11-27"},
  {"material":"HNG-5502","month":"Feb-27","forecastQty":36790,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-06","changedOn":"2026-11-15"},
  {"material":"HNG-5502","month":"Dec-26","forecastQty":9889,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-12","changedOn":"2026-12-10"},
  {"material":"BRK-7203","month":"Dec-26","forecastQty":24315,"source":"Sales plan","version":"01 Draft","status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-19","changedOn":"2026-12-01"},
  {"material":"BRK-1024","month":"Dec-26","forecastQty":34820,"source":"Sales plan","version":"01 Draft","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-08-27","changedOn":"2026-11-16"},
  {"material":"MNT-8104","month":"Mar-27","forecastQty":36721,"source":"OEM forecast (LAB)","version":"01 Draft","status":"Active","createdBy":"N. Gupta","createdOn":"2026-09-29","changedOn":"2026-12-09"},
  {"material":"RM-HR25","month":"Jan-27","forecastQty":3324,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"R. Sharma","createdOn":"2026-12-03","changedOn":"2026-12-09"},
  {"material":"BLK-1023","month":"Feb-27","forecastQty":7426,"source":"Sales plan","version":"00 Active","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-16","changedOn":"2026-12-10"},
  {"material":"SP-HSK4","month":"Mar-27","forecastQty":6692,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"A. Verma","createdOn":"2026-08-28","changedOn":"2026-12-08"},
  {"material":"BRK-2101","month":"Dec-26","forecastQty":21836,"source":"Sales plan","version":"01 Draft","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-16","changedOn":"2026-11-23"},
  {"material":"SP-PRX1","month":"Mar-27","forecastQty":22525,"source":"Sales plan","version":"00 Active","status":"Active","createdBy":"V. Patil","createdOn":"2026-09-26","changedOn":"2026-12-02"},
  {"material":"BRK-1024","month":"Jan-27","forecastQty":16646,"source":"Sales plan","version":"00 Active","status":"Active","createdBy":"M. Joshi","createdOn":"2026-12-11","changedOn":"2026-12-08"},
  {"material":"RM-GI08","month":"Jan-27","forecastQty":7221,"source":"Aftermarket forecast","version":"01 Draft","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-20","changedOn":"2026-12-12"},
  {"material":"RM-CR16","month":"Feb-27","forecastQty":7598,"source":"Aftermarket forecast","version":"01 Draft","status":"Active","createdBy":"T. Nair","createdOn":"2026-11-24","changedOn":"2026-11-26"},
  {"material":"BRK-1023","month":"Feb-27","forecastQty":39963,"source":"Aftermarket forecast","version":"00 Active","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-24","changedOn":"2026-12-04"},
  {"material":"CRM-3301","month":"Jan-27","forecastQty":9082,"source":"Sales plan","version":"00 Active","status":"Active","createdBy":"T. Nair","createdOn":"2026-11-12","changedOn":"2026-11-23"},
  {"material":"BLK-1023","month":"Jan-27","forecastQty":19666,"source":"Sales plan","version":"00 Active","status":"Active","createdBy":"A. Verma","createdOn":"2026-11-26","changedOn":"2026-11-14"},
  {"material":"RM-HR30","month":"Feb-27","forecastQty":27615,"source":"Aftermarket forecast","version":"00 Active","status":"Active","createdBy":"A. Verma","createdOn":"2026-11-20","changedOn":"2026-12-09"},
  {"material":"PK-VCI","month":"Jan-27","forecastQty":2051,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-05","changedOn":"2026-12-09"},
  {"material":"RM-ALC1","month":"Mar-27","forecastQty":26245,"source":"Sales plan","version":"01 Draft","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-11-03","changedOn":"2026-11-14"},
  {"material":"PNL-6101","month":"Feb-27","forecastQty":7713,"source":"Aftermarket forecast","version":"00 Active","status":"Active","createdBy":"V. Patil","createdOn":"2026-11-20","changedOn":"2026-11-30"},
  {"material":"RBK-1023","month":"Feb-27","forecastQty":22213,"source":"Aftermarket forecast","version":"01 Draft","status":"Active","createdBy":"N. Gupta","createdOn":"2026-11-09","changedOn":"2026-12-09"},
  {"material":"HNG-5502","month":"Jan-27","forecastQty":38356,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-24","changedOn":"2026-12-14"},
  {"material":"RM-HR25","month":"Jan-27","forecastQty":28460,"source":"Aftermarket forecast","version":"01 Draft","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-09-21","changedOn":"2026-11-27"},
  {"material":"RBK-1023","month":"Jan-27","forecastQty":38266,"source":"Sales plan","version":"00 Active","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-22","changedOn":"2026-11-23"},
  {"material":"RM-EN8R","month":"Dec-26","forecastQty":15824,"source":"OEM forecast (LAB)","version":"01 Draft","status":"Active","createdBy":"H. Mehta","createdOn":"2026-08-24","changedOn":"2026-11-24"},
  {"material":"SP-PRX1","month":"Jan-27","forecastQty":27185,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"N. Gupta","createdOn":"2026-09-27","changedOn":"2026-11-29"},
  {"material":"CRM-3301","month":"Mar-27","forecastQty":34048,"source":"Sales plan","version":"00 Active","status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-19","changedOn":"2026-12-03"},
  {"material":"PLT-9001","month":"Dec-26","forecastQty":26818,"source":"Aftermarket forecast","version":"01 Draft","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-09","changedOn":"2026-11-16"},
  {"material":"BO-WN10","month":"Jan-27","forecastQty":17169,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-20","changedOn":"2026-12-05"},
  {"material":"RM-ALC1","month":"Mar-27","forecastQty":30991,"source":"OEM forecast (LAB)","version":"00 Active","status":"Active","createdBy":"M. Joshi","createdOn":"2026-10-20","changedOn":"2026-11-16"},
  {"material":"SP-HSK4","month":"Dec-26","forecastQty":8721,"source":"Sales plan","version":"01 Draft","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-23","changedOn":"2026-12-04"},
  {"material":"BO-HB825","month":"Feb-27","forecastQty":6286,"source":"Aftermarket forecast","version":"01 Draft","status":"Active","createdBy":"K. Reddy","createdOn":"2026-12-11","changedOn":"2026-11-15"}
]
