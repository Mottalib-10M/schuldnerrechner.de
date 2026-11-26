import sys,re,html
for f in sys.argv[1:]:
    b=open(f,'rb').read()
    m=re.search(rb'charset=([\w-]+)',b[:2000]); enc=m.group(1).decode() if m else 'utf-8'
    s=b.decode(enc,'replace')
    m=re.search(r'<div class="jnhtml">(.*?)<div id="fusszeile"',s,re.S) or re.search(r'<body.*',s,re.S)
    s=m.group(0)
    s=re.sub(r'<(script|style).*?</\1>','',s,flags=re.S)
    s=re.sub(r'</(p|div|tr|dd|dt|h\d|li)>|<br ?/?>','\n',s); s=re.sub(r'</t[dh]>',' | ',s)
    s=html.unescape(re.sub(r'<[^>]+>','',s)); s=re.sub(r'[ \t]+',' ',s); s=re.sub(r'\n\s*\n+','\n',s)
    open(f[:-5]+'.txt','w').write(s)
