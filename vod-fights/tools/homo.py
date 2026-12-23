import cv2,numpy as np
im=[];bd=[]
X={1:(248,1167),2:(310,1262),3:(213,1196),4:(276,1298)}
Y={1:494,2:590,3:692,4:800}
def pos(r,c):  # r 1..4 own (1 front), 0..-3 enemy front..back
    off=0 if r%2 else .5
    return (c-1+off, r*0.866)
for r in Y:
    for c,x in((1,X[r][0]),(7,X[r][1])): im.append((x+500,Y[r]+100)); bd.append(pos(r,c))
H,_=cv2.findHomography(np.float32(im),np.float32(bd)); Hi=np.linalg.inv(H)
f=lambda M,p:cv2.perspectiveTransform(np.float32([[p]]),M)[0][0]
print('fit err px',max(np.linalg.norm(f(Hi,b)-np.float32(i)) for i,b in zip(im,bd)))
for n,p in dict(Renekton=(1370,620),Illaoi=(1520,605),Viego=(1765,695),Lillia=(1000,508),Nasus=(1135,512),Kennen=(1285,503),Seraphine=(815,280)).items():
    b=f(H,p); best=sorted((np.hypot(*(np.array(pos(r,c))-b)),r,c) for r in range(-3,5) for c in range(1,8))[:2]
    print(n,b.round(2),[(round(d,2),r,c) for d,r,c in best])
