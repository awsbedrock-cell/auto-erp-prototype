import type { EntitySpec } from "../app/lib/validation"

export interface BankRecord {
  "house_bank": string
  "bank_name": string
  "account_id": string
  "account_no": string
  "ifsc": string
  "gl_account": string
  "host_to_host": string
  "type": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "house_bank": {
    "label": "House bank",
    "required": true
  },
  "bank_name": {
    "label": "Bank name",
    "required": true
  },
  "account_id": {
    "label": "Account ID",
    "required": false
  },
  "account_no": {
    "label": "Account no.",
    "required": false
  },
  "ifsc": {
    "label": "IFSC",
    "required": true
  },
  "gl_account": {
    "label": "GL account",
    "required": false
  },
  "host_to_host": {
    "label": "Host-to-host",
    "required": false
  },
  "type": {
    "label": "Type",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "bank",
  validation,
  rows: [] as BankRecord[],
  registration: ["FI","bank","House banks","FI01 - Accounting Master Data","House bank*|id:HB:0;Bank name*|txt;Account ID|txt;Account no.|txt;IFSC*|txt;GL account|ref:gl;Host-to-host|bool:.6;Type|pick:Current,Cash credit,EEFC;Status|st:Active",4,{"rows":[["SBI01","State Bank of India – Manesar","CA01","3854xxxx221","SBIN0012345"],["HDF01","HDFC Bank – Gurugram","CC01","5010xxxx889","HDFC0000123"],["ICI01","ICICI Bank – Pune","CA02","0012xxxx441","ICIC0000045"],["SBI02","SBI – EEFC USD","EF01","3999xxxx112","SBIN0012345"]]}] as const
}
