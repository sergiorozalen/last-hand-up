# Builds artifact/index.html: the same page as a single file, for a private preview.
import base64,re,pathlib
r=pathlib.Path(__file__).parent;h=(r/'index.html').read_text()
css=re.sub(r'url\((fonts/[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode((r/m[1]).read_bytes()).decode()+')',(r/'ink.css').read_text())
h=h.replace('<link rel="stylesheet" href="ink.css">','<style>'+css+'</style>')
for f in('questions.js','ink.js'):h=re.sub(rf'<script src="{re.escape(f)}[^"]*"></script>',lambda m:'<script>'+(r/f).read_text()+'</script>',h)
h=re.sub(r'<script async src=.*?</script>\n','',h).replace('<div id="juegos"></div>','<div id="juegos" style="display:none"></div>')
h=h.replace('</title>','</title>\n<meta name="claude:search" content="Hands-up elimination party game for a group and one phone, a cousin of Never have I ever. One person reads, players lower a hand when they have not done something, and the last hand up wins. Blue and pink print look on white paper with raised hands.">',1)
(r/'artifact').mkdir(exist_ok=True);(r/'artifact/index.html').write_text(h)
