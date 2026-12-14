// Entity: Approval matrix — ADM02 - Configuration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ApprovalRule {
  document: string
  level: string
  from: number
  to: number
  approverRole: string
  plant: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const apmatrixMeta: EntityMeta = {"key":"apmatrix","file":"apmatrix","type":"ApprovalRule","title":"Approval matrix","module":"ADM","area":"ADM02 - Configuration","idField":"document","master":true,"report":false,"transactional":false,"origins":[],"fields":[{"name":"document","label":"Document","kind":"pick","options":["Purchase order","Price change","Credit note","Usage decision","Payment run","Capex PO","Budget supplement","Journal voucher","Scrap sale","Sample order"]},{"name":"level","label":"Level","kind":"pick","options":["L1","L2","L3"]},{"name":"from","label":"From ₹","kind":"money"},{"name":"to","label":"To ₹","kind":"money"},{"name":"approverRole","label":"Approver role","kind":"pick","options":["Plant Head","CFO","Finance","Quality Head","Purchase Head","MD"]},{"name":"plant","label":"Plant","kind":"plant"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const apmatrixSpec: EntitySpec = {"document":{"label":"Document","required":true,"enum":["Purchase order","Price change","Credit note","Usage decision","Payment run","Capex PO","Budget supplement","Journal voucher","Scrap sale","Sample order"]},"level":{"label":"Level","enum":["L1","L2","L3"]},"from":{"label":"From ₹","type":"money","min":0},"to":{"label":"To ₹","type":"money","min":0},"approverRole":{"label":"Approver role","enum":["Plant Head","CFO","Finance","Quality Head","Purchase Head","MD"]},"plant":{"label":"Plant"},"status":{"label":"Status","enum":["Active"]}}

export const apmatrixRules: RuleSpec[] = [{"origin":"","id":"APMATRIX-KEY","cls":"numbering","kind":"unique","title":"Document is the key","logic":"Entered by user, must be unique","fields":["document"]},{"origin":"","id":"APMATRIX-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"APMATRIX-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"","id":"APMATRIX-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"","id":"APMATRIX-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"APMATRIX-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"APMATRIX-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["document"],"title":"Unique Document","logic":"Duplicate keys are rejected"}]

export const apmatrixRows: ApprovalRule[] = [
  {"document":"Sample order","level":"L2","from":115074,"to":6097840,"approverRole":"Plant Head","plant":"P200","status":"Active","createdBy":"H. Mehta","createdOn":"2026-09-23","changedOn":"2026-11-19"},
  {"document":"Scrap sale","level":"L2","from":11001,"to":3095084.5,"approverRole":"Plant Head","plant":"P100","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-12-03","changedOn":"2026-11-22"},
  {"document":"Purchase order","level":"L3","from":61039,"to":4706486.5,"approverRole":"Quality Head","plant":"P100","status":"Active","createdBy":"R. Sharma","createdOn":"2026-11-27","changedOn":"2026-11-27"},
  {"document":"Usage decision","level":"L1","from":153472.5,"to":1928361.5,"approverRole":"Quality Head","plant":"P200","status":"Active","createdBy":"A. Verma","createdOn":"2026-09-20","changedOn":"2026-12-04"},
  {"document":"Purchase order","level":"L2","from":350280.5,"to":845486.5,"approverRole":"CFO","plant":"P100","status":"Active","createdBy":"V. Patil","createdOn":"2026-09-15","changedOn":"2026-12-05"},
  {"document":"Price change","level":"L1","from":380335.5,"to":7947886,"approverRole":"CFO","plant":"P200","status":"Active","createdBy":"H. Mehta","createdOn":"2026-11-23","changedOn":"2026-12-06"},
  {"document":"Usage decision","level":"L3","from":147399.5,"to":2124630,"approverRole":"Finance","plant":"P100","status":"Active","createdBy":"N. Gupta","createdOn":"2026-09-26","changedOn":"2026-12-08"},
  {"document":"Capex PO","level":"L3","from":162935,"to":9380826.5,"approverRole":"Purchase Head","plant":"P200","status":"Active","createdBy":"N. Gupta","createdOn":"2026-12-11","changedOn":"2026-11-23"},
  {"document":"Price change","level":"L1","from":59934,"to":6809728,"approverRole":"CFO","plant":"P100","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-10","changedOn":"2026-11-17"},
  {"document":"Journal voucher","level":"L2","from":451019.5,"to":5409740.5,"approverRole":"MD","plant":"P200","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-06","changedOn":"2026-12-12"},
  {"document":"Payment run","level":"L1","from":175386.5,"to":1672020.5,"approverRole":"CFO","plant":"P100","status":"Active","createdBy":"M. Joshi","createdOn":"2026-10-23","changedOn":"2026-12-10"},
  {"document":"Sample order","level":"L3","from":461456,"to":2333914.5,"approverRole":"MD","plant":"P200","status":"Active","createdBy":"D. Singh","createdOn":"2026-10-23","changedOn":"2026-11-20"},
  {"document":"Sample order","level":"L2","from":187321,"to":5823469,"approverRole":"MD","plant":"P200","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-10-27","changedOn":"2026-12-12"},
  {"document":"Sample order","level":"L2","from":461916,"to":2033874.5,"approverRole":"Quality Head","plant":"P200","status":"Active","createdBy":"R. Sharma","createdOn":"2026-11-06","changedOn":"2026-11-18"},
  {"document":"Purchase order","level":"L3","from":477279,"to":5472480,"approverRole":"Finance","plant":"P100","status":"Active","createdBy":"H. Mehta","createdOn":"2026-08-26","changedOn":"2026-12-12"},
  {"document":"Credit note","level":"L3","from":185394,"to":9684578,"approverRole":"Finance","plant":"P200","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-08-21","changedOn":"2026-12-09"},
  {"document":"Price change","level":"L2","from":404457.5,"to":9286749.5,"approverRole":"Plant Head","plant":"P200","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-17","changedOn":"2026-11-14"},
  {"document":"Purchase order","level":"L1","from":153298,"to":5966923.5,"approverRole":"Quality Head","plant":"P200","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-11-07","changedOn":"2026-12-04"},
  {"document":"Usage decision","level":"L2","from":445231.5,"to":8526476,"approverRole":"MD","plant":"P100","status":"Active","createdBy":"M. Joshi","createdOn":"2026-11-15","changedOn":"2026-12-03"},
  {"document":"Budget supplement","level":"L1","from":459338,"to":6560975.5,"approverRole":"Plant Head","plant":"P200","status":"Active","createdBy":"V. Patil","createdOn":"2026-10-23","changedOn":"2026-11-17"},
  {"document":"Usage decision","level":"L3","from":493446.5,"to":6078442,"approverRole":"MD","plant":"P100","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-30","changedOn":"2026-11-16"},
  {"document":"Usage decision","level":"L3","from":31204,"to":7515905.5,"approverRole":"Finance","plant":"P200","status":"Active","createdBy":"A. Verma","createdOn":"2026-11-09","changedOn":"2026-11-22"},
  {"document":"Payment run","level":"L3","from":101675.5,"to":3654328.5,"approverRole":"Plant Head","plant":"P200","status":"Active","createdBy":"R. Sharma","createdOn":"2026-11-10","changedOn":"2026-11-17"},
  {"document":"Usage decision","level":"L3","from":60568,"to":962558.5,"approverRole":"MD","plant":"P100","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-27","changedOn":"2026-11-19"}
]
