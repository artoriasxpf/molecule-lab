#!/usr/bin/env python3
"""Dependency-free structural and stoichiometric validation."""
import json, sys, re, math
from collections import Counter
ELEMENTS = set("H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split())
def atoms(formula):
    if formula == "e": return Counter()
    total = Counter()
    for part in re.split(r"[.·]", formula):
        m = re.match(r"^(\d+)", part)
        scale = int(m.group()) if m else 1
        part = part[len(m.group()):] if m else part
        toks = re.findall(r"[A-Z][a-z]?|\d+|[()\[\]]", part)
        if not part or "".join(toks) != part or scale < 1: raise ValueError(f"invalid formula {formula}")
        i = 0
        def group(end=None):
            nonlocal i
            out = Counter()
            while i < len(toks):
                t = toks[i]; i += 1
                if t in (")", "]"):
                    if t != end or not out: raise ValueError(f"invalid group {formula}")
                    return out
                if t in ("(", "["):
                    a = group(")" if t=="(" else "]")
                elif t in ELEMENTS: a = Counter({t:1})
                else: raise ValueError(f"invalid token {t}")
                factor = 1
                if i < len(toks) and toks[i].isdigit():
                    factor = int(toks[i]); i += 1
                    if factor < 1: raise ValueError("zero subscript")
                for k,v in a.items(): out[k] += factor*v
            if end: raise ValueError("unclosed group")
            return out
        for k,v in group().items(): total[k] += v*scale
    return total
def require(v, msg):
    if not v: raise ValueError(msg)
def real(v):
    return type(v) in (int,float) and math.isfinite(v)
def validate(d):
    for k in ("title","equation"):
        require(isinstance(d[k],str) and d[k].strip(),f"missing {k}")
    model=d["model"]
    require(model["level"] in ("qualitative","illustrative","quantitative"),"model.level")
    require(isinstance(model["assumptions"],list) and model["assumptions"] and all(isinstance(x,str) and x.strip() for x in model["assumptions"]),"model.assumptions")
    require(isinstance(model["sources"],list),"model.sources")
    require(model["level"]!="quantitative" or model["sources"],"quantitative model requires sources")
    s={}
    require(isinstance(d["species"],list) and d["species"],"species required")
    for x in d["species"]:
        ident=x["id"]; require(isinstance(ident,str) and ident and ident not in s,"duplicate/invalid species id")
        require(isinstance(x["name"],str) and x["name"],f"{ident}: name")
        require(type(x["charge"]) is int,f"{ident}: integer charge required")
        require(x["state"] in ("s","l","g","aq","other"),f"{ident}: state")
        require(real(x["initial"]) and x["initial"]>=0,f"{ident}: initial must be nonnegative")
        require(x["formula"]!="e" or x["charge"]==-1,"electron charge must be -1")
        s[ident]=(atoms(x["formula"]),x["charge"])
    seen=set()
    require(isinstance(d["reactions"],list) and d["reactions"],"reactions required")
    for r in d["reactions"]:
        ident=r["id"]; require(isinstance(ident,str) and ident and ident not in seen,"duplicate/invalid reaction id");seen.add(ident)
        require(type(r["reversible"]) is bool,f"{ident}: reversible must be boolean")
        st=r["stoichiometry"];require(isinstance(st,dict) and st,f"{ident}: stoichiometry")
        require(all(k in s and type(v) is int and v!=0 for k,v in st.items()),f"{ident}: unknown species or invalid coefficient")
        require(min(st.values())<0<max(st.values()),f"{ident}: requires reactants and products")
        a=Counter();charge=0
        for k,v in st.items():
            for el,n in s[k][0].items(): a[el]+=v*n
            charge+=s[k][1]*v
        require(not any(a.values()),f"{ident}: atom imbalance {dict(a)}")
        require(charge==0,f"{ident}: charge imbalance {charge}")
    require(d["scene"]["type"] in ("industrial","laboratory","electrochemical","microscopic","natural","material"),"scene.type")
    for c in d.get("controls",[]):
        if "options" not in c:
            require(all(real(c[k]) for k in ("min","max","default","step")), "control numeric fields")
            require(c["min"]<=c["default"]<=c["max"] and c["step"]>0 and c["min"]<c["max"],f"control bounds {c.get('id')}")
    return True
if __name__=="__main__":
    try:
        if len(sys.argv)!=2: raise ValueError("usage: validate_spec.py simulation.json")
        with open(sys.argv[1],encoding="utf-8") as f: validate(json.load(f))
        print("PASS: structure, atoms, charge, control bounds. Scientific review still required.")
    except (ValueError,KeyError,TypeError,AttributeError,OSError) as e:
        print("FAIL:",e,file=sys.stderr);sys.exit(1)
