"""Convertit la table Ciqual (Anses) en src/domain/ciqualTable.ts.

Usage :
  curl --compressed -H 'Content-Type: application/json' \
    -d '{"from":0,"size":10000,"query":{"match_all":{}}}' \
    https://ciqual.anses.fr/esearch/aliments/_search -o /tmp/aliments.json
  python3 scripts/ciqual.py /tmp/aliments.json

Règles : « traces » = 0 ; « < x » = x / 2 ; énergie absente mais macros connues = calcul
réglementaire (4/4/9, fibres 2, alcool 7) ; une seule macro absente = déduite de l'énergie ;
au-delà, l'aliment est écarté. Sucres, fibres et sel restent vides s'ils sont inconnus, sauf : sel déduit
du sodium (x 2,5) et sucres à 0 quand il n'y a pas de glucides.
"""
import json
import pathlib
import sys

NAMES = {
    'kcal': 'Energie, Règlement UE N° 1169/2011 (kcal/100 g)',
    'p': 'Protéines, N x facteur de Jones (g/100 g)',
    'c': 'Glucides (g/100 g)',
    'f': 'Lipides (g/100 g)',
    'fibre': 'Fibres alimentaires (g/100 g)',
    'sucres': 'Sucres (g/100 g)',
    'sel': 'Sel chlorure de sodium (g/100 g)',
    'sodium': 'Sodium (mg/100 g)',
    'alcool': 'Alcool (éthanol) (g/100 g)',
}
FACTOR = {'p': 4, 'c': 4, 'f': 9}


def value(text):
    if text in (None, '', '-'):
        return None
    if text == 'traces':
        return 0.0
    if text.startswith('<'):
        return float(text[1:].replace(',', '.')) / 2
    return float(text.replace(',', '.'))


def clean(text):
    for a, b in (('oeuf', 'œuf'), ('Oeuf', 'Œuf'), ('|', ' '), ('`', '’'), ('\\', ' '), ("'", '’')):
        text = text.replace(a, b)
    return ' '.join(text.replace('boeuf', 'bœuf').replace('Boeuf', 'Bœuf').split())


def short(n):
    return f'{round(n, 1):g}'


def optional(n, digits):
    return '' if n is None else f'{round(n, digits):g}'


hits = json.load(open(sys.argv[1]))['hits']['hits']
rows, groups, dropped = [], [], []
stats = {'énergie calculée': 0, 'macro déduite': 0}
for source in sorted((h['_source'] for h in hits), key=lambda s: int(s['code'])):
    raw = {c['constNomFr']: c['compoTeneur'] for c in source['compos']}
    v = {k: value(raw.get(name)) for k, name in NAMES.items()}
    other = 2 * (v['fibre'] or 0) + 7 * (v['alcool'] or 0)
    missing = [k for k in FACTOR if v[k] is None]
    if v['kcal'] is None and not missing:
        v['kcal'] = sum(v[k] * n for k, n in FACTOR.items()) + other
        stats['énergie calculée'] += 1
    elif v['kcal'] is not None and len(missing) == 1:
        rest = v['kcal'] - other - sum(v[k] * n for k, n in FACTOR.items() if k not in missing)
        v[missing[0]] = max(0, rest / FACTOR[missing[0]])
        stats['macro déduite'] += 1
    elif missing or v['kcal'] is None:
        dropped.append(source['nomFr'])
        continue
    if v['sel'] is None and v['sodium'] is not None:
        v['sel'] = v['sodium'] * 2.5 / 1000
    if v['sucres'] is None and v['c'] < 0.05:
        v['sucres'] = 0.0
    group = source['groupeAfficheFr']
    if group not in groups:
        groups.append(group)
    name, alias = clean(source['nomFr']), clean(source['nomIndexFr'] or '')
    rows.append('|'.join([source['code'], name, '' if alias == name else alias, str(groups.index(group)),
                          short(v['kcal']) if v['kcal'] < 10 else str(round(v['kcal'])),
                          short(v['p']), short(v['c']), short(v['f']),
                          optional(v['sucres'], 1), optional(v['fibre'], 1), optional(v['sel'], 2)]))

out = pathlib.Path(__file__).parent.parent / 'src/domain/ciqualTable.ts'
out.write_text(
    '// Fichier généré par scripts/ciqual.py : ne pas modifier à la main.\n'
    '// Source : Anses, table de composition nutritionnelle des aliments Ciqual 2025 (doi:10.57745/RDMHWY).\n'
    '// Colonnes : code|nom|autre nom|groupe|kcal|protéines|glucides|lipides|sucres|fibres|sel, pour 100 g.\n'
    f'export const CIQUAL_GROUPS = {json.dumps(groups, ensure_ascii=False)};\n'
    'export const CIQUAL_TABLE = `\n' + '\n'.join(rows).replace('${', '$ {') + '\n`;\n', encoding='utf-8')
print(len(rows), 'aliments,', len(dropped), 'écartés,', stats, out.stat().st_size, 'octets')
print('écartés :', dropped[:200])
