import type { EntitySpec } from "../app/lib/validation"

export interface GlRecord {
  "gl_account": string
  "description": string
  "account_group": string
  "open_item_managed": string
  "recon_account_for": string
  "tax_category": string
  "blocked": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "gl_account": {
    "label": "GL account",
    "required": true
  },
  "description": {
    "label": "Description",
    "required": true
  },
  "account_group": {
    "label": "Account group",
    "required": false
  },
  "open_item_managed": {
    "label": "Open item managed",
    "required": false
  },
  "recon_account_for": {
    "label": "Recon account for",
    "required": false
  },
  "tax_category": {
    "label": "Tax category",
    "required": false
  },
  "blocked": {
    "label": "Blocked",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "gl",
  validation,
  rows: [] as GlRecord[],
  registration: ["FI","gl","GL accounts","FI01 - Accounting Master Data","GL account*|id:GL:0;Description*|txt;Account group|pick:Assets,Liabilities,Income,Expense,Equity;Open item managed|bool:.4;Recon account for|pick:—,Vendors,Customers,Assets;Tax category|pick:—,Input GST,Output GST,TDS;Blocked|bool:.05;Status|st:Active",30,{"rows":[["110100","Land and building","Assets"],["110300","Plant and machinery","Assets"],["110350","Dies and tools (own)","Assets"],["110900","Asset under construction","Assets"],["120100","Raw material inventory","Assets"],["120300","FG inventory","Assets"],["120500","Stock at jobworker","Assets"],["130100","Trade receivables – OEM","Assets","Yes","Customers"],["130500","Tooling advance – vendors","Assets","Yes"],["140100","Input CGST","Assets","Yes","—","Input GST"],["140110","Input SGST","Assets","Yes","—","Input GST"],["140120","Input IGST","Assets","Yes","—","Input GST"],["210100","Trade payables – domestic","Liabilities","Yes","Vendors"],["210110","Trade payables – MSME","Liabilities","Yes","Vendors"],["210300","GR/IR clearing","Liabilities","Yes"],["220100","Output CGST","Liabilities","Yes","—","Output GST"],["220110","Output SGST","Liabilities","Yes","—","Output GST"],["220120","Output IGST","Liabilities","Yes","—","Output GST"],["220500","TDS payable 194C","Liabilities","Yes","—","TDS"],["220510","TDS payable 194Q","Liabilities","Yes","—","TDS"],["220600","TCS payable 206C(1)","Liabilities","Yes"],["230100","Term loan – SBI","Liabilities"],["310100","Sales – OEM domestic","Income"],["310200","Sales – export","Income"],["310300","Scrap sales","Income"],["310400","Tooling recovery income","Income"],["410100","RM consumption","Expense"],["410500","Jobwork charges","Expense"],["420100","Power and fuel","Expense"],["430100","Freight outward","Expense"]]}] as const
}
