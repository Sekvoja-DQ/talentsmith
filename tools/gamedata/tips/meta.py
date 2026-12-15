import json,re
O=json.load(open('ours.json'))
def meta(o):
    parts=[]
    m=re.search(r'\b(\d+(?:\.\d+)?% of base mana|\d+ (?:mana|Rage|Energy))\b',o)
    if m: parts.append(m.group(1))
    m=re.search(r'\b(\d+(?:–\d+)?) ?yd(?![^.]*\b(?:of|within|range)\b)',o)
    m2=re.search(r'(?:^|[.,;:] ?)(\d+(?:–\d+)?) yd(?:[,.]|$)|\((\d+) yd\)|, (\d+(?:–\d+)? yd),',o)
    if m2: parts.append((m2.group(1) or m2.group(2) or m2.group(3).replace(' yd',''))+' yd range')
    m=re.search(r'\b(\d+(?:\.\d+)?) sec (cast|channel)',o,re.I)
    if m: parts.append(m.group(1)+' sec '+m.group(2).lower())
    elif re.search(r'\b[Ii]nstant\b(?!ly)',o) and not re.search(r'is instant|becomes instant|instant cast spell',o): parts.append('Instant')
    elif re.match(r'Channel\b',o): parts.append('Channeled')
    m=re.search(r'(\d+(?:\.\d+)? (?:sec|min)) cooldown(,? shared with [^.;]+| \(shared with [^)]*\))?',o)
    if m: parts.append(m.group(1)+' cooldown'+(m.group(2) or '').replace(' (',', ').rstrip(')'))
    m=re.search(r'[Ss]hares a cooldown with ([^.;]+)',o)
    if m: parts.append('Shares a cooldown with '+m.group(1))
    m=re.search(r'\b(Battle Stance|Defensive Stance|Berserker Stance|Bear or Dire Bear Form|Cat Form)\b',o)
    if m and re.match(r'(Battle Stance|Bear or Dire Bear Form|Cat Form)',o): parts.append('Requires '+m.group(1).replace(' or ',', '))
    if 'needs a shield' in o: parts.append('Requires a shield')
    if 'uses a Soul Shard' in o: parts.append('Uses a Soul Shard')
    return ' · '.join(parts)
M={}
for t in O:
    mm=meta(t['ours'] or '')
    if mm: M[t['c']+'|'+t['n']]=mm
json.dump(M,open('meta.json','w'),indent=0)
print(len(M))
for k,v in M.items(): print(k,'=>',v)
