"""Build one portable HTML from only the named release files. No downloads."""
from pathlib import Path
p=Path(__file__).resolve().parents[1]
def render():
 s=(p/'index.html').read_text('utf-8')
 s=s.replace('<link rel="stylesheet" href="style.css">','<style>'+ (p/'style.css').read_text('utf-8')+'</style>')
 for name in ('level','engine','view','app'):
  s=s.replace(f'<script src="{name}.js"></script>','<script>'+ (p/(name+'.js')).read_text('utf-8')+'</script>')
 return s
if __name__=='__main__':(p/'PLAY-OFFLINE.html').write_text(render(),encoding='utf-8')
