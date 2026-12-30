# Request 014: fits the new monsters, people, icons and scene to the game's sizes.
from PIL import Image
D='art/originals/codex/'
def cells(n,cols,rows,H,Wm=294):
    s=Image.open(D+n+'.png').convert('RGBA');cw,ch=s.width//cols,s.height//rows
    C=[[s.crop((c*cw,r*ch,c*cw+cw,r*ch+ch)) for c in range(cols)] for r in range(rows)]
    bb=[[q.getchannel('A').point(lambda v:255*(v>60)).getbbox() for q in row] for row in C]
    k=min(H/max(b[3]-b[1] for r in bb for b in r),Wm/max(b[2]-b[0] for r in bb for b in r));print(n,'scale',round(k,3))
    o=Image.new('RGBA',(300*cols,280*rows))
    for r in range(rows):
        base=max(b[3] for b in bb[r])
        for c in range(cols):
            b=bb[r][c] if rows>2 else (*bb[r][c][:3],bb[r][c][3]);q=C[r][c].crop(b);w,h=round(q.width*k),round(q.height*k);q=q.resize((w,h),Image.BICUBIC if k!=1 else 0)
            lift=0 if rows==2 else round((base-b[3])*k)
            o.alpha_composite(q,(c*300+150-w//2,r*280+276-h-lift))
    return o
cells('walk_drowned',4,4,262).save('img/walk_drowned.webp',quality=92)
cells('walk_ashpriest',4,4,274).save('img/walk_ashpriest.webp',quality=92)
cells('walk_oldwinter',4,4,250).save('img/walk_oldwinter.webp',quality=92)
cells('npc_wilds',3,2,262).save('img/npc_wilds.webp',quality=92)
for n,out,w in(('drowned','drownedman',520),('ashpriest','ashpriest',520),('oldwinter','oldwinter',1100),('frostwolf','frost',998)):
    i=Image.open(D+n+'.png').convert('RGBA');i=i.crop(i.getchannel('A').point(lambda v:255*(v>40)).getbbox());i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS);i.save('img/'+out+'.webp',quality=88);print(out,i.size)
Image.open(D+'npc_wilds_portraits.png').convert('RGB').resize((900,600),Image.LANCZOS).save('img/npc_wilds_portraits.webp',quality=86)
Image.open(D+'icons_more.png').convert('RGB').resize((512,512),Image.LANCZOS).save('img/icons_more.webp',quality=86)
Image.open(D+'scene_oldwinter.png').convert('RGB').resize((1200,800),Image.LANCZOS).save('img/scene_oldwinter.webp',quality=82)
