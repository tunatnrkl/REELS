import re,json,base64
src=open('st/voice-multi/package/voice.js').read()
d=json.loads(src[src.index('export default')+14:].strip().rstrip(';'))
for n,f in d['files'].items():
    b=b''
    for p in f['parts']:
        m=re.match(r'@3sln/donki-lle-(.*?)@[\d.]+/(.*)',p)
        t=open(f'st/{m[1]}/package/{m[2]}').read(); b+=base64.b64decode(t[t.index('"')+1:t.rindex('"')])
    assert len(b)==f['size'],(n,len(b)); open('m/'+n,'wb').write(b)
