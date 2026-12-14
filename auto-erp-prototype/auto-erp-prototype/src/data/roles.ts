import type { EntitySpec } from "../app/lib/validation"

export interface RolesRecord {
  "role": string
  "module": string
  "activity": string
  "org_level": string
  "segregation_of_duties_check": string
  "status": string
  "created_by": string
  "created_on": string
  "changed_on": string
 }

export const validation: EntitySpec = {
  "role": {
    "label": "Role",
    "required": true
  },
  "module": {
    "label": "Module",
    "required": false
  },
  "activity": {
    "label": "Activity",
    "required": false
  },
  "org_level": {
    "label": "Org level",
    "required": false
  },
  "segregation_of_duties_check": {
    "label": "Segregation of duties check",
    "required": false
  },
  "status": {
    "label": "Status",
    "required": false
  }
}
export const entity = {
  key: "roles",
  validation,
  rows: [] as RolesRecord[],
  registration: ["ADM","roles","Roles and authorisations","ADM01 - Users and roles","Role*|pick:Plant Head,Sales Admin,PPC Planner,Stores,Quality Engineer,Finance,Maintenance,NPD Engineer,Purchase,CFO;Module|pick:SD,MM,PP,QM,PM,FI,CO,PS,CRM;Activity|pick:Create,Change,Display,Approve,Post,Release;Org level|pick:Company,Plant,Storage loc,Sales org;Segregation of duties check|bool:.8;Status|st:Active",40,{}] as const
}
