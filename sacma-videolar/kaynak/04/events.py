E['uza']=wi('n2',4)-.05
sc=[0,T['n1']['s']-.1,E['uza'],T['cocuk']['s']-.12,DUR]
for x in sc[1:-1]: add(fx,whoosh(.3),x-.1,.3)
E['izin']=wi('hook',2);add(fx,sweep(250,900,.8,1),0,.045);add(fx,ding(),E['izin'],.15);add(fx,pop(),0,.12)
E['yap']=wi('n1',3)
for i in range(4): add(fx,thud(),E['yap']+i*.13,.35)
E['sil']=T['anne']['s']-.1
for i in range(4): add(fx,noise(.2,1800,5000)*np.sin(np.pi*tt(.2)/.2),E['sil']+i*.38,.1)
E['at']=wi('n2',3);add(fx,whoosh(.45),E['at'],.7)
d=T['n2']['e']-E['uza'];q=tt(d);add(fx,np.sin(2*np.pi*np.cumsum(620+160*np.sin(2*np.pi*q*1.1))/SR)*np.minimum(1,q*4)*np.minimum(1,(d-q)*4),E['uza'],.05)
add(fx,boing(),T['cocuk']['e']+.02,.28)
E['gel']=T['n3']['s']+.2;E['sak']=T['n3']['e']+.32
d=E['sak']-E['gel'];add(fx,sweep(1400,420,d,-1.2)*np.linspace(.1,1,len(tt(d))),E['gel'],.06)
add(fx,noise(.25,500,9000)*np.exp(-28*tt(.25)),E['sak'],1.0);add(fx,thud(),E['sak'],.8)
add(fx,ding(1560,.8),T['anne2']['s']-.3,.09);add(fx,pop(900),T['anne2']['e']+.2,.4)
MUTES=[(0,.55),(T['anne']['s']-.1,T['anne']['e']),(T['cocuk']['s']-.1,T['cocuk']['e']),(T['n3']['e']-.35,T['anne2']['e'])]
