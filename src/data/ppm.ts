// Entity: Customer and supplier PPM — QM08 - Quality Reports. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface CustomerAndSupplierPPM {
  month: string
  partner: string
  type: string
  suppliedQty: number
  rejectedQty: number
  ppm: number
  targetPpm: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const ppmMeta: EntityMeta = {"key":"ppm","file":"ppm","type":"CustomerAndSupplierPPM","title":"Customer and supplier PPM","module":"QM","area":"QM08 - Quality Reports","idField":"month","master":false,"report":true,"transactional":false,"origins":["QM06A01-04","QM08A01-01"],"fields":[{"name":"month","label":"Month","kind":"pick","options":["Sep-26","Oct-26","Nov-26"]},{"name":"partner","label":"Partner","kind":"pick","options":["Maruti Suzuki","Tata Motors","M&M","Hyundai","Shree Ganesh Steel","Precision Fasteners","Ratan Electroplaters"]},{"name":"type","label":"Type","kind":"pick","options":["Customer","Supplier"]},{"name":"suppliedQty","label":"Supplied qty","kind":"qty"},{"name":"rejectedQty","label":"Rejected qty","kind":"qty"},{"name":"ppm","label":"PPM","kind":"qty"},{"name":"targetPpm","label":"Target PPM","kind":"qty"},{"name":"status","label":"Status","kind":"st","options":["OK","Above target"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const ppmSpec: EntitySpec = {"month":{"label":"Month","required":true,"enum":["Sep-26","Oct-26","Nov-26"]},"partner":{"label":"Partner","enum":["Maruti Suzuki","Tata Motors","M&M","Hyundai","Shree Ganesh Steel","Precision Fasteners","Ratan Electroplaters"]},"type":{"label":"Type","enum":["Customer","Supplier"]},"suppliedQty":{"label":"Supplied qty","type":"number","min":0},"rejectedQty":{"label":"Rejected qty","type":"number","min":0},"ppm":{"label":"PPM","type":"number","min":0},"targetPpm":{"label":"Target PPM","type":"number","min":0},"status":{"label":"Status","enum":["OK","Above target"]}}

export const ppmRules: RuleSpec[] = [{"origin":"QM06A01-04","id":"R-QM-11","cls":"computed / derived","kind":"policy","title":"PPM","logic":"PPM = rejected qty ÷ supplied qty × 1,000,000 per partner per month."},{"origin":"QM06A01-04","id":"PPM-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM06A01-04","id":"PPM-FLOW","cls":"status flow","kind":"flow","field":"status","states":["OK","Above target"],"title":"Status flow","logic":"OK → Above target"},{"origin":"QM06A01-04","id":"PPM-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM06A01-04","id":"PPM-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"QM06A01-04","id":"PPM-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"QM06A01-04","id":"PPM-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Quality Head, Supplier Quality"},{"origin":"QM06A01-04","id":"PPM-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const ppmRows: CustomerAndSupplierPPM[] = [
  {"month":"Oct-26","partner":"Precision Fasteners","type":"Customer","suppliedQty":573291,"rejectedQty":237,"ppm":1646,"targetPpm":183,"status":"Above target","createdBy":"N. Gupta","createdOn":"2026-08-23","changedOn":"2026-12-04"},
  {"month":"Sep-26","partner":"M&M","type":"Supplier","suppliedQty":38819,"rejectedQty":743,"ppm":1360,"targetPpm":76,"status":"OK","createdBy":"M. Joshi","createdOn":"2026-10-15","changedOn":"2026-11-18"},
  {"month":"Nov-26","partner":"Hyundai","type":"Supplier","suppliedQty":168965,"rejectedQty":29,"ppm":1216,"targetPpm":353,"status":"OK","createdBy":"D. Singh","createdOn":"2026-11-06","changedOn":"2026-11-15"},
  {"month":"Oct-26","partner":"Ratan Electroplaters","type":"Supplier","suppliedQty":200460,"rejectedQty":198,"ppm":1401,"targetPpm":895,"status":"OK","createdBy":"T. Nair","createdOn":"2026-10-07","changedOn":"2026-11-23"},
  {"month":"Sep-26","partner":"Ratan Electroplaters","type":"Customer","suppliedQty":336180,"rejectedQty":167,"ppm":202,"targetPpm":388,"status":"OK","createdBy":"H. Mehta","createdOn":"2026-09-19","changedOn":"2026-12-11"},
  {"month":"Nov-26","partner":"Maruti Suzuki","type":"Supplier","suppliedQty":314341,"rejectedQty":714,"ppm":1512,"targetPpm":862,"status":"OK","createdBy":"A. Verma","createdOn":"2026-11-03","changedOn":"2026-11-25"},
  {"month":"Sep-26","partner":"Shree Ganesh Steel","type":"Customer","suppliedQty":536717,"rejectedQty":94,"ppm":1442,"targetPpm":55,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-12-05","changedOn":"2026-12-01"},
  {"month":"Oct-26","partner":"Shree Ganesh Steel","type":"Customer","suppliedQty":99865,"rejectedQty":300,"ppm":932,"targetPpm":345,"status":"OK","createdBy":"M. Joshi","createdOn":"2026-10-03","changedOn":"2026-11-30"},
  {"month":"Oct-26","partner":"Maruti Suzuki","type":"Customer","suppliedQty":484373,"rejectedQty":190,"ppm":442,"targetPpm":744,"status":"OK","createdBy":"A. Verma","createdOn":"2026-10-09","changedOn":"2026-12-08"},
  {"month":"Nov-26","partner":"Precision Fasteners","type":"Customer","suppliedQty":295049,"rejectedQty":467,"ppm":837,"targetPpm":625,"status":"OK","createdBy":"T. Nair","createdOn":"2026-12-01","changedOn":"2026-12-08"},
  {"month":"Nov-26","partner":"Ratan Electroplaters","type":"Customer","suppliedQty":30489,"rejectedQty":236,"ppm":1497,"targetPpm":540,"status":"OK","createdBy":"D. Singh","createdOn":"2026-11-18","changedOn":"2026-11-27"},
  {"month":"Nov-26","partner":"Hyundai","type":"Supplier","suppliedQty":335611,"rejectedQty":331,"ppm":1106,"targetPpm":220,"status":"OK","createdBy":"T. Nair","createdOn":"2026-10-16","changedOn":"2026-12-04"},
  {"month":"Nov-26","partner":"M&M","type":"Supplier","suppliedQty":235261,"rejectedQty":661,"ppm":603,"targetPpm":261,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-11-25","changedOn":"2026-11-28"},
  {"month":"Sep-26","partner":"M&M","type":"Customer","suppliedQty":137817,"rejectedQty":787,"ppm":370,"targetPpm":543,"status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-09-21","changedOn":"2026-11-17"},
  {"month":"Nov-26","partner":"Maruti Suzuki","type":"Customer","suppliedQty":446830,"rejectedQty":349,"ppm":1755,"targetPpm":419,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-08-26","changedOn":"2026-11-28"},
  {"month":"Nov-26","partner":"M&M","type":"Customer","suppliedQty":264012,"rejectedQty":115,"ppm":60,"targetPpm":463,"status":"Above target","createdBy":"D. Singh","createdOn":"2026-08-21","changedOn":"2026-11-20"},
  {"month":"Nov-26","partner":"Ratan Electroplaters","type":"Customer","suppliedQty":361594,"rejectedQty":428,"ppm":502,"targetPpm":861,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-10-09","changedOn":"2026-11-14"},
  {"month":"Sep-26","partner":"Maruti Suzuki","type":"Supplier","suppliedQty":377244,"rejectedQty":420,"ppm":925,"targetPpm":932,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-09-09","changedOn":"2026-11-24"},
  {"month":"Oct-26","partner":"Shree Ganesh Steel","type":"Supplier","suppliedQty":384160,"rejectedQty":398,"ppm":1076,"targetPpm":635,"status":"Above target","createdBy":"A. Verma","createdOn":"2026-10-07","changedOn":"2026-12-12"},
  {"month":"Nov-26","partner":"Maruti Suzuki","type":"Supplier","suppliedQty":590711,"rejectedQty":642,"ppm":566,"targetPpm":557,"status":"OK","createdBy":"H. Mehta","createdOn":"2026-09-21","changedOn":"2026-11-16"},
  {"month":"Sep-26","partner":"Maruti Suzuki","type":"Supplier","suppliedQty":572576,"rejectedQty":344,"ppm":1659,"targetPpm":380,"status":"OK","createdBy":"K. Reddy","createdOn":"2026-10-27","changedOn":"2026-11-15"},
  {"month":"Oct-26","partner":"Hyundai","type":"Customer","suppliedQty":333416,"rejectedQty":787,"ppm":1246,"targetPpm":305,"status":"Above target","createdBy":"J. Bhatia","createdOn":"2026-12-13","changedOn":"2026-12-02"},
  {"month":"Sep-26","partner":"M&M","type":"Supplier","suppliedQty":303985,"rejectedQty":696,"ppm":1442,"targetPpm":764,"status":"OK","createdBy":"T. Nair","createdOn":"2026-12-07","changedOn":"2026-11-28"},
  {"month":"Nov-26","partner":"Tata Motors","type":"Customer","suppliedQty":471710,"rejectedQty":468,"ppm":1278,"targetPpm":158,"status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-08-23","changedOn":"2026-12-03"},
  {"month":"Oct-26","partner":"M&M","type":"Supplier","suppliedQty":533753,"rejectedQty":718,"ppm":697,"targetPpm":935,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-08-20","changedOn":"2026-11-28"},
  {"month":"Nov-26","partner":"Ratan Electroplaters","type":"Customer","suppliedQty":507678,"rejectedQty":857,"ppm":994,"targetPpm":339,"status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-10-04","changedOn":"2026-11-19"},
  {"month":"Nov-26","partner":"Precision Fasteners","type":"Supplier","suppliedQty":181899,"rejectedQty":175,"ppm":471,"targetPpm":732,"status":"Above target","createdBy":"S. Kulkarni","createdOn":"2026-11-29","changedOn":"2026-11-16"},
  {"month":"Nov-26","partner":"M&M","type":"Customer","suppliedQty":467572,"rejectedQty":250,"ppm":789,"targetPpm":194,"status":"OK","createdBy":"S. Kulkarni","createdOn":"2026-10-31","changedOn":"2026-11-14"},
  {"month":"Nov-26","partner":"Hyundai","type":"Customer","suppliedQty":531232,"rejectedQty":219,"ppm":1072,"targetPpm":779,"status":"OK","createdBy":"N. Gupta","createdOn":"2026-10-12","changedOn":"2026-11-18"},
  {"month":"Sep-26","partner":"Hyundai","type":"Customer","suppliedQty":454929,"rejectedQty":707,"ppm":1757,"targetPpm":700,"status":"Above target","createdBy":"H. Mehta","createdOn":"2026-10-14","changedOn":"2026-12-02"},
  {"month":"Sep-26","partner":"Tata Motors","type":"Customer","suppliedQty":548140,"rejectedQty":682,"ppm":1436,"targetPpm":878,"status":"OK","createdBy":"A. Verma","createdOn":"2026-12-05","changedOn":"2026-11-28"},
  {"month":"Nov-26","partner":"Maruti Suzuki","type":"Supplier","suppliedQty":294440,"rejectedQty":719,"ppm":1150,"targetPpm":675,"status":"OK","createdBy":"J. Bhatia","createdOn":"2026-10-30","changedOn":"2026-11-18"},
  {"month":"Sep-26","partner":"Maruti Suzuki","type":"Supplier","suppliedQty":137977,"rejectedQty":599,"ppm":153,"targetPpm":639,"status":"OK","createdBy":"D. Singh","createdOn":"2026-09-15","changedOn":"2026-11-14"},
  {"month":"Sep-26","partner":"Shree Ganesh Steel","type":"Supplier","suppliedQty":419739,"rejectedQty":644,"ppm":708,"targetPpm":173,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-11-28","changedOn":"2026-11-26"},
  {"month":"Sep-26","partner":"Precision Fasteners","type":"Customer","suppliedQty":146522,"rejectedQty":623,"ppm":1494,"targetPpm":744,"status":"OK","createdBy":"R. Sharma","createdOn":"2026-11-22","changedOn":"2026-12-09"},
  {"month":"Nov-26","partner":"Hyundai","type":"Customer","suppliedQty":531159,"rejectedQty":191,"ppm":1045,"targetPpm":558,"status":"OK","createdBy":"P. Iyer","createdOn":"2026-09-22","changedOn":"2026-12-03"}
]
