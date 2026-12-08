import openpyxl, json
from collections import defaultdict
X='/home/claude/sce-lab/data/sce_public/FRBNY-SCE-Data_2026-11.xlsx'
D='/home/claude/sce-lab/dashboard/data/'
S=json.load(open(D+'sce_human_series.json')); M={r['month']:r for r in json.load(open(D+'sce_human.json'))}
wb=openpyxl.load_workbook(X,read_only=True,data_only=True)
sheets={ws.title.strip():[list(r) for r in ws.iter_rows(values_only=True)] for ws in wb.worksheets}
# A. every value equals the raw cell
nbad=0; ncell=0
for s in S:
    rows=sheets[s['sheet']]; j=s['col']-1
    first=next(i for i,r in enumerate(rows) if isinstance(r[0],(int,float)) and r[0]>200000)
    for r in rows[first:]:
        mo=f"{int(r[0])//100:04d}-{int(r[0])%100:02d}"
        v=r[j] if j<len(r) else None
        got=M.get(mo,{}).get(s['id'])
        if isinstance(v,(int,float)):
            ncell+=1
            if got is None or abs(got-v)>0.0006: nbad+=1
        elif got is not None: nbad+=1
print('A. cells checked',ncell,'mismatches',nbad)
# B. header text at the column, printed for a human check of mapping (one line per distinct mapping)
seen=set()
out=[]
for s in S:
    rows=sheets[s['sheet']]; j=s['col']-1
    first=next(i for i,r in enumerate(rows) if isinstance(r[0],(int,float)) and r[0]>200000)
    hdr=[' '.join(str(rows[k][j] or '').split()) for k in range(2,first)]
    # nearest block title to the left in header row 2
    bt=''
    for jj in range(j,0,-1):
        t=' '.join(str(rows[2][jj] or '').split()) if jj<len(rows[2]) else ''
        if t: bt=t; break
    out.append((s['sheet'],bt[:70],hdr,s['item'],s['stat'],s['dimension'],s['group'],s['code'],s['bucket'],s['horizon']))
json.dump(out,open('/tmp/sce_series_headers.json','w'),indent=0)
# C. sanity
by=defaultdict(dict)
for s in S: by[(s['item'],s['dimension'],s['group'],s['horizon'],s['sheet'].replace(' Demo',''))][(s['stat'],s['bucket'],s['code'])]=s['id']
issues=0
for mo,row in M.items():
    for k,d in by.items():
        med=d.get(('median',None,None)); lo=d.get(('p25',None,None)); hi=d.get(('p75',None,None))
        if med and lo and hi and row.get(med) is not None and row.get(lo) is not None and row.get(hi) is not None:
            if not (row[lo]-1e-6<=row[med]<=row[hi]+1e-6): issues+=1; print('ORDER',mo,k)
        for stat in ('prob_bucket','people_share','share'):
            ids=[v for (st,b,c),v in d.items() if st==stat]
            if ids and all(row.get(i) is not None for i in ids):
                t=sum(row[i] for i in ids)
                if abs(t-100)>1.5: issues+=1; print('SUM',mo,k,stat,round(t,2),len(ids)) if issues<15 else None
print('C. sanity issues',issues)
# D. national between group min/max (means exact; medians approx)
nat={}
for s in S:
    if s['dimension']=='All' and s['stat'] in('mean','median') and s['item']: nat[(s['item'],s['stat'])]=s['id']
grp=defaultdict(list)
for s in S:
    if s['dimension'] not in('All',None) and s['stat'] in('mean','median') and s['item']: grp[(s['item'],s['stat'],s['dimension'])].append(s['id'])
viol=defaultdict(int); tot=defaultdict(int)
for (it,st,dim),ids in grp.items():
    if (it,st) not in nat: print('NO NATIONAL',it,st,dim); continue
    for mo,row in M.items():
        v=row.get(nat[(it,st)]); g=[row.get(i) for i in ids]
        if v is None or None in g: continue
        tot[(it,st)]+=1
        if not (min(g)-0.3<=v<=max(g)+0.3): viol[(it,st)]+=1
for k in tot: print('D',k,'months',tot[k],'national outside group range',viol[k])
