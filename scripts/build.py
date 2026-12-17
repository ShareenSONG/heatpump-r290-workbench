from pathlib import Path
import json
P=Path(__file__).resolve().parent.parent
d=json.loads((P/'data/workbench.json').read_text())
t=(P/'src/dashboard.template.html').read_text().replace('__UI__',(P/'src/ui.css').read_text())
app='\n'.join((P/'src'/f).read_text() for f in ['asset-runtime.js','export.js','app.js','import-workflow.js','price-workflow.js','language.js'])
out=t.replace('__PAYLOAD__',json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')).replace('__JSZIP__',(P/'vendor/jszip.min.js').read_text()).replace('__APP__',app)
(P/'index.html').write_text(out)
print('Built',len(d['officialReview']['records']),'records;',len(out),'characters')
