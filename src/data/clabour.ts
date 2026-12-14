// Entity: Contract labour bills — FI04 - General Ledger. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface ContractLabourBill {
  bill: string
  contractor: string
  month: string
  headcount: number
  manDays: number
  amount: number
  pfEsiProof: string
  tds194c: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const clabourMeta: EntityMeta = {"key":"clabour","file":"clabour","type":"ContractLabourBill","title":"Contract labour bills","module":"FI","area":"FI04 - General Ledger","idField":"bill","master":false,"report":false,"transactional":true,"origins":["FI04B01-02"],"fields":[{"name":"bill","label":"Bill","kind":"id","prefix":"CLB-"},{"name":"contractor","label":"Contractor","kind":"ref","ref":"vend"},{"name":"month","label":"Month","kind":"pick","options":["Oct-26","Nov-26"]},{"name":"headcount","label":"Headcount","kind":"qty"},{"name":"manDays","label":"Man-days","kind":"qty"},{"name":"amount","label":"Amount ₹","kind":"money"},{"name":"pfEsiProof","label":"PF/ESI proof","kind":"pick","options":["Received","Pending"]},{"name":"tds194c","label":"TDS 194C ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Posted","On hold"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const clabourSpec: EntitySpec = {"bill":{"label":"Bill","required":true},"contractor":{"label":"Contractor"},"month":{"label":"Month","enum":["Oct-26","Nov-26"]},"headcount":{"label":"Headcount","type":"number","min":0},"manDays":{"label":"Man-days","type":"number","min":0},"amount":{"label":"Amount ₹","type":"money","min":0},"pfEsiProof":{"label":"PF/ESI proof","enum":["Received","Pending"]},"tds194c":{"label":"TDS 194C ₹","type":"money","min":0},"status":{"label":"Status","enum":["Posted","On hold"]}}

export const clabourRules: RuleSpec[] = [{"origin":"FI04B01-02","id":"CLABOUR-NUM","cls":"numbering","kind":"numbering","title":"Auto number Bill","logic":"Next number = highest CLB-… + 1, gap-free","field":"bill","prefix":"CLB-","start":300},{"origin":"FI04B01-02","id":"CLABOUR-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI04B01-02","id":"CLABOUR-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted","On hold"],"title":"Status flow","logic":"Posted → On hold"},{"origin":"FI04B01-02","id":"CLABOUR-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"FI04B01-02","id":"CLABOUR-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"FI04B01-02","id":"CLABOUR-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Vendors (BP)"},{"origin":"FI04B01-02","id":"CLABOUR-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"FI04B01-02","id":"CLABOUR-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"FI04B01-02","id":"CLABOUR-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Accounts"},{"origin":"FI04B01-02","id":"CLABOUR-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI04B01-02","id":"CLABOUR-REF-contractor","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"contractor","ref":"vend","title":"Contractor must exist","logic":"Contractor must exist in Vendors (BP); referenced records cannot be deleted"},{"origin":"FI04B01-02","id":"CLABOUR-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["bill"],"title":"Unique Bill","logic":"Duplicate keys are rejected"}]

export const clabourRows: ContractLabourBill[] = [
  {"bill":"CLB-301","contractor":"V20010","month":"Oct-26","headcount":119,"manDays":2972,"amount":1118539,"pfEsiProof":"Received","tds194c":6009.5,"status":"Posted","createdBy":"T. Nair","createdOn":"2026-10-12","changedOn":"2026-11-15"},
  {"bill":"CLB-302","contractor":"V20006","month":"Oct-26","headcount":81,"manDays":2541,"amount":1128364,"pfEsiProof":"Received","tds194c":30247,"status":"On hold","createdBy":"J. Bhatia","createdOn":"2026-11-19","changedOn":"2026-12-01"},
  {"bill":"CLB-303","contractor":"V20012","month":"Oct-26","headcount":66,"manDays":2509,"amount":531153.5,"pfEsiProof":"Pending","tds194c":34717,"status":"Posted","createdBy":"A. Verma","createdOn":"2026-09-06","changedOn":"2026-12-14"},
  {"bill":"CLB-304","contractor":"V20012","month":"Oct-26","headcount":29,"manDays":913,"amount":512259,"pfEsiProof":"Pending","tds194c":18994.5,"status":"Posted","createdBy":"T. Nair","createdOn":"2026-12-02","changedOn":"2026-12-11"},
  {"bill":"CLB-305","contractor":"V20007","month":"Nov-26","headcount":25,"manDays":2767,"amount":1485411.5,"pfEsiProof":"Pending","tds194c":35576,"status":"Posted","createdBy":"K. Reddy","createdOn":"2026-09-07","changedOn":"2026-11-30"},
  {"bill":"CLB-306","contractor":"V20003","month":"Nov-26","headcount":119,"manDays":693,"amount":1007175,"pfEsiProof":"Received","tds194c":14099,"status":"On hold","createdBy":"S. Kulkarni","createdOn":"2026-09-14","changedOn":"2026-11-23"},
  {"bill":"CLB-307","contractor":"V20003","month":"Oct-26","headcount":40,"manDays":797,"amount":900336,"pfEsiProof":"Pending","tds194c":25812.5,"status":"Posted","createdBy":"N. Gupta","createdOn":"2026-08-17","changedOn":"2026-11-23"},
  {"bill":"CLB-308","contractor":"V20011","month":"Nov-26","headcount":36,"manDays":721,"amount":1349125,"pfEsiProof":"Pending","tds194c":20505,"status":"On hold","createdBy":"A. Verma","createdOn":"2026-10-01","changedOn":"2026-11-24"},
  {"bill":"CLB-309","contractor":"V20002","month":"Oct-26","headcount":77,"manDays":905,"amount":696553,"pfEsiProof":"Pending","tds194c":6917.5,"status":"Posted","createdBy":"D. Singh","createdOn":"2026-09-25","changedOn":"2026-11-15"},
  {"bill":"CLB-310","contractor":"V20008","month":"Oct-26","headcount":46,"manDays":1389,"amount":684029.5,"pfEsiProof":"Pending","tds194c":17875.5,"status":"On hold","createdBy":"N. Gupta","createdOn":"2026-10-04","changedOn":"2026-11-27"}
]
