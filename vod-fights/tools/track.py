import cv2,numpy as np,sys
fr=[cv2.imread(f's/{i:04d}.jpg') for i in range(0,790)]
# star-icon top-left in crop coords (frame, x, y of bar-left edge) found by template matching from a seed box
def track(seed,box,f0,f1,search=14):
    x,y,w,h=box; T=fr[seed][y:y+h,x:x+w]; out={}
    for rng in (range(seed,f1),range(seed-1,f0-1,-1)):
        cx,cy=x,y
        for i in rng:
            x0,y0=max(0,cx-search),max(0,cy-search)
            R=cv2.matchTemplate(fr[i][y0:cy+h+search,x0:cx+w+search],T,cv2.TM_CCOEFF_NORMED); _,v,_,p=cv2.minMaxLoc(R)
            if v>.75: cx,cy=x0+p[0],y0+p[1]
            out[i]=(cx,cy,v)
    return out
def mana(i,x,y,dx,dy,W=86):
    r=fr[i][y+dy,x+dx:x+dx+W].astype(int); b,g,rr=r[:,0],r[:,1],r[:,2]
    m=(b>110)&(b-rr>45)&(g>70); 
    n=0
    for k in range(W):
        if m[k]: n=k+1
        elif k>n+2: break
    return n
if __name__=='__main__':
    # Seraphine icon at crop (140,152) size 19x18 (from the 5x picture), mana row 13px under top
    t=track(300,(141,152,17,18),62,775)
    s=[(i,mana(i,t[i][0],t[i][1],20,13),round(t[i][2],2),t[i][:2]) for i in sorted(t)]
    last=None
    for i,n,v,p in s:
        if n!=last: print(f'{443+i/30:.2f}:{n}',end='  '); last=n
    print(); print(s[0],s[200],s[-1])
