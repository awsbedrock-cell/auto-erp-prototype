// Entity: Equipment sent out for repair — PM05 - External Services. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface EquipmentSentOutForRepair {
  gatePass: string
  equipment: string
  vendor: string
  item: string
  sentOn: string
  expectedBack: string
  returned: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const extrepMeta: EntityMeta = {"key":"extrep","file":"extrep","type":"EquipmentSentOutForRepair","title":"Equipment sent out for repair","module":"PM","area":"PM05 - External Services","idField":"gatePass","master":false,"report":false,"transactional":true,"origins":["PM05A01-02"],"fields":[{"name":"gatePass","label":"Gate pass","kind":"id","prefix":"RGP-"},{"name":"equipment","label":"Equipment","kind":"ref","ref":"eq"},{"name":"vendor","label":"Vendor","kind":"ref","ref":"vend"},{"name":"item","label":"Item","kind":"pick","options":["Servo motor","Hydraulic pump","PLC card","Spindle"]},{"name":"sentOn","label":"Sent on","kind":"date"},{"name":"expectedBack","label":"Expected back","kind":"date"},{"name":"returned","label":"Returned","kind":"bool","options":["Yes","No"]},{"name":"status","label":"Status","kind":"st","options":["Out","Returned","Overdue"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const extrepSpec: EntitySpec = {"gatePass":{"label":"Gate pass","required":true},"equipment":{"label":"Equipment"},"vendor":{"label":"Vendor","required":true},"item":{"label":"Item","enum":["Servo motor","Hydraulic pump","PLC card","Spindle"]},"sentOn":{"label":"Sent on","type":"date"},"expectedBack":{"label":"Expected back","type":"date"},"returned":{"label":"Returned","enum":["Yes","No"]},"status":{"label":"Status","enum":["Out","Returned","Overdue"]}}

export const extrepRules: RuleSpec[] = [{"origin":"PM05A01-02","id":"EXTREP-NUM","cls":"numbering","kind":"numbering","title":"Auto number Gate pass","logic":"Next number = highest RGP-… + 1, gap-free","field":"gatePass","prefix":"RGP-","start":300},{"origin":"PM05A01-02","id":"EXTREP-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"PM05A01-02","id":"EXTREP-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Out","Returned","Overdue"],"title":"Status flow","logic":"Out → Returned → Overdue"},{"origin":"PM05A01-02","id":"EXTREP-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"PM05A01-02","id":"EXTREP-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"PM05A01-02","id":"EXTREP-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Equipment, Vendors (BP)"},{"origin":"PM05A01-02","id":"EXTREP-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"PM05A01-02","id":"EXTREP-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Maintenance, Stores"},{"origin":"PM05A01-02","id":"EXTREP-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"PM05A01-02","id":"EXTREP-REF-equipment","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"equipment","ref":"eq","title":"Equipment must exist","logic":"Equipment must exist in Equipment; referenced records cannot be deleted"},{"origin":"PM05A01-02","id":"EXTREP-REF-vendor","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"vendor","ref":"vend","title":"Vendor must exist","logic":"Vendor must exist in Vendors (BP); referenced records cannot be deleted"},{"origin":"PM05A01-02","id":"EXTREP-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["gatePass"],"title":"Unique Gate pass","logic":"Duplicate keys are rejected"}]

export const extrepRows: EquipmentSentOutForRepair[] = [
  {"gatePass":"RGP-301","equipment":"EQ10008","vendor":"V20010","item":"Spindle","sentOn":"2026-11-21","expectedBack":"2026-12-14","returned":"Yes","status":"Out","createdBy":"H. Mehta","createdOn":"2026-10-07","changedOn":"2026-12-09"},
  {"gatePass":"RGP-302","equipment":"EQ10023","vendor":"V20006","item":"Hydraulic pump","sentOn":"2026-11-13","expectedBack":"2026-12-13","returned":"No","status":"Returned","createdBy":"S. Kulkarni","createdOn":"2026-09-12","changedOn":"2026-11-14"},
  {"gatePass":"RGP-303","equipment":"EQ10004","vendor":"V20002","item":"Spindle","sentOn":"2026-11-18","expectedBack":"2026-12-31","returned":"Yes","status":"Out","createdBy":"A. Verma","createdOn":"2026-11-26","changedOn":"2026-12-12"},
  {"gatePass":"RGP-304","equipment":"EQ10004","vendor":"V20004","item":"Spindle","sentOn":"2026-11-25","expectedBack":"2026-12-29","returned":"No","status":"Out","createdBy":"J. Bhatia","createdOn":"2026-10-12","changedOn":"2026-11-15"},
  {"gatePass":"RGP-305","equipment":"EQ10014","vendor":"V20007","item":"Hydraulic pump","sentOn":"2026-11-27","expectedBack":"2026-12-14","returned":"No","status":"Out","createdBy":"N. Gupta","createdOn":"2026-09-07","changedOn":"2026-11-16"},
  {"gatePass":"RGP-306","equipment":"EQ10014","vendor":"V20005","item":"Hydraulic pump","sentOn":"2026-12-05","expectedBack":"2026-12-26","returned":"No","status":"Returned","createdBy":"T. Nair","createdOn":"2026-10-01","changedOn":"2026-12-10"},
  {"gatePass":"RGP-307","equipment":"EQ10023","vendor":"V20009","item":"Servo motor","sentOn":"2026-11-26","expectedBack":"2026-12-24","returned":"Yes","status":"Out","createdBy":"P. Iyer","createdOn":"2026-11-28","changedOn":"2026-12-13"},
  {"gatePass":"RGP-308","equipment":"EQ10021","vendor":"V20009","item":"PLC card","sentOn":"2026-12-05","expectedBack":"2026-12-22","returned":"Yes","status":"Out","createdBy":"R. Sharma","createdOn":"2026-08-29","changedOn":"2026-11-18"},
  {"gatePass":"RGP-309","equipment":"EQ10013","vendor":"V20009","item":"PLC card","sentOn":"2026-12-07","expectedBack":"2026-12-27","returned":"No","status":"Returned","createdBy":"J. Bhatia","createdOn":"2026-10-22","changedOn":"2026-11-23"},
  {"gatePass":"RGP-310","equipment":"EQ10023","vendor":"V20006","item":"Servo motor","sentOn":"2026-11-08","expectedBack":"2026-12-31","returned":"Yes","status":"Out","createdBy":"D. Singh","createdOn":"2026-09-28","changedOn":"2026-12-03"}
]
