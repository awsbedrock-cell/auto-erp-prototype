// Entity: Sampling schemes (AQL) — QM01 - Quality Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface SamplingScheme {
  lotSizeFrom: number
  lotSizeTo: number
  codeLetter: string
  sampleSize: number
  aql065AcRe: string
  aql10AcRe: string
  aql25AcRe: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const samplingMeta: EntityMeta = {"key":"sampling","file":"sampling","type":"SamplingScheme","title":"Sampling schemes (AQL)","module":"QM","area":"QM01 - Quality Master Data","idField":"lotSizeFrom","master":true,"report":false,"transactional":false,"origins":["QM01A01-02"],"fields":[{"name":"lotSizeFrom","label":"Lot size from","kind":"qty"},{"name":"lotSizeTo","label":"Lot size to","kind":"qty"},{"name":"codeLetter","label":"Code letter","kind":"text"},{"name":"sampleSize","label":"Sample size","kind":"qty"},{"name":"aql065AcRe","label":"AQL 0.65 Ac/Re","kind":"text"},{"name":"aql10AcRe","label":"AQL 1.0 Ac/Re","kind":"text"},{"name":"aql25AcRe","label":"AQL 2.5 Ac/Re","kind":"text"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const samplingSpec: EntitySpec = {"lotSizeFrom":{"label":"Lot size from","required":true,"type":"number","min":0},"lotSizeTo":{"label":"Lot size to","type":"number","min":0},"codeLetter":{"label":"Code letter"},"sampleSize":{"label":"Sample size","type":"number","min":0},"aql065AcRe":{"label":"AQL 0.65 Ac/Re"},"aql10AcRe":{"label":"AQL 1.0 Ac/Re"},"aql25AcRe":{"label":"AQL 2.5 Ac/Re"},"status":{"label":"Status","enum":["Active"]}}

export const samplingRules: RuleSpec[] = [{"origin":"QM01A01-02","id":"R-QM-01","cls":"computed / derived","kind":"policy","title":"AQL sample size","logic":"Sample size and Ac/Re from lot size and AQL (ISO 2859-1 normal, level II)."},{"origin":"QM01A01-02","id":"SAMPLING-KEY","cls":"numbering","kind":"unique","title":"Lot size from is the key","logic":"Entered by user, must be unique","fields":["lotSizeFrom"]},{"origin":"QM01A01-02","id":"SAMPLING-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM01A01-02","id":"SAMPLING-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"QM01A01-02","id":"SAMPLING-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM01A01-02","id":"SAMPLING-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Quality Engineer"},{"origin":"QM01A01-02","id":"SAMPLING-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"QM01A01-02","id":"SAMPLING-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["lotSizeFrom"],"title":"Unique Lot size from","logic":"Duplicate keys are rejected"}]

export const samplingRows: SamplingScheme[] = [
  {"lotSizeFrom":91,"lotSizeTo":150,"codeLetter":"F","sampleSize":20,"aql065AcRe":"0/1","aql10AcRe":"0/1","aql25AcRe":"1/2","status":"Active","createdBy":"T. Nair","createdOn":"2026-09-06","changedOn":"2026-11-29"},
  {"lotSizeFrom":151,"lotSizeTo":280,"codeLetter":"G","sampleSize":32,"aql065AcRe":"0/1","aql10AcRe":"1/2","aql25AcRe":"2/3","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-11-17","changedOn":"2026-11-22"},
  {"lotSizeFrom":281,"lotSizeTo":500,"codeLetter":"H","sampleSize":50,"aql065AcRe":"1/2","aql10AcRe":"1/2","aql25AcRe":"3/4","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-21","changedOn":"2026-12-01"},
  {"lotSizeFrom":501,"lotSizeTo":1200,"codeLetter":"J","sampleSize":80,"aql065AcRe":"1/2","aql10AcRe":"2/3","aql25AcRe":"5/6","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-08-18","changedOn":"2026-11-25"},
  {"lotSizeFrom":1201,"lotSizeTo":3200,"codeLetter":"K","sampleSize":125,"aql065AcRe":"2/3","aql10AcRe":"3/4","aql25AcRe":"7/8","status":"Active","createdBy":"D. Singh","createdOn":"2026-11-25","changedOn":"2026-12-05"},
  {"lotSizeFrom":3201,"lotSizeTo":10000,"codeLetter":"L","sampleSize":200,"aql065AcRe":"3/4","aql10AcRe":"5/6","aql25AcRe":"10/11","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-11-12","changedOn":"2026-11-25"},
  {"lotSizeFrom":10001,"lotSizeTo":35000,"codeLetter":"M","sampleSize":315,"aql065AcRe":"5/6","aql10AcRe":"7/8","aql25AcRe":"14/15","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-30","changedOn":"2026-12-03"},
  {"lotSizeFrom":35001,"lotSizeTo":150000,"codeLetter":"N","sampleSize":500,"aql065AcRe":"7/8","aql10AcRe":"10/11","aql25AcRe":"21/22","status":"Active","createdBy":"M. Joshi","createdOn":"2026-10-27","changedOn":"2026-12-08"},
  {"lotSizeFrom":2,"lotSizeTo":8,"codeLetter":"A","sampleSize":2,"aql065AcRe":"0/1","aql10AcRe":"0/1","aql25AcRe":"0/1","status":"Active","createdBy":"T. Nair","createdOn":"2026-10-23","changedOn":"2026-12-07"},
  {"lotSizeFrom":51,"lotSizeTo":90,"codeLetter":"E","sampleSize":13,"aql065AcRe":"0/1","aql10AcRe":"0/1","aql25AcRe":"1/2","status":"Active","createdBy":"A. Verma","createdOn":"2026-11-06","changedOn":"2026-12-13"}
]
