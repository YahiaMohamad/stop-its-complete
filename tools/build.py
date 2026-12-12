#!/usr/bin/env python3
"""يجمّع أجزاء src/ (بترتيب الأسماء) في www/index.html واحد زي ما كان بالظبط، ويطلّع src/MAP.md (فهرس الدوال).
--check: يتأكد إن www/index.html متطابق مع src من غير ما يكتب (بيستخدمه CI)."""
import os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = os.path.join(R, 'src'); OUT = os.path.join(R, 'www', 'index.html')
parts = sorted(f for f in os.listdir(S) if re.match(r'^\d\d[a-z]?-', f))
txt = ''.join(open(os.path.join(S, f), encoding='utf8').read() for f in parts)
if '--check' in sys.argv:
    ok = open(OUT, encoding='utf8').read() == txt
    print('index.html متطابق مع src ✓' if ok else '✗ www/index.html مختلف عن src — عدّل في src وشغّل python3 tools/build.py')
    sys.exit(0 if ok else 1)
open(OUT, 'w', encoding='utf8').write(txt)
m = ['# فهرس الأجزاء (اتولّد أوتوماتيك من tools/build.py — متعدلوش)\n']
line = 1
for f in parts:
    t = open(os.path.join(S, f), encoding='utf8').read(); n = t.count('\n')
    fns = re.findall(r'^\s{0,2}(?:async\s+)?function\s+([A-Za-z_$][\w$]*)', t, re.M)
    cs = re.findall(r'^\s{0,2}const\s+([A-Z][A-Z0-9_]{1,})\s*=', t, re.M)
    m.append(f'\n## {f}  (سطور {line}-{line+n-1} في index.html)\n' + ', '.join(cs + fns) + '\n')
    line += n
open(os.path.join(S, 'MAP.md'), 'w', encoding='utf8').write(''.join(m))
print(f'اتجمّع {len(parts)} جزء → www/index.html')
