import json,os,re
D="/tmp/om/package/color/svg/"
def fn(e):
    cps=[f"{ord(c):04X}" for c in e]
    for cand in ["-".join(cps),"-".join(c for c in cps if c!="FE0F")]:
        if os.path.exists(D+cand+".svg"): return cand
p=json.load(open('pics.json'))
l2=open('links2_gen.js').read()
g=json.load(open('gen_out.json'))
for d,v in g['P'].items(): p['P'][d].update(v)
allE=set(re.findall(r'"?p"?:\s*"([^"]+)"',l2))|{"💡","🗑️"}|{e for v in g['P'].values() for l in v.values() for e in l}
for e in allE:
    if e not in p["F"]: p["F"][e]=fn(e)
miss=[k for k,v in p["F"].items() if not v]; print("missing",miss)
s=open('app3.html').read()
s=s.replace('/*WT*/',open('wt_data.js').read()+'\n'+open('wt_more.js').read()).replace('/*DATA*/',open('data.js').read()).replace('/*PICS*/','const PICS='+json.dumps(p,ensure_ascii=False,separators=(',',':'))+';').replace('/*LINKS2*/',l2)
ph={}
cp='/home/claude/jewish-spark/img/credits.json'
ph=g['MAP']
import subprocess
ref=subprocess.run(['git','-C','/home/claude/jewish-spark','rev-parse','HEAD'],capture_output=True,text=True).stdout.strip() or 'main'
cr={}
if os.path.exists(cp):
    used=set(ph.values())
    for k,v in json.load(open(cp)).items():
        if k not in used: continue
        key=v.get('page') or k
        cr[key]=[v.get('title',''),v.get('author',''),v.get('license',''),v.get('page','')]
s=s.replace('/*PHOTOS*/','const PHOTOS='+json.dumps(ph)+';const CREDITS='+json.dumps(cr,ensure_ascii=False)+';').replace('/*IMGREF*/',ref+'/')
open('index.html','w').write(s); print(len(s))
