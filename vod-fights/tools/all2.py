from track import fr,mana
import cv2,numpy as np
seeds=dict(Renekton=(667,392),Illaoi=(817,418),Viego=(1063,522),Lillia=(266,336),Nasus=(415,321),Kennen=(566+0,0))
# Kennen icon in c444 (732,405)->s
seeds['Kennen']=(581,345)
def tr(x,y,f0=50,f1=780):
    T=fr[f0][y+3:y+22,x+2:x+25]; vx=vy=0;cx,cy=x,y;out=[];miss=0
    for i in range(f0,f1):
        px,py=cx+vx,cy+vy; s=10+min(miss,12)*3
        x0,y0=max(0,int(px+2-s)),max(0,int(py+3-s))
        R=cv2.matchTemplate(fr[i][y0:int(py)+22+s,x0:int(px)+25+s],T,cv2.TM_CCOEFF_NORMED)
        yy,xx=np.mgrid[:R.shape[0],:R.shape[1]]; pen=R-.004*np.hypot(xx+x0-px-2,yy+y0-py-3)
        a=np.unravel_index(pen.argmax(),R.shape); v=R[a]
        if v>.72:
            nx,ny=a[1]+x0-2,a[0]+y0-3; vx,vy=(.5*(nx-cx),.5*(ny-cy)) if miss==0 else (0,0); cx,cy=nx,ny;miss=0
        else: miss+=1;vx=vy=0
        out.append((i,cx,cy,v,miss))
    return out
for n,(x,y) in seeds.items():
    t=tr(x,y); 
    dy=max(range(9,17),key=lambda d:sum(mana(i,a,b,20,d) for i,a,b,v,m in t[2:300:7] if not m))
    print('\n##',n,'dy',dy,'missing',sum(m>0 for *_,m in t),'end',t[-1][1:3]); last=0;L=[]
    for i,a,b,v,m in t:
        q=None if m else mana(i,a,b,20,dy)
        if q is None:
            if last is not None: L.append(f'{443+i/30:.2f}:x')
            last=None; continue
        if last is None or abs(q-last)>=2: L.append(f'{443+i/30:.2f}:{q}'); last=q
    print(' '.join(L)[:2600])
