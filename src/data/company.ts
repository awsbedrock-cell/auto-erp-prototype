// Demo company shown when no real brand is configured (see config/brand.ts and .env.example).
export interface DemoCompany { name: string; mark: string; supplierCode: string; jurisdiction: string; lutNo: string }
export const demoCompany: DemoCompany = {
  name: 'Vikram Autocomp Pvt Ltd',
  mark: 'V',
  supplierCode: 'VAC-0612',
  jurisdiction: 'Gurugram',
  lutNo: 'AD0612260001234',
}
