"""Development-only: download public molecular coordinates. Runtime is fully offline."""
import concurrent.futures
import json
import pathlib
import subprocess
import time
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[1]
# Chinese name, English PubChem identifier, category, accepted condensed formula, teaching note.
SPECS = [
('甲烷','methane','烷烃','CH4','碳原子采用四面体构型，键角约 109.5°。'),
('乙烷','ethane','烷烃','CH3CH3','碳碳单键可以旋转；这里展示一种三维构象。'),
('丙烷','propane','烷烃','CH3CH2CH3','饱和链烃，仅含碳碳单键。'),
('正丁烷','butane','烷烃','CH3CH2CH2CH3','与异丁烷互为同分异构体。'),
('异丁烷','isobutane','烷烃','(CH3)3CH','支链烷烃，与正丁烷分子式相同。'),
('正戊烷','pentane','烷烃','CH3(CH2)3CH3','直链烷烃；空间结构呈锯齿形。'),
('正己烷','hexane','烷烃','CH3(CH2)4CH3','碳链可绕单键旋转，模型为一个构象。'),
('乙烯','ethylene','烯烃','CH2=CH2','碳碳双键周围为平面构型，双键限制旋转。'),
('丙烯','propylene','烯烃','CH2=CHCH3','含碳碳双键，可发生加成反应。'),
('1-丁烯','1-butene','烯烃','CH2=CHCH2CH3','双键位于碳链末端。'),
('顺-2-丁烯','cis-2-butene','烯烃','cis-CH3CH=CHCH3','两个甲基位于双键同侧，与反式形成顺反异构。'),
('反-2-丁烯','trans-2-butene','烯烃','trans-CH3CH=CHCH3','两个甲基位于双键两侧。'),
('乙炔','acetylene','炔烃','HC≡CH','碳碳三键及两端的碳氢键呈直线排列。'),
('丙炔','propyne','炔烃','CH3C≡CH','三键周围呈直线构型。'),
('氯甲烷','chloromethane','卤代烃','CH3Cl','甲烷中的一个氢原子被氯取代。'),
('二氯甲烷','dichloromethane','卤代烃','CH2Cl2','碳原子周围仍为四面体构型。'),
('三氯甲烷','chloroform','卤代烃','CHCl3','俗名氯仿，含三个碳氯键。'),
('溴乙烷','bromoethane','卤代烃','CH3CH2Br','可用来学习卤代烃的取代与消去反应。'),
('氯乙烯','vinyl chloride','卤代烃','CH2=CHCl','同时含碳碳双键和碳氯键。'),
('苯','benzene','苯环','C6H6','六个碳原子共面。交替单双键是凯库勒表示，实际碳碳键等长。'),
('甲苯','toluene','苯环','C6H5CH3','苯环上的一个氢被甲基取代。'),
('苯酚','phenol','苯环','C6H5OH','羟基直接连接苯环，属于酚类。'),
('苯乙烯','styrene','苯环','C6H5CH=CH2','含苯环与乙烯基。'),
('甲醇','methanol','醇','CH3OH','最简单的饱和一元醇。'),
('乙醇','ethanol','醇','CH3CH2OH','羟基是醇的官能团；氧原子附近呈弯曲构型。'),
('1-丙醇','1-propanol','醇','CH3CH2CH2OH','与 2-丙醇互为同分异构体。'),
('2-丙醇','isopropanol','醇','CH3CHOHCH3','又称异丙醇，羟基位于中间的碳上。'),
('乙二醇','ethylene glycol','醇','HOCH2CH2OH','含两个羟基，属于二元醇。'),
('甘油','glycerol','醇','CH2OHCHOHCH2OH','又称丙三醇，油脂水解可生成甘油。'),
('甲醛','formaldehyde','醛','HCHO','羰基碳附近呈平面构型。'),
('乙醛','acetaldehyde','醛','CH3CHO','醛基为 —CHO，可被氧化为羧基。'),
('苯甲醛','benzaldehyde','醛','C6H5CHO','醛基直接连接苯环。'),
('甲酸','formic acid','酸','HCOOH','又称蚁酸，含羧基。'),
('乙酸','acetic acid','酸','CH3COOH','又称醋酸，羧基是羧酸的官能团。'),
('丙酸','propionic acid','酸','CH3CH2COOH','饱和一元羧酸。'),
('苯甲酸','benzoic acid','酸','C6H5COOH','苯环连接一个羧基。'),
('草酸','oxalic acid','酸','HOOC-COOH','含两个羧基，属于二元羧酸。'),
('乙酸乙酯','ethyl acetate','酯','CH3COOCH2CH3','含酯基，可由乙酸与乙醇酯化生成。'),
('乙酸甲酯','methyl acetate','酯','CH3COOCH3','与甲酸乙酯分子式相同，连接方式不同。'),
('甲酸乙酯','ethyl formate','酯','HCOOCH2CH3','含酯基，可水解为甲酸和乙醇。'),
('乙酰胺','acetamide','酰胺','CH3CONH2','含 —CONH₂；酰胺键附近趋于平面。'),
('尿素','urea','酰胺','CO(NH2)2','又称碳酰胺，含两个氨基。'),
('甘氨酸','glycine','蛋白质','NH2CH2COOH','最简单的氨基酸，是蛋白质的构成单元；这里为中性形式。'),
('丙氨酸','L-alanine','蛋白质','CH3CH(NH2)COOH','蛋白质的构成单元之一；这里为中性 L 型。'),
('甘氨酰甘氨酸','glycylglycine','蛋白质','NH2CH2CONHCH2COOH','两分子甘氨酸缩合形成的二肽，含一个肽键。'),
('葡萄糖','D-glucose','糖类','C6H12O6','展示所存储的环状 D-葡萄糖构象，不代表溶液中的全部异头体与环链平衡。'),
('果糖','D-fructose','糖类','C6H12O6','与葡萄糖互为同分异构体；模型采用所存储的单一构象。'),
('蔗糖','sucrose','糖类','C12H22O11','由葡萄糖与果糖单元构成的二糖。'),
('麦芽糖','maltose','糖类','C12H22O11','由两个葡萄糖单元构成的二糖。'),
('三乙酸甘油酯','triacetin','油脂','C3H5(OCOCH3)3','甘油三酯的简小结构示例；常见天然油脂含更长的脂肪酸链。'),
('三油酸甘油酯','triolein','油脂','C57H104O6','代表性不饱和油脂，三条脂肪酸链各含一个顺式双键。'),
('三硬脂酸甘油酯','tristearin','油脂','C57H110O6','代表性饱和油脂，由甘油与硬脂酸形成。'),
]

def fetch(url):
    for attempt in range(3):
        try:
            return subprocess.check_output(['curl','--silent','--show-error','--fail','--location','--max-time','60',url],text=True)
        except Exception:
            if attempt == 2: raise
            time.sleep(2 + attempt)

def parse_sdf(text):
    lines = text.splitlines()
    n, m = int(lines[3][:3]), int(lines[3][3:6])
    atoms = [[line[31:34].strip(), *[float(line[s:s+10]) for s in (0,10,20)]] for line in lines[4:4+n]]
    bonds = [[int(line[:3])-1,int(line[3:6])-1,int(line[6:9])] for line in lines[4+n:4+n+m]]
    count = Counter(a[0] for a in atoms)
    formula = ''.join(e + (str(count[e]) if count[e]>1 else '') for e in ['C','H',*sorted(set(count)-{'C','H'})] if count[e])
    return atoms,bonds,formula

def prepare(spec):
    name,english,category,condensed,note = spec
    cache = ROOT/'data'/(english.replace(' ','_')+'.sdf')
    if not cache.exists():
        from urllib.parse import quote
        cache.write_text(fetch('https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/'+quote(english)+'/SDF?record_type=3d'))
    sdf = cache.read_text()
    atoms,bonds,formula = parse_sdf(sdf)
    cid = int(sdf.splitlines()[0])
    print(name,formula,len(atoms), flush=True)
    generated = english in ('triolein','tristearin')
    if generated: note += ' 三维坐标由 PubChem 连接结构经 RDKit ETKDGv3 嵌入和 MMFF94 优化生成，表示一种计算构象。'
    return dict(id=english.replace(' ','-'),name=name,english=english,category=category,condensed=condensed,note=note,formula=formula,atoms=atoms,bonds=bonds,cid=cid,source=f'https://pubchem.ncbi.nlm.nih.gov/compound/{cid}',generated=generated)

def protein():
    cache = ROOT/'data/4INS.pdb'
    if not cache.exists(): cache.write_text(fetch('https://files.rcsb.org/download/4INS.pdb'))
    atoms,raw,serials = [],[],{}
    for line in cache.read_text().splitlines():
        if line.startswith('ATOM  ') and line[21] in 'AB' and line[16] in ' A':
            serials[int(line[6:11])] = len(atoms)
            atoms.append([line[76:78].strip() or line[12:16].strip()[0],float(line[30:38]),float(line[38:46]),float(line[46:54])])
    radii={'C':.76,'O':.66,'N':.71,'S':1.05}
    for i,a in enumerate(atoms):
        for j in range(i):
            b=atoms[j]
            d=sum((a[k]-b[k])**2 for k in (1,2,3))**.5
            if .5<d<radii.get(a[0],.7)+radii.get(b[0],.7)+.4: raw.append([j,i,1])
    return dict(id='insulin',name='胰岛素',english='Insulin · 4INS',category='蛋白质',condensed='胰岛素',formula='C256H381N65O76S6',note='猪胰岛素的 A、B 两条链（51 个氨基酸残基），来自 RCSB PDB 4INS 晶体结构。仅显示重原子；不含结晶水及锌离子。PDB 推断键显示为单线，肽键与羰基键级未单独标注。',atoms=atoms,bonds=raw,source='https://www.rcsb.org/structure/4INS',protein=True)

if __name__ == '__main__':
    (ROOT/'data').mkdir(exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        results = list(pool.map(prepare,SPECS))
    results.append(protein())
    (ROOT/'molecules.js').write_text('/* Embedded coordinates: PubChem 3D / RCSB PDB 4INS. See README. */\nwindow.MOLECULES = '+json.dumps(results,ensure_ascii=False,separators=(',',':'))+';\n')
    print('Saved',len(results),'structures')
