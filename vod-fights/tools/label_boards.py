from PIL import Image,ImageDraw,ImageFont
import glob
F=[f for f in glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True) if 'Sans' in f and 'Mono' not in f][0]
f=ImageFont.truetype(F,15); im=Image.open('/tmp/bd.jpg')
L={'2-1':(0,0,[('Viego 1-star',222,392,0),('Katarina 2-star',322,376,0),('Illaoi 1-star',355,326,0),('Renekton 1-star + Vow',500,345,0),('Elise 1-star + Steadfast Heart',560,270,1),('Camille 2-star + Sparring Gloves',600,215,1),('Briar 1-star',735,232,1)]),
'2-3':(1000,0,[('Katarina 2-star',600,376,0),('Illaoi 1-star',700,384,0),('Viego 1-star',800,392,0),('Renekton 2-star + Vow',520,336,0),('Elise 1-star',440,262,1),('Annie 1-star',650,264,1),('Malzahar 1-star',222,110,1),('Karthus 1-star',705,132,1)]),
'2-5':(0,565,[('Gragas 1-star',400,285,1),('Lillia 2-star',498,268,1),('Annie 1-star',597,276,1),('Evelynn 1-star',700,284,1),('Neeko 2-star',700,136,1),('Renekton 2-star + Adaptive Helm + Vow',470,392,0),('Illaoi 1-star',700,372,0),('Karthus 1-star',765,440,0),('Syndra 1-star',612,488,0),('Zoe 1-star',710,520,0),('Bongos',650,418,2)]),
'3-1':(1000,565,[('Jax 1-star',400,285,1),('Lillia 2-star',500,272,1),('Katarina 1-star',600,266,1),('Syndra 1-star',430,110,1),('Renata Glasc 1-star + Gunblade + Archangel + Blue Buff',560,136,1),('Renekton 2-star + Negatron + Adaptive Helm + Vow',450,392,0),('Swain 1-star',695,382,0),('Karthus 1-star',765,440,0),('Zoe 1-star',602,528,0),('Syndra 1-star + Void Staff',745,500,0),('Bongos',650,418,2)])}
for k,(ox,oy,l) in L.items():
    x0,y0=round(ox*1.19),round(oy*1.19); a=im.crop((x0,y0,min(x0+1190,2380),min(y0+672,1344))); d=ImageDraw.Draw(a)
    for t,x,y,s in l:
        w=d.textlength(t,font=f); X=min(max(4,x*1.19-w/2),1180-w); Y=y*1.19
        d.rectangle((X-5,Y-2,X+w+5,Y+19),fill=[(16,84,44),(128,16,28),(60,60,60)][s]); d.text((X,Y),t,font=f,fill='white')
    d.rectangle((0,0,330,30),fill='black'); d.text((8,6),f'Round {k}  (green is you, red is enemy)',font=f,fill='white')
    a.save(f'/mnt/project-files/vod-fights/2026-12-22_{k}_board.jpg',quality=90)
