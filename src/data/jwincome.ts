// Entity: Jobwork income (processing for others) — SD07 - Other Sales. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface JobworkIncome {
  jwOrder: string
  principal: string
  operation: string
  materialReceived: number
  processed: number
  rate: number
  invoice: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const jwincomeMeta: EntityMeta = {"key":"jwincome","file":"jwincome","type":"JobworkIncome","title":"Jobwork income (processing for others)","module":"SD","area":"SD07 - Other Sales","idField":"jwOrder","master":false,"report":false,"transactional":true,"origins":["SD07A01-03"],"fields":[{"name":"jwOrder","label":"JW order","kind":"id","prefix":"JWI-"},{"name":"principal","label":"Principal","kind":"ref","ref":"cust"},{"name":"operation","label":"Operation","kind":"pick","options":["Laser cutting","Bending","Powder coat","CNC turning"]},{"name":"materialReceived","label":"Material received","kind":"qty"},{"name":"processed","label":"Processed","kind":"qty"},{"name":"rate","label":"Rate ₹","kind":"num"},{"name":"invoice","label":"Invoice","kind":"doc"},{"name":"status","label":"Status","kind":"st","options":["Open","Closed"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const jwincomeSpec: EntitySpec = {"jwOrder":{"label":"JW order","required":true},"principal":{"label":"Principal"},"operation":{"label":"Operation","enum":["Laser cutting","Bending","Powder coat","CNC turning"]},"materialReceived":{"label":"Material received","type":"number","min":0},"processed":{"label":"Processed","type":"number","min":0},"rate":{"label":"Rate ₹","type":"number","min":0},"invoice":{"label":"Invoice"},"status":{"label":"Status","enum":["Open","Closed"]}}

export const jwincomeRules: RuleSpec[] = [{"origin":"SD07A01-03","id":"JWINCOME-NUM","cls":"numbering","kind":"numbering","title":"Auto number JW order","logic":"Next number = highest JWI-… + 1, gap-free","field":"jwOrder","prefix":"JWI-","start":300},{"origin":"SD07A01-03","id":"JWINCOME-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"SD07A01-03","id":"JWINCOME-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Open","Closed"],"title":"Status flow","logic":"Open → Closed"},{"origin":"SD07A01-03","id":"JWINCOME-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"SD07A01-03","id":"JWINCOME-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"SD07A01-03","id":"JWINCOME-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customers (BP)"},{"origin":"SD07A01-03","id":"JWINCOME-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"SD07A01-03","id":"JWINCOME-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Sales"},{"origin":"SD07A01-03","id":"JWINCOME-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"SD07A01-03","id":"JWINCOME-REF-principal","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"principal","ref":"cust","title":"Principal must exist","logic":"Principal must exist in Customers (BP); referenced records cannot be deleted"},{"origin":"SD07A01-03","id":"JWINCOME-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["jwOrder"],"title":"Unique JW order","logic":"Duplicate keys are rejected"}]

export const jwincomeRows: JobworkIncome[] = [
  {"jwOrder":"JWI-301","principal":"C10007","operation":"Powder coat","materialReceived":677,"processed":1119,"rate":20.59,"invoice":"INV75897","status":"Open","createdBy":"T. Nair","createdOn":"2026-08-28","changedOn":"2026-11-27"},
  {"jwOrder":"JWI-302","principal":"C10010","operation":"Laser cutting","materialReceived":1755,"processed":3795,"rate":14.25,"invoice":"INV31325","status":"Closed","createdBy":"A. Verma","createdOn":"2026-11-27","changedOn":"2026-11-29"},
  {"jwOrder":"JWI-303","principal":"C10010","operation":"Bending","materialReceived":1477,"processed":600,"rate":37.21,"invoice":"INV37448","status":"Open","createdBy":"T. Nair","createdOn":"2026-11-11","changedOn":"2026-12-10"},
  {"jwOrder":"JWI-304","principal":"C10002","operation":"Bending","materialReceived":841,"processed":4217,"rate":7.44,"invoice":"INV96867","status":"Closed","createdBy":"H. Mehta","createdOn":"2026-09-04","changedOn":"2026-11-15"},
  {"jwOrder":"JWI-305","principal":"C10010","operation":"Laser cutting","materialReceived":4743,"processed":4034,"rate":24.06,"invoice":"INV93518","status":"Open","createdBy":"H. Mehta","createdOn":"2026-10-10","changedOn":"2026-11-23"},
  {"jwOrder":"JWI-306","principal":"C10002","operation":"Bending","materialReceived":1142,"processed":2496,"rate":7.38,"invoice":"INV80641","status":"Open","createdBy":"T. Nair","createdOn":"2026-12-11","changedOn":"2026-12-13"},
  {"jwOrder":"JWI-307","principal":"C10002","operation":"Bending","materialReceived":3037,"processed":889,"rate":9.71,"invoice":"INV99849","status":"Open","createdBy":"P. Iyer","createdOn":"2026-09-15","changedOn":"2026-12-07"},
  {"jwOrder":"JWI-308","principal":"C10009","operation":"CNC turning","materialReceived":855,"processed":4581,"rate":34.42,"invoice":"INV95037","status":"Open","createdBy":"T. Nair","createdOn":"2026-11-16","changedOn":"2026-12-10"},
  {"jwOrder":"JWI-309","principal":"C10011","operation":"Powder coat","materialReceived":2655,"processed":3975,"rate":23.31,"invoice":"INV23530","status":"Open","createdBy":"R. Sharma","createdOn":"2026-10-05","changedOn":"2026-11-30"},
  {"jwOrder":"JWI-310","principal":"C10009","operation":"Bending","materialReceived":3589,"processed":1256,"rate":14.86,"invoice":"INV51293","status":"Open","createdBy":"S. Kulkarni","createdOn":"2026-12-10","changedOn":"2026-11-29"},
  {"jwOrder":"JWI-311","principal":"C10002","operation":"Bending","materialReceived":3682,"processed":2923,"rate":38.21,"invoice":"INV87945","status":"Closed","createdBy":"K. Reddy","createdOn":"2026-09-24","changedOn":"2026-11-19"},
  {"jwOrder":"JWI-312","principal":"C10004","operation":"Laser cutting","materialReceived":4465,"processed":3445,"rate":10.5,"invoice":"INV51407","status":"Open","createdBy":"T. Nair","createdOn":"2026-08-20","changedOn":"2026-12-03"}
]
