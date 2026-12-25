from PIL import Image,ImageDraw,ImageFilter
import numpy as np
R='/home/claude/hollowkeep-repo/';D=R+'art/originals/codex/'
inn=Image.open(D+'map_inn.png').convert('RGB');town=Image.open(D+'map_town.png').convert('RGB') if __import__('os').path.exists(D+'map_town.png') else Image.open(R+'img/map_town.webp').convert('RGB')
# --- a small room cut from the inn
H=Image.new('RGB',(1024,1536),(10,5,9));X0,Y0=177,150          # inn x10,y? -> room
def put(box,x,y):H.paste(inn.crop(box),(x,y))
W1=550;W2=108;X1=X0+W1;top=290                                   # left piece 10..560, right piece 912..1020
put((10,top,560,985),X0,Y0+top);put((912,top,1020,985),X1,Y0+top)
def floor(x,y,w,h,sx=440,sy=None):H.paste(inn.crop((sx,sy or y-Y0,sx+w,(sy or y-Y0)+h)),(x,y))
floor(X1-2,Y0+470,64,250,470);floor(X0+44,Y0+868,96,117,440);floor(X1-2,Y0+868,64,117,470);floor(X1-2,Y0+720,34,60,470)
# back wall: brick from the low wall at the front of the inn
brick=inn.crop((90,1418,320,1478));y=Y0+290
for yy in(y,y+60,y+120):
    x=X0+250-(0 if yy!=y+60 else 40)
    while x<X1+W2-40:H.paste(brick.crop((0,0,min(230,X1+W2-40-x),60)),(x,yy));x+=230
base=inn.crop((90,1388,320,1420));x=X0+250
while x<X1+W2-40:H.paste(base.crop((0,0,min(230,X1+W2-40-x),32)),(x,y+178));x+=230
put((10,290,262,480),X0,Y0+290)
beam=inn.crop((60,8,340,56));x=X0+40
while x<X1+W2-30:H.paste(beam.crop((0,0,min(280,X1+W2-30-x),48)),(x,Y0+248));x+=280
put((0,4,56,60),X0-10,Y0+244);put((966,4,1024,60),X1+W2-46,Y0+244)
# front wall with the door
b=Y0+985
put((10,1310,160,1512),X0,b);put((335,1310,705,1512),X0+150,b);put((882,1310,1020,1512),X0+520,b)
m=Image.new('L',(128,192),0);g=ImageDraw.Draw(m);g.polygon([(a/8,b/8) for a,b in[(432,668),(728,668),(745,700),(745,1000),(760,1120),(690,1150),(612,1150),(612,1345),(394,1345),(394,1150),(300,1140),(250,1060),(250,905),(330,872),(432,800)]],fill=1);g.ellipse((335/8,885/8,575/8,1085/8),fill=0)
q=np.array(m);open(R+'src/masks/home.txt','w').write(''.join('%032x'%int(''.join(map(str,r)),2) for r in q))
H.save(R+'img/map_home.webp',quality=90);H.save('/home/claude/tests/home.png')
# --- the farmhouse whole again: the smithy building from town laid over the ruin
P=Image.open(R+'img/map_plains.webp').convert('RGB')
poly=[(566,384),(600,352),(652,258),(700,252),(842,258),(846,192),(916,192),(918,300),(974,392),(960,420),(956,528),(690,528),(600,506),(598,392)]
m=Image.new('L',town.size,0);ImageDraw.Draw(m).polygon(poly,fill=255);t=town.convert('RGBA');t.putalpha(m)
c=t.crop((560,188,980,532));c.save(R+'img/house_whole.webp',quality=92);P.paste(c,(595,433),c);P.crop((480,380,1024,860)).save('/home/claude/tests/house.png')
# --- the captain: the knight with grey hair. Sela: the widow in brown
a=np.array(Image.open(R+'img/walk_knight_m.webp').convert('RGBA')).astype(float)
for r in range(4):
    for q in range(4):
        f=a[r*280:r*280+280,q*300:q*300+300];ys,xs=np.where(f[...,3]>60);t0=ys.min();h=ys.max()-t0;hd=f[t0:t0+int(h*.40)];L=hd[...,:3].mean(-1);sat=hd[...,:3].max(-1)-hd[...,:3].min(-1);k=(hd[...,3]>60)&(L<72)&(sat<42)
        v=np.clip(70+L*2.0,0,215)[...,None]*np.array([1.0,.98,.96]);hd[...,:3]=np.where(k[...,None],v,hd[...,:3])
Image.fromarray(a.astype(np.uint8)).save(R+'img/walk_captain.webp',quality=92)
w=np.array(Image.open(R+'img/npc_wood.webp').convert('RGBA')).astype(float)[280:560,300:600];L=w[...,:3].mean(-1);sat=w[...,:3].max(-1)-w[...,:3].min(-1);k=(sat<40)&(L<150)
w[...,:3]=np.where(k[...,None],np.clip(L[...,None]*np.array([1.75,1.2,.85])+np.array([18,8,2]),0,255),w[...,:3]);Image.fromarray(w.astype(np.uint8)).save(R+'img/npc_sela.webp',quality=92)
S=Image.new('RGB',(2000,1100),(60,45,60));S.paste(H.crop((130,380,900,1370)).resize((770,990)),(0,0));S.paste(Image.open('/home/claude/tests/house.png'),(790,0))
z=Image.fromarray(a.astype(np.uint8)).resize((600,560));S.paste(z,(790,500),z);z=Image.fromarray(w.astype(np.uint8));S.paste(z,(1420,500),z);S.save('/home/claude/tests/rall.png')
