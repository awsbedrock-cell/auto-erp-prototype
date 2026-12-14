// Demo calendar, people and planning constants used by the sample data.
export interface DemoCalendar { today: string; fiscalYear: string }
export const demoCalendar: DemoCalendar = { today: "2026-12-14", fiscalYear: '2026-27' }
export const demoPeople: string[] = ["R. Sharma","A. Verma","S. Kulkarni","P. Iyer","N. Gupta","K. Reddy","M. Joshi","V. Patil","D. Singh","H. Mehta","T. Nair","J. Bhatia"]
export const rawMaterialOf: Record<string, string> = {"BRK-1023":"RM-CR12","BRK-1024":"RM-CR12","BRK-2101":"RM-HR25","CRM-3301":"RM-HR30","SEAT-4410":"RM-CR16","HNG-5502":"RM-HR25","PNL-6101":"RM-CR16","BRK-7203":"RM-GI08","MNT-8104":"RM-HR25","PLT-9001":"RM-GI08","SHF-2201":"RM-EN8R","HSG-2305":"RM-ALC1"}
export const weeklyVolume: Record<string, number> = {"BRK-1023":8000,"BRK-1024":8000,"BRK-2101":2600,"CRM-3301":1400,"SEAT-4410":9000,"HNG-5502":3200,"PNL-6101":1800,"BRK-7203":5200,"MNT-8104":1500,"PLT-9001":4200,"SHF-2201":2400,"HSG-2305":600}
export const distanceKm: Record<string, number> = { Haryana: 28, Maharashtra: 1410, Gujarat: 960, 'Tamil Nadu': 2240, Rajasthan: 110 }
export const transporters: string[] = ['Sai Road Carriers', 'Own vehicle']
export const jobworkMaterials: string[] = ['RBK-1023', 'SHF-2201', 'HSG-2305']
export const shifts: string[] = ['A', 'B', 'C']
export const millTcStatuses: string[] = ['Verified', 'Pending']
