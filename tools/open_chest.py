# Builds img/chest_home.webp: two frames (lid half way, lid open) from the chest painted into map_home.
from PIL import Image, ImageDraw, ImageEnhance, ImageOps
m=Image.open('img/map_home.webp').convert('RGB')
X0,Y0,W,H=690,604,136,184
def inter(d):
    d.rectangle((9,60,127,121),fill=(16,7,16)); d.rectangle((13,76,123,96),fill=(58,28,26))
    for x in range(13,124,22): d.line((x,76,x,96),fill=(34,15,19),width=2)
    d.rectangle((13,96,123,100),fill=(30,13,18))
    d.rectangle((13,100,123,118),fill=(20,9,18))
def frame(top,bot,inside):
    f=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(f)
    inter(d)
    lid=m.crop((697,667,819,722)); lid=ImageOps.flip(lid) if inside else lid
    small=lid.resize((61,(bot-top)//2),Image.LANCZOS).resize((122,(bot-top)//2*2),0)
    if inside: small=ImageEnhance.Brightness(small).enhance(.5)
    mask=Image.new('L',small.size,0); ImageDraw.Draw(mask).rounded_rectangle((0,0,small.size[0]-1,small.size[1]+(12 if inside else 0)),10,fill=255)
    f.paste(small,(7,top),mask)
    d.rounded_rectangle((7,top,128,bot+1),10,outline=(22,9,20),width=3)
    # iron rim along the opening edge of the lid
    if inside:
        d.rounded_rectangle((10,top+3,125,top+9),4,fill=(104,76,98)); d.line((14,top+4,121,top+4),fill=(146,112,132),width=2)
        d.rectangle((60,top+1,76,top+13),fill=(88,62,84),outline=(22,9,20),width=2)
    else:
        d.rectangle((9,bot-7,126,bot-1),fill=(92,66,88)); d.line((11,bot-7,124,bot-7),fill=(140,106,126),width=2)
        d.rectangle((60,bot-9,76,bot+5),fill=(88,62,84),outline=(22,9,20),width=2)
    # front half of the chest, untouched
    y=722; f.paste(m.crop((697,y,819,783)),(7,y-Y0))
    d.line((9,118,126,118),fill=(150,116,136),width=2); d.line((9,116,126,116),fill=(22,9,20),width=2)
    return f
s=Image.new('RGBA',(W*2,H)); s.paste(frame(50,96,False),(0,0)); s.paste(frame(22,78,True),(W,0))
s.save('img/chest_home.webp',lossless=True)
v=Image.new('RGB',(W*6+20,H*2))
for i in range(3):
    c=m.crop((X0,Y0,X0+W,Y0+H)).convert('RGBA')
    if i: c.alpha_composite(s.crop((W*(i-1),0,W*i,H)))
    v.paste(c.convert('RGB').resize((W*2,H*2),0),(i*(W*2+5),0))
v.save('/tmp/ch.png')
