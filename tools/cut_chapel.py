# Request 015: chapel map and mask, chapel background, three story scenes, props and quest icons.
from PIL import Image, ImageDraw
import numpy as np
D='art/originals/codex/'
O=Image.open(D+'map_chapel.png').convert('RGB').resize((1024,1536),Image.LANCZOS) if Image.open(D+'map_chapel.png').size!=(1024,1536) else Image.open(D+'map_chapel.png').convert('RGB')
O.save('img/map_chapel.webp',quality=89)
Image.open(D+'bg_chapel.png').convert('RGB').resize((1200,800),Image.LANCZOS).save('img/bg_chapel.webp',quality=84)
for n in('father','wren','wren_home'):Image.open(D+'scene_%s.png'%n).convert('RGB').resize((1200,800),Image.LANCZOS).save('img/scene_%s.webp'%n,quality=82)
Image.open(D+'icons_quest.png').convert('RGB').resize((512,512),Image.LANCZOS).save('img/icons_quest.webp',quality=86)
p=Image.open(D+'props_wilds.png').convert('RGBA');o=Image.new('RGBA',(1280,640))
for i in range(8):                       # every prop stands on the bottom line of its cell, centred
    x,y=i%4*320,i//4*320;c=p.crop((x,y,x+320,y+320));b=c.getchannel('A').point(lambda v:255*(v>60)).getbbox();c=c.crop(b);o.paste(c,(x+160-c.width//2,y+316-c.height));print(i,c.size)
o.save('img/props_wilds.webp',quality=92)
m=Image.new('L',(1024,1536),0);d=ImageDraw.Draw(m)
d.polygon([(120,428),(345,428),(345,462),(690,462),(690,428),(890,428),(890,560),(920,700),(912,1100),(905,1180),(880,1260),(820,1330),(735,1392),(632,1392),(632,1535),(398,1535),(398,1392),(285,1392),(215,1330),(140,1260),(112,1180),(108,700),(122,560)],fill=1)
for q in((150,650,358,708),(666,650,872,708),(150,1022,358,1082),(666,1022,872,1082),(272,1340,398,1535),(632,1340,760,1535),(708,405,756,424)):d.rectangle(q,fill=0)
g=np.array(m)[4::8,4::8];open('src/masks/chapel.txt','w').write(''.join('%032x'%int(''.join(map(str,q)),2) for q in g));print('%.0f%% walkable'%(g.mean()*100))
v=O.copy();d=ImageDraw.Draw(v,'RGBA')
for r in range(192):
    for c in range(128):
        if g[r,c]:d.rectangle((c*8,r*8,c*8+7,r*8+7),fill=(60,255,60,70))
v.resize((640,960)).save('/tmp/ch.png')
