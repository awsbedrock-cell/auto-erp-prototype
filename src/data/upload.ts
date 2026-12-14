// Entity: Data migration / upload log — ADM04 - Data Migration. Generated from the BPML prototype; edit rows freely, keep field names.
import type { EntitySpec } from '../lib/validation'
import type { EntityMeta, RuleSpec } from './types'

export interface DataMigrationUploadLog {
  upload: string
  object: string
  rows: number
  passed: number
  errors: number
  runBy: string
  runOn: string
  mode: string
  status: string
  createdBy: string
  createdOn: string
  changedOn: string
}

export const uploadMeta: EntityMeta = {"key":"upload","file":"upload","type":"DataMigrationUploadLog","title":"Data migration / upload log","module":"ADM","area":"ADM04 - Data Migration","idField":"upload","master":false,"report":true,"transactional":false,"origins":[],"fields":[{"name":"upload","label":"Upload","kind":"id","prefix":"UP-"},{"name":"object","label":"Object","kind":"pick","options":["GL master","Cost centres","Customer BP","Vendor BP","Material master","BOM","Routing","Info records","Open POs","Open SAs","Opening stock with batch","Open AR items","Open AP items","GL balances","Fixed assets","Inspection plans","Equipment & plans","Projects & WBS","Price conditions"]},{"name":"rows","label":"Rows","kind":"qty"},{"name":"passed","label":"Passed","kind":"qty"},{"name":"errors","label":"Errors","kind":"qty"},{"name":"runBy","label":"Run by","kind":"person"},{"name":"runOn","label":"Run on","kind":"date"},{"name":"mode","label":"Mode","kind":"pick","options":["Test run","Live"]},{"name":"status","label":"Status","kind":"st","options":["Posted","Error","Test OK"]},{"name":"createdBy","label":"Created by","kind":"person","audit":true},{"name":"createdOn","label":"Created on","kind":"date","audit":true},{"name":"changedOn","label":"Changed on","kind":"date","audit":true}]}

export const uploadSpec: EntitySpec = {"upload":{"label":"Upload","required":true},"object":{"label":"Object","enum":["GL master","Cost centres","Customer BP","Vendor BP","Material master","BOM","Routing","Info records","Open POs","Open SAs","Opening stock with batch","Open AR items","Open AP items","GL balances","Fixed assets","Inspection plans","Equipment & plans","Projects & WBS","Price conditions"]},"rows":{"label":"Rows","type":"number","min":0},"passed":{"label":"Passed","type":"number","min":0},"errors":{"label":"Errors","type":"number","min":0},"runBy":{"label":"Run by"},"runOn":{"label":"Run on","type":"date"},"mode":{"label":"Mode","enum":["Test run","Live"]},"status":{"label":"Status","enum":["Posted","Error","Test OK"]}}

export const uploadRules: RuleSpec[] = [{"origin":"","id":"UPLOAD-NUM","cls":"numbering","kind":"numbering","title":"Auto number Upload","logic":"Next number = highest UP-… + 1, gap-free","field":"upload","prefix":"UP-","start":100},{"origin":"","id":"UPLOAD-SPEC","cls":"field validation","kind":"spec","title":"Field formats and mandatory fields","logic":"Every field checked against the entity spec (lib/validation.ts) on save"},{"origin":"","id":"UPLOAD-FLOW","cls":"status flow","kind":"flow","field":"status","states":["Posted","Error","Test OK"],"title":"Status flow","logic":"Posted → Error → Test OK"},{"origin":"","id":"UPLOAD-MC","cls":"completeness / maker-checker","kind":"guard","on":"approve","check":"makerChecker","title":"Creator cannot approve","logic":"The user who created the record cannot set it to an approved / posted state"},{"origin":"","id":"UPLOAD-AGE","cls":"computed / derived","kind":"compute","target":"daysInStatus","expr":{"op":"daysSince","args":["changedOn"]},"title":"Days in current status","logic":"Today − changed on"},{"origin":"","id":"UPLOAD-AGEING","cls":"time-based jobs","kind":"flag","check":"openTooLong","field":"status","value":30,"title":"Open more than 30 days","logic":"Open / pending records older than 30 days are flagged"},{"origin":"","id":"UPLOAD-RBAC","cls":"access","kind":"access","title":"Role-based access","logic":"Rights from BPML “Who does it”: Superadmin only"},{"origin":"","id":"UPLOAD-AUDIT","cls":"audit / versioning","kind":"effect","check":"auditTrail","title":"Change log","logic":"Created by / on and changed on kept; every change logged"},{"origin":"","id":"UPLOAD-UNIQ","cls":"idempotency / duplicates","kind":"unique","fields":["upload"],"title":"Unique Upload","logic":"Duplicate keys are rejected"}]

export const uploadRows: DataMigrationUploadLog[] = [
  {"upload":"UP-101","object":"BOM","rows":1508,"passed":2483,"errors":7,"runBy":"V. Patil","runOn":"2026-11-03","mode":"Test run","status":"Error","createdBy":"K. Reddy","createdOn":"2026-09-26","changedOn":"2026-11-30"},
  {"upload":"UP-102","object":"Opening stock with batch","rows":3273,"passed":1510,"errors":0,"runBy":"D. Singh","runOn":"2026-11-30","mode":"Test run","status":"Error","createdBy":"H. Mehta","createdOn":"2026-10-16","changedOn":"2026-12-11"},
  {"upload":"UP-103","object":"GL balances","rows":5610,"passed":1490,"errors":3,"runBy":"S. Kulkarni","runOn":"2026-10-27","mode":"Test run","status":"Posted","createdBy":"N. Gupta","createdOn":"2026-11-10","changedOn":"2026-11-30"},
  {"upload":"UP-104","object":"Projects & WBS","rows":3979,"passed":1720,"errors":29,"runBy":"V. Patil","runOn":"2026-11-20","mode":"Test run","status":"Error","createdBy":"R. Sharma","createdOn":"2026-11-13","changedOn":"2026-11-19"},
  {"upload":"UP-105","object":"GL balances","rows":6327,"passed":6256,"errors":24,"runBy":"V. Patil","runOn":"2026-11-13","mode":"Live","status":"Posted","createdBy":"M. Joshi","createdOn":"2026-10-07","changedOn":"2026-12-08"},
  {"upload":"UP-106","object":"Cost centres","rows":4892,"passed":5077,"errors":23,"runBy":"A. Verma","runOn":"2026-10-14","mode":"Test run","status":"Posted","createdBy":"M. Joshi","createdOn":"2026-11-30","changedOn":"2026-12-14"},
  {"upload":"UP-107","object":"Projects & WBS","rows":1843,"passed":734,"errors":33,"runBy":"S. Kulkarni","runOn":"2026-11-23","mode":"Live","status":"Posted","createdBy":"A. Verma","createdOn":"2026-11-24","changedOn":"2026-12-02"},
  {"upload":"UP-108","object":"Info records","rows":4312,"passed":1143,"errors":5,"runBy":"J. Bhatia","runOn":"2026-12-12","mode":"Test run","status":"Posted","createdBy":"D. Singh","createdOn":"2026-09-11","changedOn":"2026-11-26"},
  {"upload":"UP-109","object":"Opening stock with batch","rows":7240,"passed":5149,"errors":26,"runBy":"J. Bhatia","runOn":"2026-11-15","mode":"Test run","status":"Error","createdBy":"M. Joshi","createdOn":"2026-09-12","changedOn":"2026-11-28"},
  {"upload":"UP-110","object":"Open AR items","rows":5637,"passed":7071,"errors":33,"runBy":"N. Gupta","runOn":"2026-11-29","mode":"Test run","status":"Posted","createdBy":"H. Mehta","createdOn":"2026-09-29","changedOn":"2026-11-20"},
  {"upload":"UP-111","object":"Projects & WBS","rows":4434,"passed":3857,"errors":25,"runBy":"M. Joshi","runOn":"2026-10-07","mode":"Test run","status":"Test OK","createdBy":"A. Verma","createdOn":"2026-09-02","changedOn":"2026-11-29"},
  {"upload":"UP-112","object":"Equipment & plans","rows":1336,"passed":5142,"errors":34,"runBy":"T. Nair","runOn":"2026-11-03","mode":"Test run","status":"Posted","createdBy":"M. Joshi","createdOn":"2026-09-18","changedOn":"2026-11-23"},
  {"upload":"UP-113","object":"Price conditions","rows":1723,"passed":6643,"errors":13,"runBy":"R. Sharma","runOn":"2026-09-19","mode":"Test run","status":"Error","createdBy":"A. Verma","createdOn":"2026-11-15","changedOn":"2026-12-02"},
  {"upload":"UP-114","object":"BOM","rows":6498,"passed":4704,"errors":11,"runBy":"R. Sharma","runOn":"2026-12-06","mode":"Test run","status":"Posted","createdBy":"V. Patil","createdOn":"2026-09-11","changedOn":"2026-11-28"},
  {"upload":"UP-115","object":"Open AP items","rows":1204,"passed":7822,"errors":7,"runBy":"A. Verma","runOn":"2026-10-24","mode":"Live","status":"Posted","createdBy":"K. Reddy","createdOn":"2026-10-01","changedOn":"2026-12-12"},
  {"upload":"UP-116","object":"Open POs","rows":830,"passed":2054,"errors":18,"runBy":"R. Sharma","runOn":"2026-10-02","mode":"Test run","status":"Test OK","createdBy":"P. Iyer","createdOn":"2026-10-26","changedOn":"2026-11-25"},
  {"upload":"UP-117","object":"Price conditions","rows":4338,"passed":2910,"errors":38,"runBy":"V. Patil","runOn":"2026-12-09","mode":"Test run","status":"Test OK","createdBy":"R. Sharma","createdOn":"2026-11-26","changedOn":"2026-11-25"},
  {"upload":"UP-118","object":"Material master","rows":3558,"passed":4809,"errors":23,"runBy":"J. Bhatia","runOn":"2026-10-26","mode":"Live","status":"Posted","createdBy":"D. Singh","createdOn":"2026-09-06","changedOn":"2026-11-29"},
  {"upload":"UP-119","object":"Cost centres","rows":216,"passed":4086,"errors":20,"runBy":"N. Gupta","runOn":"2026-11-17","mode":"Live","status":"Error","createdBy":"H. Mehta","createdOn":"2026-10-05","changedOn":"2026-12-04"},
  {"upload":"UP-120","object":"Equipment & plans","rows":7171,"passed":2205,"errors":8,"runBy":"D. Singh","runOn":"2026-09-30","mode":"Live","status":"Posted","createdBy":"D. Singh","createdOn":"2026-09-23","changedOn":"2026-11-29"},
  {"upload":"UP-121","object":"Customer BP","rows":3701,"passed":4716,"errors":27,"runBy":"P. Iyer","runOn":"2026-09-26","mode":"Test run","status":"Test OK","createdBy":"J. Bhatia","createdOn":"2026-08-27","changedOn":"2026-12-14"},
  {"upload":"UP-122","object":"Projects & WBS","rows":2607,"passed":5999,"errors":26,"runBy":"H. Mehta","runOn":"2026-10-18","mode":"Test run","status":"Error","createdBy":"J. Bhatia","createdOn":"2026-12-13","changedOn":"2026-11-18"},
  {"upload":"UP-123","object":"Price conditions","rows":177,"passed":5334,"errors":13,"runBy":"A. Verma","runOn":"2026-11-08","mode":"Live","status":"Posted","createdBy":"N. Gupta","createdOn":"2026-08-27","changedOn":"2026-11-27"},
  {"upload":"UP-124","object":"GL balances","rows":2228,"passed":5373,"errors":29,"runBy":"D. Singh","runOn":"2026-10-05","mode":"Live","status":"Posted","createdBy":"N. Gupta","createdOn":"2026-11-18","changedOn":"2026-11-30"},
  {"upload":"UP-125","object":"Equipment & plans","rows":2618,"passed":5766,"errors":4,"runBy":"V. Patil","runOn":"2026-11-12","mode":"Live","status":"Posted","createdBy":"P. Iyer","createdOn":"2026-10-13","changedOn":"2026-11-26"},
  {"upload":"UP-126","object":"Inspection plans","rows":2339,"passed":957,"errors":31,"runBy":"T. Nair","runOn":"2026-09-16","mode":"Live","status":"Test OK","createdBy":"P. Iyer","createdOn":"2026-09-07","changedOn":"2026-11-15"},
  {"upload":"UP-127","object":"BOM","rows":7874,"passed":674,"errors":17,"runBy":"S. Kulkarni","runOn":"2026-11-26","mode":"Live","status":"Posted","createdBy":"T. Nair","createdOn":"2026-09-17","changedOn":"2026-12-09"},
  {"upload":"UP-128","object":"Open POs","rows":7776,"passed":3906,"errors":35,"runBy":"J. Bhatia","runOn":"2026-11-10","mode":"Live","status":"Posted","createdBy":"S. Kulkarni","createdOn":"2026-09-18","changedOn":"2026-11-18"},
  {"upload":"UP-129","object":"Vendor BP","rows":224,"passed":1475,"errors":16,"runBy":"V. Patil","runOn":"2026-09-21","mode":"Test run","status":"Error","createdBy":"S. Kulkarni","createdOn":"2026-11-05","changedOn":"2026-12-14"},
  {"upload":"UP-130","object":"Material master","rows":7129,"passed":1298,"errors":20,"runBy":"M. Joshi","runOn":"2026-11-22","mode":"Live","status":"Posted","createdBy":"S. Kulkarni","createdOn":"2026-11-28","changedOn":"2026-11-14"}
]
