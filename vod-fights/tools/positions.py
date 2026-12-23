# Screen position of a Health bar -> exact board position (x in hexes, y in rows * 0.866). Needs homo.py beside it. inv(centre_x, top_y, height) uses full-screen pixels; Z holds each champion bar height.
import cv2,numpy as np
S="/mnt/user-data/uploads/Screen Recordings/claude-stills/"
exec(open('homo.py').read().split("for n,p in dict(")[0])
hs=Hi/Hi[2,2]; V=np.array([-2.58060332e+01,-1.29306153e+02,-2.84080769e-02]); CX=-6.442394255953583
Z={'Zoe':.845,'Syndra':1.17,'Neeko':.964,'Evelynn':.948,'Karthus':.936,'Lillia':.981,'Swain':1.01,'Renata':1.183,'Katarina':.846,'Annie':.863,'Gragas':.801,'Jax':.851}
def inv(x,y,z):
    M=hs.copy();M[:,2]=M[:,2]+z*V;b=np.linalg.inv(M)@np.array([x-CX,y,1.]);return b[:2]/b[2]
def fz(x,y,r,c): # height of a unit whose hex is known
    return min(((np.hypot(*(inv(x,y,z)-np.array(pos(r,c)))),z) for z in np.arange(.6,1.8,.005)))
def near(b): return min((float(np.hypot(*(np.array(pos(r,c))-b))),r,c) for r in range(-3,5) for c in range(1,8))
def tiles(name,box,sc,n,ts):
    a=cv2.imread(S+name);w=int(round((box[2]-box[0])*sc));h=int(round((box[3]-box[1])*sc));
    w=a.shape[1]//n; h=a.shape[0]//(-(-len(ts)//n))
    for i,t in enumerate(ts): yield t,a[(i//n)*h:(i//n+1)*h,(i%n)*w:(i%n+1)*w].astype(np.int16)
def bars(a,sc,off,box):
    b,g,r=a[...,0],a[...,1],a[...,2];out=[]
    # dark bar interior navy + fills: search blue mana runs & health runs with same left edge
    H={'g':(g>120)&(b<120)&(r<150)&(g-r>50),'r':(r>90)&(g<70)&(b<80)&(r-g>50),'o':(r>170)&(g>60)&(g<150)&(b<95)&(r-g>60)}
    mana=(b>110)&(b-r>45)&(g>70)
    for col,m in H.items():
        n,l,s,c=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=4)
        for x,y,w,h,ar in s[1:]:
            if not(4*sc<=h<=12*sc and w>=1.5*1 and w<=90*sc and ar>.55*w*h and y>4 and y+18*sc<a.shape[0] and x+88*sc<a.shape[1]): continue
            dark=a[y+1:y+int(6*sc),x+w+2:x+int(82*sc)].max(2) if w<78*sc else np.zeros((1,1))
            if dark.size and dark.mean()>80: continue
            top=a[y-1 if sc<.7 else y-2,x+2:x+int(80*sc)].max(1).mean()
            if top>105: continue
            out.append((col,x/sc+box[0]+off[0]+42,(y)/sc+box[1]+off[1],round(w/sc)))
    return out
