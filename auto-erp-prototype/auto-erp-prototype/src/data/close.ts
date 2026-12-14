import type { EntitySpec } from "../app/lib/validation"

export interface CloseRecord {
  "task": string
  "owner": string
  "due_day": string
  "done_on": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "task": {
    "label": "Task",
    "required": true
  },
  "owner": {
    "label": "Owner",
    "required": false
  },
  "due_day": {
    "label": "Due day",
    "required": false
  },
  "done_on": {
    "label": "Done on",
    "required": false,
    "type": "date"
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "close",
  validation,
  rows: [] as CloseRecord[],
  registration: ["FI","close","Month-end close checklist","FI08 - Period End Closing","Task*|pick:GR/IR clearing,Depreciation run,FX revaluation,Accruals and provisions,Inventory valuation,WIP calculation,Variance settlement,Allocation cycles,Open next period,TB review,Intercompany recon,GST reconciliation;Owner|person;Due day|pick:WD1,WD2,WD3;Done on|date:-3:0;Status|st:Done,Open,Overdue",12,{}] as const
}
