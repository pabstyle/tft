from track import *
import json
seeds=dict(Katarina=(573,502,27,28,1222-1222+28),Renekton=(667,392,18,20,20),Illaoi=(817,418,18,20,20),Viego=(1063,522,18,20,20),Lillia=(266,336,18,20,20),Nasus=(415,321,18,20,20))
def refine(i,x,y):  # find dark bar frame: locate health row by bright colored pixels
    return x,y
out={}
for n,(x,y,w,h,dx) in seeds.items():
    t=track(50,(x,y,w,h),45,780)
    # find mana row: search dy giving most blue at seed or later
    best=max(range(8,24),key=lambda dy:sum(mana(i,t[i][0],t[i][1],dx,dy) for i in range(52,300,10)))
    s=[];last=None
    for i in sorted(t):
        cx,cy,v=t[i]
        m=mana(i,cx,cy,dx,best) if v>.8 else None
        s.append((i,m,round(float(v),2),cx,cy))
        
    out[n]=s
    print('\n##',n,'dy',best,'lost',sum(m is None for _,m,*_ in s))
    line=[]
    for i,m,v,cx,cy in s:
        if m!=last: line.append(f'{443+i/30:.2f}:{m}')
        last=m
    print(' '.join(line)[:3800])
json.dump(out,open('tracks.json','w'))
