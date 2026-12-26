# Cuts the drawn originals to the game's size: python3 -I tools/art/build.py <folder with the originals> [act2]. Needs Pillow and numpy.
# The originals are named as in ORIGINALS below; recipes.json says how each is drawn.
import sys
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance,ImageOps
import numpy as np,os
from collections import deque
S=sys.argv[1].rstrip('/')+'/';O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','css','art','')
# ORIGINALS: roots mind gardens grafts ember vault grove, i_<growth>, u_plaque (button, wood), u_pearl, u_bead, u_slice, u_flame, all .webp
def sv(i,n,q=76): i.save(O+n+'.webp',quality=q,method=6)
# Act II: rooms of the sections and grounds, and the two fighters as round portraits. Their originals are .png, named as here
ROOMS2=('current','dark','turn','boughs','watch','hive','kernel','orbit','tessaly')
def act2():
  for n in ROOMS2:sv(Image.open(S+n+'.png').convert('RGB').resize((780,520),Image.LANCZOS),n)
  for n,box in(('thorn',(400,60,820,480)),('boarder',(460,30,1050,620))):
    i=Image.open(S+n+'.png').convert('RGB');c=Image.new('RGB',(box[2]-box[0],box[3]-box[1]),i.getpixel((8,i.height-8)));c.paste(i,(-box[0],-box[1]));sv(ImageEnhance.Brightness(c.resize((168,168),Image.LANCZOS)).enhance(1.6 if n=='thorn' else 1.12),n,82)
if len(sys.argv)>2 and sys.argv[2]=='act2':act2();sys.exit()   # only these
# Tessaly: python3 -I tools/art/build.py <folder> ground
PLACES=('coast','river','height','hearth')
def ground():
  for n in PLACES:sv(Image.open(S+n+'.png').convert('RGB').resize((780,520),Image.LANCZOS),n)
  for n in('wild','wild-reach','wild-wall','wild-snare'):sv(ImageEnhance.Brightness(Image.open(S+n+'.png').convert('RGB').crop((410,70,1110,770)).resize((168,168),Image.LANCZOS)).enhance(1.3),n,82)   # the wildlife, by what it has learned
if len(sys.argv)>2 and sys.argv[2]=='ground':ground();sys.exit()
# years three to five: python3 -I tools/art/build.py <folder> years
def years():
  for n in('nursery','hall','whole'):sv(Image.open(S+n+'.png').convert('RGB').resize((780,520),Image.LANCZOS),n)
  sv(ImageEnhance.Brightness(Image.open(S+'wild-all.png').convert('RGB').crop((410,70,1110,770)).resize((168,168),Image.LANCZOS)).enhance(1.3),'wild-all',82)
if len(sys.argv)>2 and sys.argv[2]=='years':years();sys.exit()
act2()
# one light for all: pull every picture's mean brightness towards the set's
def grade(i,target):
  a=np.asarray(i.convert('L')).mean();f=max(.75,min(1.35,(target/a)**.6));return ImageEnhance.Brightness(i).enhance(f)
for n in('roots','mind','gardens','grafts','ember'):
  i=Image.open(S+n+'.webp').convert('RGB');i=grade(i,48 if n!='ember' else 34)
  h=504 if n!='ember' else 540
  sc=max(780/i.width,h/i.height);i=i.resize((round(i.width*sc),round(i.height*sc)),Image.LANCZOS);x=(i.width-780)//2;y=(i.height-h)//2;sv(i.crop((x,y,x+780,y+h)),n)
for n in('vault','grove'):sv(Image.open(S+n+'.webp').convert('RGB').resize((780,520),Image.LANCZOS),n)
# growths: crop to the object, on the button's own dark, soft edge
for n in('rootlet','runner','taproot','bough','burl','crown'):
  i=Image.open(S+'i_'+n+'.webp').convert('RGB');a=np.asarray(i).astype(int);mk=(a.max(2)>62)
  ys=np.where(mk.sum(1)>2)[0];xs=np.where(mk.sum(0)>2)[0];x0,x1,y0,y1=xs[0],xs[-1],ys[0],ys[-1];c=((x0+x1)/2,(y0+y1)/2);r=max(x1-x0,y1-y0)/2*1.08
  bg=Image.new('RGB',(int(2*r),int(2*r)),tuple(int(v) for v in np.median(a[:20,:20].reshape(-1,3),0)));bg.paste(i,(int(r-c[0]),int(r-c[1])));sv(ImageEnhance.Brightness(bg.resize((168,168),Image.LANCZOS)).enhance(1.12),n,82)
def flood(i,test):
  a=np.asarray(i).astype(int);h,w=a.shape[:2];ok=test(a);out=np.zeros((h,w),bool);q=deque([(0,x) for x in range(w)]+[(h-1,x) for x in range(w)]+[(y,0) for y in range(h)]+[(y,w-1) for y in range(h)])
  while q:
    y,x=q.popleft()
    if 0<=y<h and 0<=x<w and ok[y,x] and not out[y,x]: out[y,x]=1;q.extend(((y+1,x),(y-1,x),(y,x+1),(y,x-1)))
  return Image.fromarray(np.where(out,0,255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1))
# the button: a frame cut free of its background, and its plain wood
p=Image.open(S+'u_plaque.webp').convert('RGB');al=flood(p,lambda a:(a[...,0]-a[...,2]<22)&(a.max(2)<95))
bb=al.point(lambda v:255 if v>128 else 0).getbbox();print('plaque',bb)
f=p.copy();f.putalpha(al);f=f.crop(bb);f=f.resize((round(f.width*160/f.height),160),Image.LANCZOS);sv(f,'button',84);print(f.size)
w=p.crop((190,170,830,370)).resize((512,160),Image.LANCZOS)
g=ImageOps.grayscale(w.filter(ImageFilter.GaussianBlur(.6)));lo=ImageOps.grayscale(w.filter(ImageFilter.GaussianBlur(30)))
v=(np.asarray(g).astype(float)-np.asarray(lo));t=np.concatenate([np.concatenate([v,v[:,::-1]],1),np.concatenate([v[::-1],v[::-1,::-1]],1)],0)
base=np.array([36,27,16.]);rgb=np.clip(base+t[...,None]*np.array([.62,.45,.27]),0,255).astype('uint8');W=Image.fromarray(rgb).resize((512,160),Image.LANCZOS);sv(W,'wood',80)
# round things
def disc(n,box,size,out,q=84):
  i=Image.open(S+n+'.webp').convert('RGB').crop(box).resize((size*2,size*2),Image.LANCZOS);m=Image.new('L',i.size,0);ImageDraw.Draw(m).ellipse((3,3,size*2-4,size*2-4),fill=255);i.putalpha(m);sv(i.resize((size,size),Image.LANCZOS),out,q)
def bbox(n,th,area=None):
  a=np.asarray(Image.open(S+n+'.webp').convert('RGB')).astype(int);m=a.max(2)>th
  if area: k=np.zeros_like(m);x0,y0,x1,y1=area;k[y0:y1,x0:x1]=1;m&=k
  ys=np.where(m.sum(1)>12)[0];xs=np.where(m.sum(0)>12)[0];return(int(xs[0]),int(ys[0]),int(xs[-1]),int(ys[-1]))
b=bbox('u_pearl',110,(150,150,360,360));print('pearl',b);disc('u_pearl',b,64,'pearl')
b=bbox('u_bead',60,(80,80,300,282));print('bead',b);disc('u_bead',b,64,'bead')
i=Image.open(S+'u_slice.webp').convert('RGB');al=flood(i,lambda a:a.max(2)<52);b=al.point(lambda v:255 if v>128 else 0).getbbox();print('slice',b);i.putalpha(al);sv(i.crop(b).resize((300,300),Image.LANCZOS),'slice',80)
# the flame: light only, so it can lie on anything
i=Image.open(S+'u_flame.webp').convert('RGB').crop((112,44,268,384));a=np.asarray(i).astype(float);H,Wd=a.shape[:2];y,x=np.mgrid[0:H,0:Wd];half=np.interp(y,[0,60,150,215,290,H],[16,24,40,58,58,26]);cx=np.interp(y,[0,150,H],[76,74,78])
A=np.clip((a[...,0]-120)/80,0,1)*np.clip((half-abs(x-cx))/8+1,0,1);j=Image.fromarray(np.dstack([a,A*255]).astype('uint8'));sv(j.resize((78,170),Image.LANCZOS),'flame',84)
print({f:os.path.getsize(O+f) for f in sorted(os.listdir(O))},sum(os.path.getsize(O+f) for f in os.listdir(O)))
