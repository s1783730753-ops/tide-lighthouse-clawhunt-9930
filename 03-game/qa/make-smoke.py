"""Generate offline same-origin srcdoc browser harness from exact standalone entry."""
from pathlib import Path
import json
p=Path(__file__).resolve().parent
doc=(p.parent/'PLAY-OFFLINE.html').read_text()
template=(p/'smoke-template.txt').read_text()
(p/'browser-smoke.html').write_text(template.replace('__ENTRY_JSON__',json.dumps(doc,ensure_ascii=False).replace('<','\\u003c')),encoding='utf8')
