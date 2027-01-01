sc=scenes(['n1','n2','n3','son'])
add(fx,pop(),.1,.4);E['kum']=wi('hook',3);add(fx,ding(),E['kum'],.2)
E['fark']=wi('n1',6);add(fx,sweep(700,180,.5,2),E['fark'],.25)
E['dok']=T['deve']['s']-.1;add(fx,noise(1.5,2500,9000)*np.minimum(1,(1.5-tt(1.5))*2),E['dok'],.09);add(fx,boing(),T['deve']['e']+.05,.35)
E['say']=wi('n2',3);E['ruz']=T['n2']['e']+.15
k=E['say']
while k<E['ruz']: add(fx,pop(700),k,.12);k+=.11
d=.8;add(fx,noise(d,200,1800)*np.sin(np.pi*tt(d)/d)**2,E['ruz'],.55)
E['zoom']=wi('n3',5);E['kedi']=wi('n3',8)
add(fx,sweep(160,520,E['kedi']-E['zoom'],.5),E['zoom'],.14)
q=tt(.55);f=520+330*np.sin(np.pi*q/.55);miyav=sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h for h in (1,2,3,4))*np.sin(np.pi*q/.55)**.6
add(fx,pop(200),E['kedi'],.5);add(fx,miyav,T['n3']['e']-.02,.13)
add(fx,thud(),T['kedi']['s']+.3,.5);add(fx,boing(),T['kedi']['e']+.03,.3)
E['gun']=wi('son',1);add(fx,ding(880),E['gun'],.18);add(fx,pop(900),DUR-.35,.4)
MUTES=[(T['deve']['s']-.1,T['deve']['e']),(T['n2']['e'],T['uzman']['e']),(E['zoom']-.3,E['kedi']),(T['n3']['e'],T['kedi']['e'])]
