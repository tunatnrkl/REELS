import base64,sys
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
for e in sys.argv[1:]:
    js=''.join(open(f).read() for f in ('lib_head.js',e+'/s.js','lib_tail.js'))
    open(e+'/scene.html','w').write(f"""<meta charset=utf8><style>@font-face{{font-family:Lil;src:url(data:font/woff2;base64,{b('l1.woff2')})}}@font-face{{font-family:Lil;src:url(data:font/woff2;base64,{b('l2.woff2')});unicode-range:U+0100-012F,U+0132-02BA,U+1E00-1E9F}}</style><canvas id=c width=1080 height=1920></canvas><script>{js}</script>""")
