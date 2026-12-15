import csv,re,json,math
from collections import defaultdict
csv.field_size_limit(10**9)
D='/mnt/user-data/uploads/WOW_sucker_for_TALENTSMITH/'
def rows0(n): return list(csv.DictReader(open(D+n+'.csv',encoding='utf-8'),delimiter=';'))
import os
def rows(n,key='ID'):
    R=rows0(n)
    hf='/tmp/aud/hf_'+n+'.json'
    if not os.path.exists(hf): return R
    H=json.load(open(hf)); byid={r[key]:r for r in R} if key=='ID' else None
    if n=='Spell':
        for k,v in H.items():
            if v is None: continue
            r=byid.setdefault(k,{'ID':k}); r.update({f:v[f] for f in ('Description_lang','NameSubtext_lang','AuraDescription_lang') if f in v}); HOT.add(k)
        return list(byid.values())
    if n=='SpellName':
        for k,v in H.items():
            if v: byid.setdefault(k,{'ID':k})['Name_lang']=v.get('Name_lang',byid.get(k,{}).get('Name_lang',''))
        return list(byid.values())
    for k,v in H.items():
        if v is None: byid.pop(k,None); continue
        r={f:(','.join(str(int(x)) if float(x)==int(x) else str(x) for x in val) if isinstance(val,list) else str(int(val)) if isinstance(val,float) and val==int(val) else str(val)) for f,val in v.items() if not f.startswith('_')}
        r['ID']=k; old=byid.get(k)
        if old and n=='SpellEffect' and float(old.get('EffectBasePointsF') or 0)!=float(r.get('EffectBasePointsF') or 0): HOT.add(r['SpellID'])
        if old and n=='CurvePoint' and [float(x) for x in old['Pos'].split(',')]!=[float(x) for x in r['Pos'].split(',')]: HOTC.add(r['CurveID'])
        byid[k]=r
    return list(byid.values())
HOT=set();HOTC=set()
SP={r['ID']:r for r in rows('Spell')}
NM={r['ID']:r['Name_lang'] for r in rows('SpellName')}
EF=defaultdict(dict)
for r in rows('SpellEffect'):
    if r['DifficultyID']=='0': EF[r['SpellID']][int(r['EffectIndex'])]=r
MISC={r['SpellID']:r for r in rows('SpellMisc') if r['DifficultyID']=='0'}
DUR={r['ID']:r for r in rows('SpellDuration')}
TDf={r['ID']:r for r in rows('TraitDefinition')}
CP=defaultdict(list)
for r in rows('CurvePoint'): CP[r['CurveID']].append(r)
def curve(cid): return {int(float(p['Pos'].split(',')[0])):float(p['Pos'].split(',')[1]) for p in CP[cid]}
TDE=defaultdict(dict)
for r in rows('TraitDefinitionEffectPoints'): TDE[r['TraitDefinitionID']][int(r['EffectIndex'])]=curve(r['CurveID'])
N={r['ID']:r for r in rows('TraitNode')}
NE={r['ID']:r for r in rows('TraitNodeEntry')}
NXE=defaultdict(list)
for r in rows('TraitNodeXTraitNodeEntry'): NXE[r['TraitNodeID']].append(r['TraitNodeEntryID'])
CLS={'1112':'mage','1089':'druid','1091':'hunter','1100':'paladin','1114':'priest','1111':'rogue','1082':'shaman','1116':'warlock','1117':'warrior'}
AO={}
for k,v in json.load(open('/tmp/aud/hf_SpellAuraOptions.json')).items():
    if v and v['DifficultyID']==0: AO[str(v['SpellID'])]=v
def num(x):
    x=round(x,2); return str(int(x)) if x==int(x) else str(x)
def dur(sid):
    m=MISC.get(sid);d=DUR.get(m['DurationIndex']) if m else None
    return int(d['Duration'])/1000 if d and int(d['Duration'])>0 else None
def fdur(d): return (num(d)+' sec' if d<60 else (num(d/60)+' min' if d<3600 else num(d/3600)+' hr'))
class Miss(Exception): pass
def resolve(desc,sid,defid,r):
    issues=[]
    def v(s2,k,kind):
        own=(s2==sid)
        e=EF.get(s2,{}).get(k-1)
        if kind in 'sm':
            if own and (k-1) in TDE.get(defid,{}):
                c=TDE[defid][k-1]; 
                if r in c: return abs(c[r])
            if not e: raise Miss(f'no effect {s2}/{k}')
            return abs(float(e['EffectBasePointsF']))
        if kind in 'hnu':
            a=AO.get(s2)
            if not a: raise Miss(kind)
            return {'h':a['ProcChance'],'n':a['ProcCharges'],'u':a['CumulativeAura']}[kind]
        if kind=='t':
            if not e: raise Miss('t'); return int(e['EffectAuraPeriod'])/1000
            return int(e['EffectAuraPeriod'])/1000
        if kind=='o':
            base=v(s2,k,'s');d=dur(s2);p=int(e['EffectAuraPeriod']) if e else 0
            if not d or not p: raise Miss('o')
            return base*int(d*1000//p)
        raise Miss('kind '+kind)
    s=desc
    s=s.replace('\r','').replace('\n',' ')
    if re.search(r'\$\?|\$@|\$<|\$\w*cooldown|\$\{[^}]*\$[a-z]',s): pass
    def rep(m):
        ext,op,kind,k=m.group(1),m.group(2),m.group(3),m.group(4)
        s2=ext or sid
        try:
            if kind=='d':
                d=dur(s2); 
                if not d: raise Miss('d')
                return fdur(d)
            x=v(s2,int(k or 1),kind)
            if kind in 'hnu' and k: pass
            if op: n=float(op[1:]); x = x/n if op[0]=='/' else x*n
            return num(x)
        except Miss as e:
            issues.append(m.group(0)); return '??'
    # ${ expr } blocks
    def expr(m):
        inner=re.sub(r'\$(\d+)?([smtod])(\d)?',lambda q:rep(re.match(r'\$(\d+)?([*/]\d+)?([smdto])(\d)?','$'+(q.group(1) or '')+q.group(2)+(q.group(3) or ''))),m.group(1))
        try:
            if '??' in inner or re.search(r'[^\d.+\-*/() ]',inner): raise ValueError
            return num(eval(inner))
        except Exception: issues.append(m.group(0)); return '??'
    s=re.sub(r'\$/(\d+);(\d+)?([sSmM])(\d)',lambda m:rep(re.match(r'\$(\d+)?([*/]\d+)?([smdto])(\d)?','$'+(m.group(2) or '')+'/'+m.group(1)+m.group(3).lower()+m.group(4))),s)
    s=re.sub(r'\$\{([^}]*)\}(?:\.\d)?',expr,s)
    s=re.sub(r'\$(\d+)?([*/]\d+)?([smdtohnuSM])(\d)?',lambda m:rep(re.match(r'\$(\d+)?([*/]\d+)?([smdtohnu])(\d)?',m.group(0).replace('S','s').replace('M','m'))),s)
    s=re.sub(r'\$[lgLG]([^:;]*):([^;]*);',lambda m:m.group(2) ,s)
    left=re.findall(r'\$[\w?@<{]+',s)
    if left: issues+=left
    return re.sub(r'\s+',' ',s).strip(),issues
out={};prob=[]
for nid,n in N.items():
    c=CLS.get(n['TraitTreeID'])
    if not c: continue
    for eid in NXE[nid]:
        e=NE[eid];d=TDf.get(e['TraitDefinitionID'],{});sid=d.get('SpellID','0')
        name=d.get('OverrideName_lang') or NM.get(sid,'')
        desc=d.get('OverrideDescription_lang') or SP.get(sid,{}).get('Description_lang','')
        R=int(e['MaxRanks'])
        if not name or not desc: continue
        texts=[];iss=set()
        for r in range(1,R+1):
            t,i=resolve(desc,sid,e['TraitDefinitionID'],r);texts.append(t);iss|=set(i)
        out.setdefault(c,{})[name]=dict(r=texts,iss=sorted(iss),sid=sid,raw=desc)
json.dump(out,open('/tmp/aud/gt.json','w'),indent=0);print('hot eff',len(HOT),'hot curves',len(HOTC))
print({c:len(v) for c,v in out.items()})
print(out['paladin']['Iron Creed']['r'])
print(sum(1 for c in out.values() for v in c.values() if v['iss']),'with unresolved')
# ---- header line (cost / range / cast / cooldown), like the top of the game tooltip
PW=defaultdict(list)
for r in rows('SpellPower'): PW[r['SpellID']].append(r)
RG={r['ID']:r for r in rows0('SpellRange')}
CT={r['ID']:r for r in rows0('SpellCastTimes')}
CD={}
for r in rows('SpellCooldowns'):
    if r['DifficultyID']=='0': CD[r['SpellID']]=r
MISC2={r['SpellID']:r for r in rows('SpellMisc') if r['DifficultyID']=='0'}
def header(sid):
    m=MISC2.get(sid)
    if not m: return ''
    a=[int(x) for x in m['Attributes'].split(',')]
    if a[0]&0x40: return ''   # passive
    p=[]
    for w in sorted(PW.get(sid,[]),key=lambda r:int(r['OrderIndex'])):
        t=int(w['PowerType']);c=int(float(w['ManaCost']));pct=float(w['PowerCostPct'].replace(',','.'))
        if t==0: p.append(f'{num(pct)}% of base mana' if pct else (f'{c} mana' if c else ''))
        elif t==1 and c: p.append(f'{num(c/10)} Rage')
        elif t==3 and c: p.append(f'{c} Energy')
        elif t==-2: p.append(f'{num(pct)}% of base health' if pct else f'{c} health')
    p=[x for x in p if x]
    rg=RG.get(m['RangeIndex'])
    if rg and m['RangeIndex'] not in ('1',):
        lo=float(rg['RangeMin'].split(',')[0].replace(',','.'));hi=float(rg['RangeMax'].split(',')[0].replace(',','.'))
        if hi>5.5: p.append((f'{num(lo)}–{num(hi)}' if lo>0 else num(hi))+' yd range')
        elif hi>0: p.append('Melee range')
    ch=bool(a[1]&0x4 or a[1]&0x40)
    ct=CT.get(m['CastingTimeIndex']);base=int(ct['Base'])/1000 if ct else 0
    if ch: p.append('Channeled')
    elif base>0: p.append(f'{num(base)} sec cast')
    else: p.append('Instant')
    c=CD.get(sid)
    if c:
        cd=max(int(c['RecoveryTime']),int(c['CategoryRecoveryTime']))/1000
        if cd>1.5: p.append(fdur(cd)+' cooldown')
    return ' · '.join(p)
H={}
for c,d in out.items():
    for n,v in d.items():
        h=header(v['sid'])
        if h: H[c+'|'+n]=h
json.dump(H,open('/tmp/aud/head.json','w'),indent=0)
print('headers',len(H))
