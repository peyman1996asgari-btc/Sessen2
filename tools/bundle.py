#!/usr/bin/env python3
"""FOXPIPO bundler: builds ONE complete HTML file (dist/FOXPIPO.single.html) from the modular source.
Usage:  python3 tools/bundle.py          (run from the project root)
The single file works when opened directly from the phone/PC (file://). Fox videos still need the fox/ folder + a web server.
"""
import re,base64,os,sys,hashlib
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(root)
html=open('index.html',encoding='utf-8').read()
def rd(p):return open(p,encoding='utf-8').read()
def data_uri(p):return 'data:image/png;base64,'+base64.b64encode(open(p,'rb').read()).decode()
def css_sub(m):
    p=m.group(1);t=rd(p)
    t=t.replace("url(../icons/logo-header.png)","url("+data_uri('icons/logo-header.png')+")")
    return f'<style data-src="{p}">\n{t}\n</style>'
html=re.sub(r'<link rel="stylesheet" href="((?!https?:)[^"]+\.css)" />',css_sub,html)
def js_sub(m):
    p=m.group(1);t=rd(p).replace('</script','<\\/script')
    return f'<script data-src="{p}">\n{t}\n</script>'
html=re.sub(r'<script src="([^"]+)"></script>',js_sub,html)
html=html.replace('href="icons/favicon-32.png"','href="'+data_uri('icons/favicon-32.png')+'"').replace('href="icons/apple-touch-icon.png"','href="'+data_uri('icons/apple-touch-icon.png')+'"')
html=html.replace('    <link rel="manifest" href="manifest.webmanifest" />\n','')
os.makedirs('dist',exist_ok=True)
out='dist/FOXPIPO.single.html';open(out,'w',encoding='utf-8').write(html)
print('written',out,len(html.encode()),'bytes','sha256',hashlib.sha256(html.encode()).hexdigest()[:16])
