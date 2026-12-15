import json,re
G=json.load(open('gt.json'));O=json.load(open('ours.json'))
def fix(t):
    t=re.sub(r'\b(by|of|for) -(\d)',r'\1 \2',t)
    t=re.sub(r'\b1 (Combo) Points\b',r'1 \1 Point',t)
    t=re.sub(r'\bAwards 1 [Cc]ombo [Pp]oints',r'Awards 1 combo point',t)
    return t
for c in G:
    for n in G[c]: G[c][n]['r']=[fix(t) for t in G[c][n]['r']]
META=re.compile(r'(\d+(?:\.\d+)?)\s*(?:sec|min)\s+cooldown|(\d+(?:\.\d+)?)%? of base mana|(\d+)\s+(?:mana|Rage|Energy)\b|(\d+)\s*yd\b|(\d+(?:\.\d+)?)\s*sec\s+(?:cast|channel)|(\d+(?:\.\d+)?) sec channel')
def nums(s): return set(float(x) for x in re.findall(r'(?<![\w.])(\d+(?:\.\d+)?)',s))
real=[]
for t in O:
    g=G.get(t['c'],{}).get(t['n'])
    if not g: continue
    o=t['ours'] or ''
    metan=set()
    for m in META.finditer(o): metan|=set(float(x) for x in m.groups() if x)
    gn=set().union(*[nums(x) for x in g['r']])
    extra=nums(o)-gn-metan-{1,2,3,4,5}
    if extra and not g['iss']: real.append((t['c'],t['n'],sorted(extra),o,g['r'][-1]))
json.dump(G,open('gt2.json','w'))
json.dump(real,open('real.json','w'))
print(len(real))
for c,n,x,o,g in real: print(f'## {c} {n} {x}\n O: {o}\n G: {g}')
