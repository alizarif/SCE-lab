# Independent recomputation from the raw interview logs (answers dict), compared with the dashboard files.
import gzip, json, glob, statistics as st
from collections import defaultdict
import numpy as np
R='/home/claude/sce-lab/'; D=R+'dashboard/data/'
MID=[14,10,6,3,1,-1,-3,-6,-10,-14]
vals=defaultdict(list); dens=defaultdict(list); choice=defaultdict(lambda: defaultdict(int)); nresp=defaultdict(int)
per=defaultdict(dict)   # (wave,arm,userid) -> item -> value
inter=0
for f in sorted(glob.glob(R+'data/logs/*/*.jsonl.gz')):
    for line in gzip.open(f,'rt'):
        r=json.loads(line)
        if r.get('status')!='complete': continue
        inter+=1
        w,a,u=r['wave'],r['arm'],r['userid']; A=r['answers']
        for p,sg in {'Q8v2part2':'Q8v2','Q9bv2part2':'Q9bv2','Q1apart2':'Q1a','Q23v2part2':'Q23v2','Q25v2part2':'Q25v2','Q26v2part2':'Q26v2','Q27v2part2':'Q27v2','Q31v2part2':'Q31v2','C2part2':'C2','C3part2':'C3'}.items():
            if A.get(sg) in (2,3) and isinstance(A.get(p),(int,float)): A[p]=-abs(A[p])
        for k,v in A.items():
            if isinstance(v,dict) and 'bins' in v:
                b=v['bins']
                if b and sum(b)>0:
                    m=sum(x*y for x,y in zip(b,MID))/sum(b)
                    vals[(w,a,k+'_binmean')].append(m); per[(w,a,u)][k+'_binmean']=m
                    for i,x in enumerate(b): dens[(w,a,k,i+1)].append(x)
            elif isinstance(v,dict):
                for kk,vv in v.items():
                    if vv is not None: vals[(w,a,kk)].append(float(vv)); per[(w,a,u)][kk]=float(vv)
            elif isinstance(v,(int,float)) and not isinstance(v,bool):
                vals[(w,a,k)].append(float(v)); per[(w,a,u)][k]=float(v)
            if k in ('Q1','Q2','Q28','Q29') and v is not None:
                choice[(w,a,k)][int(v)]+=1; nresp[(w,a,k)]+=1
print('complete interviews in logs',inter)
SIGNED={'Q8v2part2':'Q8v2','Q9bv2part2':'Q9bv2','Q1apart2':'Q1a','Q23v2part2':'Q23v2','Q25v2part2':'Q25v2','Q26v2part2':'Q26v2','Q27v2part2':'Q27v2','Q31v2part2':'Q31v2','C2part2':'C2','C3part2':'C3'}
# are part2 values in logs unsigned? sign them
for (w,a,u),d in per.items():
    for p,s in SIGNED.items():
        pass
sm=json.load(open(D+'stats_monthly.json'))
def q(x,p): return float(np.quantile(np.array(x),p))
bad=0; n=0
for r in sm:
    v=vals.get((r['wave'],r['arm'],r['item']))
    if not v: continue
    n+=1
    exp={'n':len(v),'mean':st.mean(v),'median':st.median(v),'p25':q(v,.25),'p75':q(v,.75)}
    for k,e in exp.items():
        if r.get(k) is None or abs(r[k]-e)>(0.6 if k=='n' else 0.011):
            bad+=1
            if bad<15: print('STAT DIFF',r['wave'],r['arm'],r['item'],k,'dash',r.get(k),'logs',round(e,3))
print('stats_monthly rows compared',n,'differences',bad)
de=json.load(open(D+'density.json')); bad=0
for r in de:
    v=dens.get((r['wave'],r['arm'],r['question'],r['bin']))
    if v and abs(st.mean(v)-r['prob'])>0.011: bad+=1
print('density rows',len(de),'differences',bad)
ch=json.load(open(D+'choices.json')); bad=0;n=0
for r in ch:
    if r['item'] in ('Q1','Q2','Q28','Q29'):
        k=(r['wave'],r['arm'],r['item']); n+=1
        e=choice[k][r['code']]/nresp[k] if nresp[k] else None
        if e is None or abs(e-r['share'])>0.001: bad+=1; print('CHOICE',r,e) if bad<5 else 0
print('choices rows',n,'differences',bad)
ad=json.load(open(D+'answer_dist.json')); bad=0
E=[-1e9,0,1,2,3,4,1e9]
for r in ad:
    v=vals.get((r['wave'],r['arm'],r['item']))
    if not v: continue
    i=r['order']; e=100*sum(1 for x in v if E[i]<=x<E[i+1])/len(v)
    if abs(e-r['share'])>0.02: bad+=1; print('DIST',r,e) if bad<5 else 0
print('answer_dist rows',len(ad),'differences',bad)
# persona answers
pn=json.load(open(D+'persona_news.json'))
import hashlib
bad=0;checked=0
uid={}
for (w,a,u) in per:
    uid['P-'+hashlib.sha256(f'sce-lab persona key v1:{int(u)}'.encode()).hexdigest()[:6].upper()]=u
for r in pn:
    u=uid.get(r['persona'])
    for pre,arm in (('e','E_customweb_nomemory'),('a','A_noweb_nomemory'),('b','B_web_nomemory')):
        for it in ['Q8v2part2','Q9_binmean','Q4new','Q6new','Q31v2part2','Q25v2part2','Q26v2part2']:
            e=per.get((r['wave'],arm,u),{}).get(it); g=r.get(f'{pre}_{it}'); checked+=1
            if (e is None)!=(g is None) or (e is not None and abs(e-g)>0.006): bad+=1; print('PERSONA',r['persona'],pre,it,g,e) if bad<5 else 0
print('persona answers checked',checked,'differences',bad, 'personas',len(pn),'codes unique per wave',len({(r['persona'],r['wave']) for r in pn})==len(pn))
