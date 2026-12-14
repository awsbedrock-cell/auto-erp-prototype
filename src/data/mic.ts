// Entity: Inspection characteristics — QM01 - Quality Master Data. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface InspectionCharacteristic {
  char: string
  description: string
  type: string
  lsl: number
  target: number
  usl: number
  unit: string
  gauge: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const micMeta: EntityMeta = {"key":"mic","file":"mic","type":"InspectionCharacteristic","title":"Inspection characteristics","module":"QM","area":"QM01 - Quality Master Data","idField":"char","master":true,"report":false,"transactional":false,"origins":["QM01A01-01"],"fields":[{"name":"char","label":"Char.","kind":"id","prefix":"MIC-"},{"name":"description","label":"Description","kind":"pick","options":["Hole diameter","Overall length","Flatness","Bend angle","Coating thickness","Hardness HRC","Weld nugget dia","Salt spray hrs","Burr height","Thread go/no-go"]},{"name":"type","label":"Type","kind":"pick","options":["Quantitative","Qualitative"]},{"name":"lsl","label":"LSL","kind":"num"},{"name":"target","label":"Target","kind":"num"},{"name":"usl","label":"USL","kind":"num"},{"name":"unit","label":"Unit","kind":"pick","options":["mm","µm","HRC","°","hrs"]},{"name":"gauge","label":"Gauge","kind":"ref","ref":"gauge"},{"name":"status","label":"Status","kind":"st","options":["Active"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const micSpec: EntitySpec = {"char":{"label":"Char.","required":true},"description":{"label":"Description","required":true,"enum":["Hole diameter","Overall length","Flatness","Bend angle","Coating thickness","Hardness HRC","Weld nugget dia","Salt spray hrs","Burr height","Thread go/no-go"]},"type":{"label":"Type","enum":["Quantitative","Qualitative"]},"lsl":{"label":"LSL","type":"number","min":0},"target":{"label":"Target","type":"number","min":0},"usl":{"label":"USL","type":"number","min":0},"unit":{"label":"Unit","enum":["mm","µm","HRC","°","hrs"]},"gauge":{"label":"Gauge"},"status":{"label":"Status","enum":["Active"]}}

export const micRules: RuleSpec[] = [{"origin":"QM01A01-01","id":"MIC-NUM","cls":"numbering","kind":"numbering","title":"Auto number Char.","logic":"Next number = highest MIC-… + 1, gap-free","field":"char","prefix":"MIC-","start":100},{"origin":"QM01A01-01","id":"MIC-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"QM01A01-01","id":"MIC-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Active"],"title":"Status flow","logic":"Active"},{"origin":"QM01A01-01","id":"MIC-REQ","cls":"completeness / maker-checker","kind":"spec","title":"Complete before save","logic":"All mandatory fields filled before save"},{"origin":"QM01A01-01","id":"MIC-XREF","cls":"cross-entity effects","kind":"effect","check":"logOnRefs","title":"Activity logged on linked records","logic":"Save or status change is written to the change log of Gauges and instruments"},{"origin":"QM01A01-01","id":"MIC-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Quality Engineer"},{"origin":"QM01A01-01","id":"MIC-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"QM01A01-01","id":"MIC-REF-gauge","cls":"referential integrity","kind":"guard","on":"save","check":"refExists","field":"gauge","ref":"gauge","title":"Gauge must exist","logic":"Gauge must exist in Gauges and instruments; referenced records cannot be deleted"},{"origin":"QM01A01-01","id":"MIC-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["char"],"title":"Unique Char.","logic":"Duplicate keys are rejected"}]

export const micRows: InspectionCharacteristic[] = [
  {"char":"MIC-101","description":"Bend angle","type":"Qualitative","lsl":5.05,"target":24.31,"usl":57.85,"unit":"hrs","gauge":"G-1019","status":"Active","createdBy":"A. Verma","createdOn":"2026-10-10","changedOn":"2026-12-04"},
  {"char":"MIC-102","description":"Salt spray hrs","type":"Qualitative","lsl":3.98,"target":31.29,"usl":53.54,"unit":"hrs","gauge":"G-1018","status":"Active","createdBy":"A. Verma","createdOn":"2026-12-08","changedOn":"2026-11-22"},
  {"char":"MIC-103","description":"Overall length","type":"Quantitative","lsl":2.66,"target":20.52,"usl":13.91,"unit":"HRC","gauge":"G-1002","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-07","changedOn":"2026-12-03"},
  {"char":"MIC-104","description":"Overall length","type":"Qualitative","lsl":7.61,"target":44.23,"usl":27.68,"unit":"HRC","gauge":"G-1019","status":"Active","createdBy":"V. Patil","createdOn":"2026-11-16","changedOn":"2026-11-24"},
  {"char":"MIC-105","description":"Salt spray hrs","type":"Quantitative","lsl":7.39,"target":33.07,"usl":42.83,"unit":"HRC","gauge":"G-1006","status":"Active","createdBy":"D. Singh","createdOn":"2026-11-02","changedOn":"2026-11-19"},
  {"char":"MIC-106","description":"Burr height","type":"Qualitative","lsl":9.04,"target":46.36,"usl":24.49,"unit":"mm","gauge":"G-1010","status":"Active","createdBy":"A. Verma","createdOn":"2026-12-13","changedOn":"2026-12-02"},
  {"char":"MIC-107","description":"Burr height","type":"Qualitative","lsl":2.1,"target":49.52,"usl":40.69,"unit":"HRC","gauge":"G-1019","status":"Active","createdBy":"H. Mehta","createdOn":"2026-12-01","changedOn":"2026-11-20"},
  {"char":"MIC-108","description":"Hardness HRC","type":"Quantitative","lsl":4.28,"target":17.66,"usl":26.96,"unit":"hrs","gauge":"G-1005","status":"Active","createdBy":"R. Sharma","createdOn":"2026-09-08","changedOn":"2026-11-24"},
  {"char":"MIC-109","description":"Flatness","type":"Qualitative","lsl":1.4,"target":22.13,"usl":19.46,"unit":"°","gauge":"G-1010","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-10-19","changedOn":"2026-12-11"},
  {"char":"MIC-110","description":"Bend angle","type":"Quantitative","lsl":6.35,"target":37.26,"usl":41.02,"unit":"hrs","gauge":"G-1020","status":"Active","createdBy":"M. Joshi","createdOn":"2026-09-23","changedOn":"2026-12-11"},
  {"char":"MIC-111","description":"Weld nugget dia","type":"Quantitative","lsl":5.43,"target":48.02,"usl":11.67,"unit":"°","gauge":"G-1027","status":"Active","createdBy":"P. Iyer","createdOn":"2026-09-15","changedOn":"2026-12-03"},
  {"char":"MIC-112","description":"Coating thickness","type":"Quantitative","lsl":0.02,"target":19.64,"usl":37.88,"unit":"µm","gauge":"G-1023","status":"Active","createdBy":"H. Mehta","createdOn":"2026-11-13","changedOn":"2026-11-28"},
  {"char":"MIC-113","description":"Overall length","type":"Qualitative","lsl":0.09,"target":22.37,"usl":46.29,"unit":"µm","gauge":"G-1017","status":"Active","createdBy":"A. Verma","createdOn":"2026-08-20","changedOn":"2026-11-20"},
  {"char":"MIC-114","description":"Coating thickness","type":"Qualitative","lsl":0.56,"target":11.88,"usl":29.55,"unit":"hrs","gauge":"G-1025","status":"Active","createdBy":"A. Verma","createdOn":"2026-11-12","changedOn":"2026-12-12"},
  {"char":"MIC-115","description":"Overall length","type":"Quantitative","lsl":2.31,"target":23.68,"usl":17.19,"unit":"mm","gauge":"G-1012","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-08-23","changedOn":"2026-12-04"},
  {"char":"MIC-116","description":"Coating thickness","type":"Quantitative","lsl":6.7,"target":49.13,"usl":10.5,"unit":"HRC","gauge":"G-1027","status":"Active","createdBy":"P. Iyer","createdOn":"2026-10-03","changedOn":"2026-11-28"},
  {"char":"MIC-117","description":"Flatness","type":"Quantitative","lsl":6.15,"target":15.24,"usl":30.67,"unit":"mm","gauge":"G-1009","status":"Active","createdBy":"R. Sharma","createdOn":"2026-10-03","changedOn":"2026-11-20"},
  {"char":"MIC-118","description":"Thread go/no-go","type":"Qualitative","lsl":6.51,"target":9.72,"usl":22.77,"unit":"°","gauge":"G-1019","status":"Active","createdBy":"N. Gupta","createdOn":"2026-11-30","changedOn":"2026-11-26"},
  {"char":"MIC-119","description":"Overall length","type":"Quantitative","lsl":6.45,"target":6.09,"usl":34.45,"unit":"HRC","gauge":"G-1002","status":"Active","createdBy":"S. Kulkarni","createdOn":"2026-08-17","changedOn":"2026-11-20"},
  {"char":"MIC-120","description":"Overall length","type":"Qualitative","lsl":5.44,"target":27.47,"usl":46.17,"unit":"°","gauge":"G-1011","status":"Active","createdBy":"T. Nair","createdOn":"2026-11-27","changedOn":"2026-11-26"},
  {"char":"MIC-121","description":"Coating thickness","type":"Quantitative","lsl":0.96,"target":31.91,"usl":47.25,"unit":"µm","gauge":"G-1010","status":"Active","createdBy":"J. Bhatia","createdOn":"2026-11-07","changedOn":"2026-11-22"},
  {"char":"MIC-122","description":"Salt spray hrs","type":"Quantitative","lsl":7.36,"target":15.59,"usl":46.69,"unit":"HRC","gauge":"G-1004","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-09","changedOn":"2026-11-18"},
  {"char":"MIC-123","description":"Hardness HRC","type":"Quantitative","lsl":9.9,"target":32.37,"usl":57.23,"unit":"µm","gauge":"G-1019","status":"Active","createdBy":"R. Sharma","createdOn":"2026-12-03","changedOn":"2026-11-15"},
  {"char":"MIC-124","description":"Hardness HRC","type":"Quantitative","lsl":7.08,"target":7.74,"usl":53.05,"unit":"hrs","gauge":"G-1005","status":"Active","createdBy":"T. Nair","createdOn":"2026-10-26","changedOn":"2026-11-22"},
  {"char":"MIC-125","description":"Hardness HRC","type":"Quantitative","lsl":9.83,"target":12.81,"usl":54.12,"unit":"hrs","gauge":"G-1019","status":"Active","createdBy":"N. Gupta","createdOn":"2026-09-10","changedOn":"2026-12-04"},
  {"char":"MIC-126","description":"Hole diameter","type":"Quantitative","lsl":8.96,"target":43.41,"usl":32.88,"unit":"HRC","gauge":"G-1008","status":"Active","createdBy":"D. Singh","createdOn":"2026-10-19","changedOn":"2026-11-19"},
  {"char":"MIC-127","description":"Thread go/no-go","type":"Quantitative","lsl":4.04,"target":18.19,"usl":57.29,"unit":"HRC","gauge":"G-1022","status":"Active","createdBy":"H. Mehta","createdOn":"2026-11-11","changedOn":"2026-11-15"},
  {"char":"MIC-128","description":"Weld nugget dia","type":"Qualitative","lsl":9.42,"target":49.21,"usl":56.04,"unit":"hrs","gauge":"G-1025","status":"Active","createdBy":"D. Singh","createdOn":"2026-10-28","changedOn":"2026-12-09"},
  {"char":"MIC-129","description":"Weld nugget dia","type":"Qualitative","lsl":3.74,"target":24.99,"usl":47.35,"unit":"HRC","gauge":"G-1016","status":"Active","createdBy":"N. Gupta","createdOn":"2026-08-17","changedOn":"2026-12-11"},
  {"char":"MIC-130","description":"Salt spray hrs","type":"Qualitative","lsl":1.18,"target":9.83,"usl":36.17,"unit":"mm","gauge":"G-1014","status":"Active","createdBy":"N. Gupta","createdOn":"2026-10-09","changedOn":"2026-11-16"}
]
