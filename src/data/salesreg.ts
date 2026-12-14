// Entity: Sales register (OEM-wise) — SD08 - Sales Reports. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface SalesRegister {
  month: string
  customer: string
  invoices: number
  qty: number
  taxable: number
  gst: number
  returns: number
  net: number
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const salesregMeta: EntityMeta = {"key":"salesreg","file":"salesreg","type":"SalesRegister","title":"Sales register (OEM-wise)","module":"SD","area":"SD08 - Sales Reports","idField":"month","master":false,"report":true,"transactional":false,"origins":["SD08A01-02"],"fields":[{"name":"month","label":"Month","kind":"pick","options":["Sep-26","Oct-26","Nov-26"]},{"name":"customer","label":"Customer","kind":"ref","ref":"cust"},{"name":"invoices","label":"Invoices","kind":"qty"},{"name":"qty","label":"Qty","kind":"qty"},{"name":"taxable","label":"Taxable ₹","kind":"money"},{"name":"gst","label":"GST ₹","kind":"money"},{"name":"returns","label":"Returns ₹","kind":"money"},{"name":"net","label":"Net ₹","kind":"money"},{"name":"status","label":"Status","kind":"st","options":["Final"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const salesregSpec: EntitySpec = {"month":{"label":"Month","required":true,"enum":["Sep-26","Oct-26","Nov-26"]},"customer":{"label":"Customer","required":true},"invoices":{"label":"Invoices","type":"number","min":0},"qty":{"label":"Qty","type":"number","min":0},"taxable":{"label":"Taxable ₹","type":"money","min":0},"gst":{"label":"GST ₹","type":"money","min":0},"returns":{"label":"Returns ₹","type":"money","min":0},"net":{"label":"Net ₹","type":"money","min":0},"status":{"label":"Status","enum":["Final"]}}

export const salesregRules: RuleSpec[] = [{"origin":"SD08A01-02","id":"SALESREG-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"SD08A01-02","id":"SALESREG-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Final"],"title":"Status flow","logic":"Final"},{"origin":"SD08A01-02","id":"SALESREG-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"SD08A01-02","id":"SALESREG-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"SD08A01-02","id":"SALESREG-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Customers (BP)"},{"origin":"SD08A01-02","id":"SALESREG-POST","cls":"ledger / settlement","kind":"effect","check":"postAccounting","on":"status","title":"Posting creates accounting document","logic":"Status Posted / Closed / Approved / Paid creates an accounting document"},{"origin":"SD08A01-02","id":"SALESREG-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"SD08A01-02","id":"SALESREG-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Sales, Finance"},{"origin":"SD08A01-02","id":"SALESREG-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"SD08A01-02","id":"SALESREG-REF-customer","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"customer","ref":"cust","title":"Customer must exist","logic":"Customer must exist in Customers (BP); referenced records cannot be deleted"}]

export const salesregRows: SalesRegister[] = [
  {"month":"Oct-26","customer":"C10001","invoices":275,"qty":52426,"taxable":3570253.5,"gst":1628424,"returns":259979.5,"net":3019022.5,"status":"Final","createdBy":"P. Iyer","createdOn":"2026-08-31","changedOn":"2026-11-25"},
  {"month":"Oct-26","customer":"C10012","invoices":64,"qty":84976,"taxable":2126125,"gst":3442218.5,"returns":113119.5,"net":27457911.5,"status":"Final","createdBy":"V. Patil","createdOn":"2026-09-11","changedOn":"2026-12-08"},
  {"month":"Nov-26","customer":"C10001","invoices":158,"qty":44564,"taxable":36969133,"gst":2873423.5,"returns":355121,"net":35592352,"status":"Final","createdBy":"H. Mehta","createdOn":"2026-12-08","changedOn":"2026-11-17"},
  {"month":"Nov-26","customer":"C10009","invoices":46,"qty":45891,"taxable":20133760.5,"gst":4764867,"returns":211352,"net":14259616,"status":"Final","createdBy":"V. Patil","createdOn":"2026-12-03","changedOn":"2026-11-28"},
  {"month":"Nov-26","customer":"C10009","invoices":93,"qty":49399,"taxable":15105695,"gst":4635619.5,"returns":135124,"net":17831432.5,"status":"Final","createdBy":"R. Sharma","createdOn":"2026-12-13","changedOn":"2026-12-02"},
  {"month":"Sep-26","customer":"C10007","invoices":101,"qty":18926,"taxable":30498289,"gst":5172621.5,"returns":288712.5,"net":21321644,"status":"Final","createdBy":"H. Mehta","createdOn":"2026-10-11","changedOn":"2026-12-12"},
  {"month":"Nov-26","customer":"C10008","invoices":292,"qty":5856,"taxable":2463539,"gst":2693463.5,"returns":94293.5,"net":29225949,"status":"Final","createdBy":"D. Singh","createdOn":"2026-08-20","changedOn":"2026-12-14"},
  {"month":"Oct-26","customer":"C10002","invoices":124,"qty":35921,"taxable":35821628.5,"gst":2523670,"returns":272994.5,"net":26091387,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-08-27","changedOn":"2026-12-06"},
  {"month":"Oct-26","customer":"C10006","invoices":150,"qty":37311,"taxable":38031966,"gst":6664372.5,"returns":235458,"net":30252558.5,"status":"Final","createdBy":"H. Mehta","createdOn":"2026-09-13","changedOn":"2026-11-29"},
  {"month":"Sep-26","customer":"C10008","invoices":137,"qty":77849,"taxable":3817957,"gst":1930235,"returns":202321,"net":11349902.5,"status":"Final","createdBy":"M. Joshi","createdOn":"2026-11-11","changedOn":"2026-12-13"},
  {"month":"Oct-26","customer":"C10006","invoices":133,"qty":49046,"taxable":4125176,"gst":4583948.5,"returns":202049.5,"net":11502377.5,"status":"Final","createdBy":"K. Reddy","createdOn":"2026-08-26","changedOn":"2026-11-23"},
  {"month":"Oct-26","customer":"C10007","invoices":275,"qty":64783,"taxable":26940017.5,"gst":6509677.5,"returns":323723,"net":27072441.5,"status":"Final","createdBy":"N. Gupta","createdOn":"2026-10-08","changedOn":"2026-12-12"},
  {"month":"Sep-26","customer":"C10002","invoices":45,"qty":85268,"taxable":4668965,"gst":5843729.5,"returns":49161.5,"net":7981986,"status":"Final","createdBy":"D. Singh","createdOn":"2026-09-12","changedOn":"2026-11-18"},
  {"month":"Oct-26","customer":"C10013","invoices":190,"qty":20492,"taxable":32868388,"gst":5484773.5,"returns":378925.5,"net":26977945.5,"status":"Final","createdBy":"P. Iyer","createdOn":"2026-10-04","changedOn":"2026-12-02"},
  {"month":"Nov-26","customer":"C10009","invoices":111,"qty":13804,"taxable":3640732.5,"gst":3960977,"returns":354967.5,"net":5483073.5,"status":"Final","createdBy":"T. Nair","createdOn":"2026-11-19","changedOn":"2026-12-04"},
  {"month":"Oct-26","customer":"C10002","invoices":263,"qty":24059,"taxable":25528180.5,"gst":6801464,"returns":275080,"net":38734142,"status":"Final","createdBy":"N. Gupta","createdOn":"2026-09-26","changedOn":"2026-11-27"},
  {"month":"Oct-26","customer":"C10007","invoices":205,"qty":73938,"taxable":35586823.5,"gst":620965,"returns":371157,"net":12266211,"status":"Final","createdBy":"V. Patil","createdOn":"2026-09-08","changedOn":"2026-11-23"},
  {"month":"Oct-26","customer":"C10007","invoices":28,"qty":76785,"taxable":25031399,"gst":605008,"returns":168441.5,"net":9193087.5,"status":"Final","createdBy":"M. Joshi","createdOn":"2026-09-25","changedOn":"2026-11-15"},
  {"month":"Oct-26","customer":"C10011","invoices":248,"qty":18088,"taxable":26598256.5,"gst":160580.5,"returns":185449,"net":23839945.5,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-08-27","changedOn":"2026-12-13"},
  {"month":"Nov-26","customer":"C10005","invoices":27,"qty":32301,"taxable":13320913.5,"gst":3745800,"returns":290559.5,"net":39209173.5,"status":"Final","createdBy":"N. Gupta","createdOn":"2026-11-19","changedOn":"2026-11-15"},
  {"month":"Nov-26","customer":"C10003","invoices":262,"qty":60566,"taxable":11763986.5,"gst":3099038.5,"returns":285459,"net":22419775,"status":"Final","createdBy":"M. Joshi","createdOn":"2026-09-17","changedOn":"2026-11-25"},
  {"month":"Oct-26","customer":"C10002","invoices":175,"qty":76270,"taxable":4634510,"gst":4289531.5,"returns":161320.5,"net":34480506,"status":"Final","createdBy":"S. Kulkarni","createdOn":"2026-08-31","changedOn":"2026-12-04"},
  {"month":"Sep-26","customer":"C10002","invoices":297,"qty":77348,"taxable":13808834.5,"gst":2461155,"returns":247482,"net":24402867,"status":"Final","createdBy":"K. Reddy","createdOn":"2026-10-02","changedOn":"2026-12-07"},
  {"month":"Nov-26","customer":"C10002","invoices":182,"qty":80130,"taxable":36337906.5,"gst":2733423,"returns":271848,"net":19640220.5,"status":"Final","createdBy":"D. Singh","createdOn":"2026-08-16","changedOn":"2026-12-09"},
  {"month":"Oct-26","customer":"C10006","invoices":68,"qty":23961,"taxable":23438308,"gst":1885944.5,"returns":91167.5,"net":6618018,"status":"Final","createdBy":"J. Bhatia","createdOn":"2026-10-23","changedOn":"2026-12-13"},
  {"month":"Sep-26","customer":"C10011","invoices":10,"qty":17095,"taxable":33165927.5,"gst":6070301,"returns":281952.5,"net":5852392.5,"status":"Final","createdBy":"A. Verma","createdOn":"2026-11-26","changedOn":"2026-11-21"},
  {"month":"Sep-26","customer":"C10010","invoices":233,"qty":89207,"taxable":32786790,"gst":3443477,"returns":376544,"net":29295441,"status":"Final","createdBy":"K. Reddy","createdOn":"2026-09-13","changedOn":"2026-12-07"},
  {"month":"Nov-26","customer":"C10011","invoices":88,"qty":12472,"taxable":6158835.5,"gst":3950614.5,"returns":332916,"net":22948100.5,"status":"Final","createdBy":"N. Gupta","createdOn":"2026-10-11","changedOn":"2026-11-19"},
  {"month":"Sep-26","customer":"C10008","invoices":203,"qty":15532,"taxable":20503574.5,"gst":4109935.5,"returns":322338,"net":16524668.5,"status":"Final","createdBy":"S. Kulkarni","createdOn":"2026-10-14","changedOn":"2026-11-17"},
  {"month":"Sep-26","customer":"C10004","invoices":26,"qty":82728,"taxable":8238404,"gst":421969,"returns":43994.5,"net":32347352,"status":"Final","createdBy":"R. Sharma","createdOn":"2026-08-22","changedOn":"2026-12-13"},
  {"month":"Oct-26","customer":"C10006","invoices":198,"qty":41410,"taxable":22711004,"gst":4179948.5,"returns":367335.5,"net":1726484.5,"status":"Final","createdBy":"P. Iyer","createdOn":"2026-08-28","changedOn":"2026-11-23"},
  {"month":"Oct-26","customer":"C10006","invoices":96,"qty":81526,"taxable":15505527.5,"gst":2570769,"returns":76670,"net":39334752,"status":"Final","createdBy":"T. Nair","createdOn":"2026-10-22","changedOn":"2026-12-12"},
  {"month":"Oct-26","customer":"C10008","invoices":198,"qty":40191,"taxable":34856448,"gst":5067328,"returns":332045.5,"net":603521,"status":"Final","createdBy":"V. Patil","createdOn":"2026-11-11","changedOn":"2026-11-17"},
  {"month":"Oct-26","customer":"C10007","invoices":227,"qty":15363,"taxable":39648179.5,"gst":247481.5,"returns":212991.5,"net":19870420,"status":"Final","createdBy":"K. Reddy","createdOn":"2026-11-14","changedOn":"2026-12-08"},
  {"month":"Oct-26","customer":"C10005","invoices":130,"qty":48175,"taxable":23044048.5,"gst":6185714,"returns":74771.5,"net":34925173,"status":"Final","createdBy":"T. Nair","createdOn":"2026-09-26","changedOn":"2026-11-17"},
  {"month":"Sep-26","customer":"C10008","invoices":238,"qty":6192,"taxable":4879931.5,"gst":2878990,"returns":55607,"net":2407902,"status":"Final","createdBy":"P. Iyer","createdOn":"2026-11-10","changedOn":"2026-11-16"}
]
