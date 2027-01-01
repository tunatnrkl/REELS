sc=scenes(['n1','n2','n3'])
add(fx,pop(),.1,.4);E['ac']=wi('hook',2);add(fx,pop(1200),E['ac'],.4);add(fx,ding(),E['ac']+.05,.15)
E['ot']=wi('n1',4)
def otus(d=.9):
    q=tt(d);f=np.interp(q,[0,.12,.2,.35,.5,.75,d],[500,760,620,900,1000,820,520]);e=np.interp(q,[0,.03,.13,.16,.2,.26,.29,.75,d],[0,1,1,.1,1,1,.3,1,0])
    return sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h**.8 for h in range(1,6))*e*.4
add(fx,otus(),E['ot'],.16);add(fx,boing(),T['horoz']['e']+.03,.3);add(fx,pop(300),T['horoz']['s']+.25,.35)
E['fat']=wi('n2',4)
for i in range(9): add(fx,noise(.05,1500,8000)*np.exp(-50*tt(.05)),E['fat']+i*.075,.3)
add(fx,thud(),E['fat']+.7,.6);add(fx,sweep(90,160,T['dunya']['e']-T['dunya']['s'],.3),T['dunya']['s'],.16)
E['bul']=wi('n3',4);E['klik']=T['n3']['e']-.02;E['goz']=E['klik']+.6;E['ac2']=wi('dunya2',1)-.03
q=tt(1.0);horul=noise(1.0,80,500)*np.sin(np.pi*q)**2*(.6+.4*np.sign(np.sin(2*np.pi*26*q)))
add(fx,horul,T['n3']['s']-.05,.25);add(fx,ding(1050),E['bul'],.15)
add(fx,pop(1500),E['klik'],.9);add(fx,pop(500),E['goz'],.35);add(fx,pop(1700),E['ac2'],.6);add(fx,boing(),T['dunya2']['e']+.03,.28)
MUTES=[(T['horoz']['s']-.1,T['horoz']['e']),(T['dunya']['s']-.1,T['dunya']['e']),(E['klik']-.05,T['dunya2']['e'])]
