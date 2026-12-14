// Entity: House banks — FI01 - Accounting Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface HouseBank {
  houseBank: string
  bankName: string
  accountId: string
  accountNo: string
  ifsc: string
  glAccount: string
  hostToHost: string
  type: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const bankMeta: EntityMeta = {"key":"bank","file":"bank","type":"HouseBank","title":"House banks","module":"FI","area":"FI01 - Accounting Master Data","idField":"houseBank","master":true,"report":false,"transactional":false,"origins":["FI01A04-01"],"fields":[{"name":"houseBank","label":"House bank","kind":"id","prefix":"HB"},{"name":"bankName","label":"Bank name","kind":"text"},{"name":"accountId","label":"Account ID","kind":"text"},{"name":"accountNo","label":"Account no.","kind":"text"},{"name":"ifsc","label":"IFSC","kind":"text"},{"name":"glAccount","label":"GL account","kind":"ref","ref":"gl"},{"name":"hostToHost","label":"Host-to-host","kind":"bool","options":["Yes","No"]},{"name":"type","label":"Type","kind":"pick","options":["Current","Cash credit","EEFC"]},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const bankSpec: EntitySpec = {"houseBank":{"label":"House bank","required":true},"bankName":{"label":"Bank name","required":true},"accountId":{"label":"Account ID"},"accountNo":{"label":"Account no."},"ifsc":{"label":"IFSC","required":true},"glAccount":{"label":"GL account"},"hostToHost":{"label":"Host-to-host","enum":["Yes","No"]},"type":{"label":"Type","enum":["Current","Cash credit","EEFC"]},"status":{"label":"Status","enum":["Active"]}}

export const bankRules: RuleSpec[] = [{"origin":"FI01A04-01","id":"BANK-NUM","cls":"numbering","kind":"numbering","title":"Auto number House bank","logic":"Next number = highest HB… + 1, gap-free","field":"houseBank","prefix":"HB","start":1000},{"origin":"FI01A04-01","id":"BANK-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"FI01A04-01","id":"BANK-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"FI01A04-01","id":"BANK-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"FI01A04-01","id":"BANK-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of GL accounts"},{"origin":"FI01A04-01","id":"BANK-DEL","cls":"referential integrity","kind":"guard","on":"delete","check":"notReferenced","title":"Cannot delete while referenced","logic":"Blocked while used by Payment runs, Customer receipts, Bank statement lines, Term loans and working capital"},{"origin":"FI01A04-01","id":"BANK-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Treasury"},{"origin":"FI01A04-01","id":"BANK-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"FI01A04-01","id":"BANK-REF-glAccount","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"glAccount","ref":"gl","title":"GL account must exist","logic":"GL account must exist in GL accounts; referenced records cannot be deleted"},{"origin":"FI01A04-01","id":"BANK-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["houseBank"],"title":"Unique House bank","logic":"Duplicate keys are rejected"}]

export const bankRows: HouseBank[] = [
  {"houseBank":"SBI01","bankName":"State Bank of India – Manesar","accountId":"CA01","accountNo":"3854xxxx221","ifsc":"SBIN0012345","glAccount":"310100","hostToHost":"Yes","type":"Current","status":"Active","createdBy":"T. Nair","createdOn":"2026-12-12","changedOn":"2026-11-18"},
  {"houseBank":"HDF01","bankName":"HDFC Bank – Gurugram","accountId":"CC01","accountNo":"5010xxxx889","ifsc":"HDFC0000123","glAccount":"410500","hostToHost":"Yes","type":"Current","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-09-21","changedOn":"2026-11-25"},
  {"houseBank":"ICI01","bankName":"ICICI Bank – Pune","accountId":"CA02","accountNo":"0012xxxx441","ifsc":"ICIC0000045","glAccount":"220110","hostToHost":"Yes","type":"Cash credit","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-11-23","changedOn":"2026-11-26"},
  {"houseBank":"SBI02","bankName":"SBI – EEFC USD","accountId":"EF01","accountNo":"3999xxxx112","ifsc":"SBIN0012345","glAccount":"410100","hostToHost":"No","type":"Cash credit","status":"Active","createdBy":"D. Singh","createdOn":"2026-11-26","changedOn":"2026-11-14"}
]
