// RBAC: rights per entity and role, derived from BPML "Who does it" (data/traceability.ts).
import { rbac, roles } from '../data/traceability'
import { session } from '../store/session'
import { ROLE } from '../data/codes'

export const ROLE_LIST = ['Superadmin', ...Object.keys(roles).sort((a, b) => roles[b].acts - roles[a].acts)]
export function can(entity: string, perm: 'C' | 'U' | 'A' | 'P' | 'R') {
  if (session.role === ROLE.Superadmin) return true
  const r = rbac[entity]; if (!r) return perm === 'R'
  const s = r[session.role]; if (!s) return false
  return s.includes(perm) || (perm === 'U' && s.includes('C'))
}
