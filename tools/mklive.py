# يعمل ملف التحديث الحي: نسخة من index.html فيها القاموس جواها، + version.json
import hashlib, json, sys, os
src, words, outdir, ver, nk = sys.argv[1:6]
h = open(src, encoding='utf-8').read()
w = open(words, encoding='utf-8').read()
loader = "<script>document.write('<script src=\"words.js?v='+Date.now()+'\"><\\/script>')</script>"
assert loader in h, 'words loader not found'
h = h.replace(loader, '<script>' + w.replace('</script', '<\\/script') + '</script>', 1)
os.makedirs(outdir, exist_ok=True)
open(os.path.join(outdir, 'live.html'), 'w', encoding='utf-8').write(h)
sha = hashlib.sha256(h.encode('utf-8')).hexdigest()
json.dump({'v': ver, 'nk': nk, 'len': len(h.encode('utf-16-le')) // 2, 'sha': sha}, open(os.path.join(outdir, 'version.json'), 'w'))
print('live.html', len(h), sha[:12])
