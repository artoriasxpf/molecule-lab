"""Development-only fallback for flexible fats without PubChem 3D records.
Requires rdkit; the browser has no dependency on this package.
"""
from pathlib import Path
from rdkit import Chem
from rdkit.Chem import AllChem
from prepare_data import fetch

root = Path(__file__).resolve().parents[1]
for name in ('triolein','tristearin'):
    source=root/'data'/(name+'-2d.sdf')
    if not source.exists():
        source.write_text(fetch(f'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/{name}/SDF?record_type=2d'))
    original=source.read_text()
    molecule=Chem.MolFromMolBlock(original.split('$$$$')[0],removeHs=False)
    if molecule is None: raise ValueError(name+' cannot be parsed')
    molecule=Chem.AddHs(molecule)
    params=AllChem.ETKDGv3();params.randomSeed=20261031
    params.useRandomCoords=True
    params.maxIterations=2000
    if AllChem.EmbedMolecule(molecule,params)!=0: raise ValueError(name+' embedding failed')
    result=AllChem.MMFFOptimizeMolecule(molecule,maxIters=2000)
    if result!=0: raise ValueError(name+' optimization did not converge')
    molecule.SetProp('_Name',original.splitlines()[0])
    (root/'data'/(name+'.sdf')).write_text(Chem.MolToMolBlock(molecule)+'\n> <COORDINATE_SOURCE>\nRDKit ETKDGv3, seed 20261031; MMFF94 optimized\n\n$$$$\n')
    print(name,molecule.GetNumAtoms(),'atoms; ETKDGv3 + converged MMFF94',flush=True)
