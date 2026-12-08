import openpyxl, json, sys
from collections import defaultdict
X='/home/claude/sce-lab/data/sce_public/FRBNY-SCE-Data_2026-11.xlsx'
D='/home/claude/sce-lab/dashboard/data/'
wb=openpyxl.load_workbook(X,read_only=True,data_only=True)
# 1. date column alignment
for ws in wb.worksheets:
    rows=[list(r) for r in ws.iter_rows(values_only=True)]
    first=next((i for i,r in enumerate(rows) if isinstance(r[0],(int,float)) and r[0]>200000),None)
    if first is None: continue
    w=max(len(r) for r in rows)
    for j in range(1,w):
        vals=[r[j] if j<len(r) else None for r in rows[first:]]
        ints=[v for v in vals if isinstance(v,(int,float)) and v>200000]
        if len(ints)>5:
            bad=[(rows[first+i][0],v) for i,v in enumerate(vals) if v is not None and v!=rows[first+i][0]]
            if bad: print('DATE MISALIGN',ws.title,j,bad[:3])
    # last row date
    print(ws.title.ljust(34), 'rows',len(rows)-first,'first',rows[first][0],'last',rows[-1][0])
