# sheet.sh out cols files...
o=$1; c=$2; shift 2
python3 - "$o" "$c" "$@" <<'P'
import sys,cv2,numpy as np,os
o,c,fs=sys.argv[1],int(sys.argv[2]),sys.argv[3:]
ims=[]
for f in fs:
    i=cv2.imread(f); t=os.path.basename(f)[:-4]
    cv2.rectangle(i,(0,0),(18*len(t)+8,30),(0,0,0),-1); cv2.putText(i,t,(4,24),0,.9,(0,255,255),2); ims.append(i)
while len(ims)%c: ims.append(np.zeros_like(ims[0]))
cv2.imwrite(o,np.vstack([np.hstack(ims[k:k+c]) for k in range(0,len(ims),c)]),[1,82])
P
