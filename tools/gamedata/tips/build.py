import json,re
exec(open('/tmp/aud/over.py').read())
G=json.load(open('/tmp/aud/gt2.json'));H=json.load(open('/tmp/aud/head.json'));OURS=json.load(open('/tmp/aud/ours.json'))
OUT={};bad=[]
for t in OURS:
    c,n=t['c'],t['n'];g=G[c][n];o=O.get((c,n),{})
    R=[]
    for i,txt in enumerate(g['r']):
        for pat,rep in o.get('sub',[]):
            r=rep[i] if isinstance(rep,list) else rep
            txt=re.sub(pat,lambda m:r,txt,flags=re.S)
        txt=re.sub(r'\|c[0-9A-Fa-f]{8}(.*?)\|r',r'\1',txt,flags=re.I)  # game colour codes
        txt=re.sub(r'\s+([.,])',r'\1',txt).strip()
        if not txt.endswith('.'): txt+='.'
        txt=txt.replace(' sec. becomes',' sec becomes')
        R.append(txt)
    if any(re.search(r'\?\?|\$',x) for x in R): bad.append((c,n,R[-1]))
    h=H.get(c+'|'+n,'')
    if o.get('head'): h=(h+' · ' if h else '')+o['head']
    e={'r':R}
    if h: e['h']=h
    if o.get('note'): e['n']=o['note']
    OUT.setdefault(c,{})[n]=e
json.dump(OUT,open('/tmp/aud/final.json','w'),ensure_ascii=False,indent=0)
print('bad',bad)
print(sum(len(v) for v in OUT.values()))
