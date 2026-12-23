import json,re,sys, pathlib,collections
root=pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'tests'))
from validate_spec import validate
def term(s):
    m=re.match(r'^(\d+)?(.+)$',s.strip()); coeff=int(m[1] or 1);f=m[2];charge=0
    c=re.search(r'(?:\^(\d+))?([+-])$',f)
    if c: charge=int(c[1] or 1)*(1 if c[2]=='+' else -1);formula=f[:c.start()]
    else: formula=f
    return f,formula,charge,coeff
records=[]
for line in (root/'src/data/reactions.tsv').read_text().splitlines():
    if not line.strip() or line.startswith('#'):continue
    ident,book,topic,title,eq,scene,point,note=line.split('|')
    left,right=re.split(r' [→⇌] ',eq);st=collections.Counter();species={}
    for side,sign in [(left,-1),(right,1)]:
        for item in side.split(' + '):
            key,f,c,n=term(item)
            st[key]+=sign*n
            species[key]={"id":key,"formula":f,"charge":c,"state":"other","name":key,"initial":0}
    for k,v in st.items():species[k]['initial']=max(0,-v)
    rec={"id":ident,"book":book,"topic":topic,"title":title,"equation":eq,"scene":scene,"point":point,"note":note,"species":list(species.values()),"reactions":[{"id":ident,"stoichiometry":dict(st),"reversible":"⇌" in eq}]}
    try:validate({**rec,"scene":{"type":"microscopic"},"model":{"level":"illustrative","assumptions":["归一化总反应示意"],"sources":[]}})
    except Exception as e:raise ValueError(f'{ident}: {e}') from e
    records.append(rec)
assert len({r["id"] for r in records})==len(records)
(root/'src/data/catalog.mjs').write_text('export const catalog = '+json.dumps(records,ensure_ascii=False,indent=2)+';\n')
print(f'Validated {len(records)} balanced entries.')
