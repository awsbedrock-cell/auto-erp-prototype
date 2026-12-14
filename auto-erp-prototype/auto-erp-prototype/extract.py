import openpyxl,json,sys
wb=openpyxl.load_workbook(sys.argv[1],data_only=True)
acts=[]
for m in ['FI','CO','MM','SD','PP','QM','PM','PS','CRM']:
    for r in wb[m].iter_rows(min_row=5,values_only=True):
        if r[3]: acts.append(dict(m=m,l2=r[0],l3=r[1],l4=r[2],l5=r[3],what=r[4],uc=r[5],who=r[6],tc=r[7],fit=r[8],reuse=r[9]))
sc=[dict(s=r[0],n=r[1],what=r[2],m=r[3],act=r[4],who=r[5],out=r[6],story=r[7]) for r in wb['E2E Scenarios'].iter_rows(min_row=5,values_only=True) if r[0]]
gaps=[dict(id=r[0],type=r[1],title=r[2],m=r[3],code=r[4],what=r[5],reuse=r[6],lvl=r[7],phase=r[8]) for r in wb['RICEFW Gap List'].iter_rows(min_row=5,values_only=True) if r[0]]
kpis=[dict(m=r[0],k=r[1],f=r[2],ex=r[3],src=r[4],freq=r[5],own=r[6]) for r in wb['KPIs'].iter_rows(min_row=5,values_only=True) if r[0]]
open(sys.argv[2],'w').write('const BPML='+json.dumps(dict(acts=acts,sc=sc,gaps=gaps,kpis=kpis),ensure_ascii=False)+';')
print(len(acts),len(sc),len(gaps),len(kpis))
