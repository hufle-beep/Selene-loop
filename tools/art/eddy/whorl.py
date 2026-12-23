from PIL import Image, ImageChops, ImageFilter, ImageDraw
import numpy as np
A='css/art/'   # run from the repository's folder; writes whorl.webp there
N=672; o=lambda n:Image.open(A+n+'.webp').convert('RGB')
def tint(im,lo,mid,hi,g=1.0,cut=.13):
    a=np.asarray(im.convert('L'),dtype=np.float32)/255; a=np.clip((a-cut)/(1-cut),0,1)**g
    lo,mid,hi=[np.array(x,dtype=np.float32) for x in (lo,mid,hi)]; t=a[...,None]
    c=np.where(t<.5,lo+(mid-lo)*t*2,mid+(hi-mid)*(t-.5)*2); return Image.fromarray(c.clip(0,255).astype(np.uint8))
cr=o('crown').resize((250,250),Image.LANCZOS); m=Image.new('L',(250,250),0); ImageDraw.Draw(m).ellipse((8,0,242,244),fill=255); m=m.filter(ImageFilter.GaussianBlur(6))
def ring(col,off):
    r=Image.new('RGB',(N,N))
    for k in range(7):
        t=Image.new('RGB',(N,N)); c=tint(cr,*col); c=Image.composite(c,Image.new('RGB',c.size),m); t.paste(c,(N//2-125,34)); r=ImageChops.lighter(r,t.rotate(-k*360/7+off,Image.BICUBIC))
    return r
G=((0,0,0),(8,150,120),(190,255,225)); B=((0,0,0),(10,110,190),(170,235,255))
im=ImageChops.lighter(ring(G,0),ring(B,9).point(lambda v:int(v*.55)))
bu=o('burl').resize((300,300),Image.LANCZOS); b=Image.new('RGB',(N,N)); mm=Image.new('L',(300,300),0); ImageDraw.Draw(mm).ellipse((14,10,286,276),fill=255); mm=mm.filter(ImageFilter.GaussianBlur(5))
b.paste(tint(bu,(2,22,28),(14,150,140),(200,255,240),.8,.05),(N//2-150,N//2-146)); M=Image.new('L',(N,N),0); M.paste(mm,(N//2-150,N//2-146)); im=Image.composite(b,im,M)
gl=im.resize((168,168)).filter(ImageFilter.GaussianBlur(7)).resize((N,N),Image.BICUBIC).point(lambda v:int(v*.6)); im=ImageChops.screen(im,gl)
bg=Image.new('RGB',(N,N),(20,17,14)); im=ImageChops.lighter(im,bg)
im.resize((168,168),Image.LANCZOS).save('css/art/whorl.webp',quality=88)
