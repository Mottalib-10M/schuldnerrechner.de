import sys,re,html
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    m=re.search(r'<main.*?</main>',s,re.S); s=m.group(0) if m else s
    s=re.sub(r'<(script|style|svg).*?</\1>','',s,flags=re.S)
    s=re.sub(r'<summary[^>]*>','\n[REPLI] ',s); s=re.sub(r'<h([1-4])[^>]*>',lambda m:'\n'+'#'*int(m.group(1))+' ',s)
    s=re.sub(r'<(button)[^>]*>','[BTN ',s); s=re.sub(r'</button>','] ',s)
    s=re.sub(r'<label[^>]*>','\n(label) ',s); s=re.sub(r'<input[^>]*value="([^"]*)"[^>]*>',r' [input=\1] ',s); s=re.sub(r'<option[^>]*>',' <opt> ',s)
    s=re.sub(r'<a [^>]*href="([^"]*)"[^>]*>',lambda m:'{→'+m.group(1)+'} ' if not m.group(1).startswith('#') else '',s)
    s=re.sub(r'</(p|div|tr|li|h\d|section|details|summary|table|ul|ol|dd|dt|label)>|<br ?/?>','\n',s); s=re.sub(r'</t[dh]>',' | ',s)
    s=html.unescape(re.sub(r'<[^>]+>','',s)); s=re.sub(r'[ \t\xa0 ]+',' ',s); s=re.sub(r'\n\s*\n+','\n',s)
    print('=================',f); print(s.strip())
