from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f=TTFont('fonts/titan-one/package/files/titan-one-latin-400-normal.woff2');gs=f.getGlyphSet();cm=f.getBestCmap()
def bb(n): p=BoundsPen(gs);gs[n].draw(p);return p.bounds
I,D=cm[ord('I')],cm[ord('.')];bi,bd,bu=bb(I),bb(D),bb(cm[ord('Ü')]);p=TTGlyphPen(None) 
from fontTools.pens.recordingPen import DecomposingRecordingPen
def put(n,tr): r=DecomposingRecordingPen(gs);gs[n].draw(r);r.replay(TransformPen(p,tr))
k=min(1,(bu[3]-bi[3]-20)/(bd[3]-bd[1])*1.15)
put(I,(1,0,0,1,0,0));put(D,(k*1.15,0,0,k,(bi[0]+bi[2])/2-(bd[0]+bd[2])/2*k*1.15,bi[3]+25-bd[1]*k))
n='Idotaccent';f.setGlyphOrder(f.getGlyphOrder()+[n]);f['glyf'][n]=p.glyph();f['glyf'][n].recalcBounds(f['glyf']);f['hmtx'][n]=f['hmtx'][I]
for t in f['cmap'].tables:
    if t.isUnicode(): t.cmap[0x130]=n
for t in ('GDEF','GSUB','GPOS'): 
    if t in f: del f[t]
f.save('l1.woff2');print(k,bi,bd,bu)
