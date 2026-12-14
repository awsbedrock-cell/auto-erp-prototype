// Entity: Foreign currency revaluation — FI08 - Period End Closing. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ForeignCurrencyRevaluation {
  item: string
  partner: string
  currency: string
  fcAmount: number
  bookedRate: number
  monthEndRate: number
  gainLoss: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const fxrevalMeta: EntityMeta = {"key":"fxreval","file":"fxreval","type":"ForeignCurrencyRevaluation","title":"Foreign currency revaluation","module":"FI","area":"FI08 - Period End Closing","idField":"item","master":false,"report":true,"transactional":false,"origins":["FI08A01-02"],"fields":[{"name":"item","label":"Item","kind":"doc"},{"name":"partner","label":"Partner","kind":"pick","options":["EuroDrive (AR)","Kobe Precision (AP)","PCFC loan"]},{"name":"currency","label":"Currency","kind":"pick","options":["EUR","JPY","USD"]},{"name":"fcAmount","label":"FC amount","kind":"money"},{"name":"bookedRate","label":"Booked rate","kind":"num"},{"name":"monthEndRate","label":"Month-end rate","kind":"num"},{"name":"gainLoss","label":"Gain/loss ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Posted"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const fxrevalSpec: EntitySpec = {"item":{"label":"Item","required":true},"partner":{"label":"Partner","enum":["EuroDrive (AR)","Kobe Precision (AP)","PCFC loan"]},"currency":{"label":"Currency","enum":["EUR","JPY","USD"]},"fcAmount":{"label":"FC amount","type":"money","min":0},"bookedRate":{"label":"Booked rate","type":"number","min":0},"monthEndRate":{"label":"Month-end rate","type":"number","min":0},"gainLoss":{"label":"Gain/loss ₹","type":"number"},"status":{"label":"Status","enum":["Posted"]}}

export const fxrevalRules: RuleSpec[] = [{"origin":"FI08A01-02","id":"FXREVAL-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI08A01-02","id":"FXREVAL-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted"],"title":"Status flow","logic":"Posted"},{"origin":"FI08A01-02","id":"FXREVAL-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI08A01-02","id":"FXREVAL-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI08A01-02","id":"FXREVAL-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI08A01-02","id":"FXREVAL-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI08A01-02","id":"FXREVAL-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Accounts"},{"origin":"FI08A01-02","id":"FXREVAL-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"}]

export const fxrevalRows: ForeignCurrencyRevaluation[] = [
  {"item":"DOC38639","partner":"EuroDrive (AR)","currency":"EUR","fcAmount":177350.5,"bookedRate":67.9713,"monthEndRate":38.5221,"gainLoss":-2704.5,"status":"Posted","createdBy":"K. Reddy","createdOn":"2026-12-01","changedOn":"2026-12-08"},
  {"item":"DOC59431","partner":"Kobe Precision (AP)","currency":"EUR","fcAmount":91627.5,"bookedRate":41.4631,"monthEndRate":1.0141,"gainLoss":-69327,"status":"Posted","createdBy":"M. Joshi","createdOn":"2026-11-14","changedOn":"2026-11-18"},
  {"item":"DOC85349","partner":"EuroDrive (AR)","currency":"USD","fcAmount":167957,"bookedRate":88.3324,"monthEndRate":55.2024,"gainLoss":-74265,"status":"Posted","createdBy":"H. Mehta","createdOn":"2026-10-30","changedOn":"2026-12-09"},
  {"item":"DOC44244","partner":"Kobe Precision (AP)","currency":"JPY","fcAmount":179582,"bookedRate":55.5747,"monthEndRate":48.9416,"gainLoss":68045,"status":"Posted","createdBy":"N. Gupta","createdOn":"2026-11-06","changedOn":"2026-11-28"},
  {"item":"DOC89726","partner":"Kobe Precision (AP)","currency":"JPY","fcAmount":180506.5,"bookedRate":38.4492,"monthEndRate":63.1277,"gainLoss":64962,"status":"Posted","createdBy":"S. Kulkarni","createdOn":"2026-11-17","changedOn":"2026-12-04"},
  {"item":"DOC96853","partner":"EuroDrive (AR)","currency":"EUR","fcAmount":43844.5,"bookedRate":14.1315,"monthEndRate":79.3496,"gainLoss":38177,"status":"Posted","createdBy":"H. Mehta","createdOn":"2026-12-12","changedOn":"2026-12-02"}
]
