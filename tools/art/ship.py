# Makes Selene herself. Needs numpy, scipy, scikit-image, fast-simplification, Pillow.
#   python3 -I tools/art/ship.py mesh                       the shape, her 80 wounds, lights and branch tips: js/ship-mesh.js
#   python3 -I tools/art/ship.py paint <originals> <guides>   her skin from three paintings (top, below, side): css/art/ship.webp
# A new shape needs new paintings: draw the mesh from the three sides as guides, paint over them with recipes.json, then run paint.
import numpy as np,sys,os,json,time,base64
if sys.argv[1]=='paint':
  from PIL import Image,ImageFilter
  from scipy.ndimage import distance_transform_edt as edt
  D,G=sys.argv[2],sys.argv[3];o=Image.new('RGB',(1024,1600));y=0
  for k,h in(('t',598),('b',597),('s',405)):
    a=np.asarray(Image.open(os.path.join(D,f'o1_C{k}_00001_.png')).convert('RGB').resize((1024,h),Image.LANCZOS)).astype(np.float32);g=np.asarray(Image.open(os.path.join(G,f'o_C{k}.png')).convert('RGB').resize((1024,h))).astype(int)
    # let the wood run on past its outline so no dark edge shows, and even the painted light out a little
    mask=(g.max(2)>34)&(a@np.array([.35,.5,.15])>26);im=edt(~mask,return_distances=False,return_indices=True);a=a[im[0],im[1]]
    L=np.asarray(Image.fromarray(np.clip(a@np.array([.35,.5,.15]),0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(26))).astype(np.float32);a=a*((82/np.maximum(L,20))**.7)[...,None]
    o.paste(Image.fromarray(np.clip(a,0,255).astype('uint8')),(0,y));y+=h
  o.save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','css','art','ship.webp'),quality=74,method=6);sys.exit()
from skimage.measure import marching_cubes
import fast_simplification
H=.0095;TRIANGLES=10000;R0=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
def cr(P,n=10):
  P=np.asarray(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
  for i in range(1,len(Q)-2):
    for t in np.linspace(0,1,n,endpoint=False):
      a,b,c,d=Q[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
  o.append(P[-1]);return np.array(o)
# grid
lo=np.array([-1.75,-.62,-1.0]);hi=np.array([1.75,.72,1.0])
ax=[np.arange(lo[i],hi[i],H,dtype=np.float32) for i in range(3)];S=tuple(len(a) for a in ax)
F=np.full(S,1.,np.float32);G=np.full(S,1.,np.float32)  # G: distance to the sap veins
X,Y,Z=np.meshgrid(*ax,indexing='ij',sparse=True)
def smin(a,b,k):
  h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def loft(keys,yc=None):   # keys: x,halfwidth z,height up,height down
  global F
  K=np.array(keys,float);from scipy.interpolate import PchipInterpolator as PI
  xs=np.clip(X,K[0,0],K[-1,0]);w=PI(K[:,0],K[:,1])(xs).astype(np.float32);u=PI(K[:,0],K[:,2])(xs).astype(np.float32);d=PI(K[:,0],K[:,3])(xs).astype(np.float32);c=PI(K[:,0],K[:,4])(xs).astype(np.float32)
  y=Y-c;h=np.where(y>0,u,d);q=np.sqrt((y/h)**2+(Z/w)**2);r=(q-1)*np.minimum(h,w);gg=np.gradient(r,H);r=r/np.clip(np.sqrt(sum(t*t for t in gg)),.35,4);r=np.where(np.abs(X-xs)>1e-6,np.maximum(r,np.abs(X-xs)),r);F=smin(F,r.astype(np.float32),.05)
  return lambda x,a:np.array([x,PI(K[:,0],K[:,4])(x)+np.sin(a)*(PI(K[:,0],K[:,2])(x) if np.sin(a)>0 else PI(K[:,0],K[:,3])(x)),np.cos(a)*PI(K[:,0],K[:,1])(x)])
def tube(P,r,k=.03,sap=False,flat=1):
  global F,G
  P=np.asarray(P,float);r=np.interp(np.linspace(0,1,len(P)),np.linspace(0,1,len(r)),r)
  for i in range(len(P)-1):
    a,b=P[i],P[i+1];m=max(r[i],r[i+1])+max(k,.03)+.03
    s=[slice(max(0,int((min(a[j],b[j])-m-lo[j])/H)),max(0,int((max(a[j],b[j])+m-lo[j])/H)+2)) for j in range(3)]
    if any(q.stop-q.start<2 for q in s):continue
    x,y,z=X[s[0]],Y[:,s[1]],Z[:,:,s[2]];d=b-a;L=(d*d).sum()+1e-9
    t=np.clip(((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/L,0,1);D=np.sqrt((x-a[0]-t*d[0])**2+((y-a[1]-t*d[1])*flat)**2+(z-a[2]-t*d[2])**2)-(r[i]+(r[i+1]-r[i])*t)
    c=tuple(s)
    if sap:G[c]=np.minimum(G[c],D)
    F[c]=smin(F[c],D.astype(np.float32),k)
def both(f):
  for s in(1,-1):f(s)
def mir(P,s):P=np.array(P,float);P[:,2]*=s;return P
rng=np.random.default_rng(7)
def veins(at,x0,x1,n,tw,r=.011,sapn=3):
  m=(n+1)//2
  for i in range(m):
    a0=-np.pi/2+(i+.5)/m*np.pi
    for s in(1,-1):
      xs=np.linspace(x0,x1,46);t=np.linspace(0,1,46);an=a0+s*tw*(t-.35)+.12*np.sin(t*9+i*1.7);P=np.array([at(x,a) for x,a in zip(xs,an)])
      for q in(1,-1):tube(P*[1,1,q],[r*.6,r*1.3,r*.9,r*.35],.014,sap=(s==1 and i%2==1))
def twist(P,rad,r,turns,k=.014,ph=0,sap=False,n=90):  # a root winding round a path
  P=cr(P,14);t=np.linspace(0,len(P)-1,n);C=np.array([np.interp(t,range(len(P)),P[:,j]) for j in range(3)]).T;T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]
  up=np.array([0,1.,0]);A=np.cross(T,up);A/=np.linalg.norm(A,axis=1)[:,None]+1e-9;B=np.cross(T,A);R=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(rad)),rad)*1.03+.004;w=np.linspace(0,1,n)*turns*2*np.pi+ph
  tube(C+(A*np.cos(w)[:,None]+B*np.sin(w)[:,None])*R[:,None],r,k,sap)
def blade(P,r,fl,s):
  tube(cr(P),r,.06,flat=fl);C=cr(P);R=np.interp(np.linspace(0,1,len(C)),np.linspace(0,1,len(r)),r)
  for o in(0,.5,-.5):
    for u in(1,-1):
      Q=C.copy();Q[:,0]+=o*R;Q[:,2]-=o*R*.5*s;Q[:,1]+=u*R/fl*(.92 if o==0 else .72);tube(Q,[.006,.012,.009,.003],.012,sap=o==0)
TIPS=[];TO=None
def tree(o,h,sc,seed=3):
  global TO;TO=o
  g=np.random.default_rng(seed)
  def br(p,d,l,r,dep):
    q=[p]
    for i in range(5):
      d=d+g.normal(0,.13,3)+np.array([0,.05,0]);d/=np.linalg.norm(d);q.append(q[-1]+d*l/5)
    tube(cr(q,3),[r,r*.62],.012,sap=False)
    if not dep:TIPS.append(q[-1].tolist())
    if dep:
      for i in range(3 if dep>1 else 2):
        e=d+g.normal(0,.62,3);e[1]=abs(e[1])*.7+.15;br(q[-1-(i%2)],e/np.linalg.norm(e),l*.68,r*.6,dep-1)
  br(np.array(o,float),np.array([0,1.,0]),h,sc,3)
t0=time.time()
if True:  # a seed that has put out a leaf: pod body, leaf prow, root arms closing round the Hearth Tree
  at=loft([[-.75,.05,.05,.05,.0],[-.5,.17,.12,.12,.0],[-.1,.36,.23,.19,.0],[.3,.4,.24,.2,.0],[.65,.27,.16,.14,.0],[.95,.17,.085,.075,-.01],[1.25,.14,.05,.045,-.05],[1.5,.075,.03,.028,-.1],[1.7,.012,.012,.012,-.15]])
  veins(at,-.65,1.62,7,1.5,.0105)
  def arm(s):
    P=mir([[.6,-.02,.26],[.25,.0,.52],[-.2,.03,.76],[-.75,.07,.8],[-1.25,.1,.52],[-1.62,.12,.04]],s);R=[.03,.08,.09,.075,.055,.03]
    tube(cr(P),[q*.9 for q in R],.09);twist(P,R,[.02,.03,.013],3.5);twist(P,R,[.02,.028,.013],3.5,ph=2.1);twist(P,R,[.01,.015,.009],3.5,ph=4.2,sap=True)
    P=mir([[.05,-.1,.28],[-.3,-.24,.42],[-.8,-.38,.46],[-1.45,-.46,.34]],s);blade(P,[.09,.13,.085,.006],2.8,s)
    P=mir([[.0,.12,.24],[-.3,.24,.42],[-.75,.38,.56],[-1.3,.5,.56]],s);blade(P,[.09,.12,.08,.006],2.8,s)
  both(arm)
  # a cradle of roots across the hoop and the tree on it
  for s in(1,-1):
    for x in(-.95,-1.15):tube(cr([[x,.09,.7*s if x>-1 else .58*s],[x+.05,.03,.35*s],[-1.02,.03,0]]),[.028,.03,.045],.05)
  tube(cr([[-.7,.0,0],[-.85,.0,0],[-1.02,.03,0]]),[.05,.05,.06],.05);tree([-1.02,.03,0],.27,.06)
from scipy.ndimage import gaussian_filter as gf
F=gf(F,1.0)
v,f,n,_=marching_cubes(F,0,spacing=(H,H,H));v+=lo;f=f.astype(np.int64)
vs,fs=fast_simplification.simplify(v.astype(np.float32),f.astype(np.int32),target_count=TRIANGLES,agg=5)
from scipy.ndimage import map_coordinates as mc,gaussian_filter
I=((vs-lo)/H).T
g=np.stack([mc(np.gradient(F,H,axis=i),I,order=1) for i in range(3)],1);g/=np.linalg.norm(g,axis=1)[:,None]+1e-9
sap=np.clip(1-np.maximum(mc(G,I,order=1),0)/.02,0,1)
B=gaussian_filter((F<0).astype(np.float32),.05/H);ao=np.clip(1.25-1.25*np.maximum(mc(B,I,order=1)-.42,0)/.4,.15,1)
tr=((np.linalg.norm((vs-np.array(TO))[:,[0,2]],axis=1)<.34)&(vs[:,1]>TO[1]+.055)).astype(float)
if TO is not None:
  tr*=1.0*(np.min([np.linalg.norm(vs-np.array(t),axis=1) for t in TIPS]+[np.linalg.norm(vs-np.array([TO[0],TO[1]+q,TO[2]]),axis=1) for q in np.linspace(.06,.34,7)],axis=0)<.15)
print(S,len(v),'->',len(vs),len(fs),round(time.time()-t0,1),'s')
# wounds: big ones on the body, small ones anywhere; small and big mixed, the widest last
r2=np.random.default_rng(11);W=[];ok=np.where((tr<.5)&(ao>.45))[0];body=np.array([at(x,0)[2] if -.9<x<1.6 else 0 for x in vs[:,0]])*1.02>np.abs(vs[:,2])
for n,(a,b),bo in((11,(.10,.155),1),(27,(.055,.09),0),(42,(.024,.045),0)):
  c=0;tries=0
  while c<n and tries<9000:
    tries+=1;i=ok[r2.integers(len(ok))];r=r2.uniform(a,b)
    if bo and not(body[i] and -.45<vs[i,0]<1.0):continue
    if n==27 and not body[i]:r*=.75
    if tries<7000 and any(np.linalg.norm(vs[i]-w[:3])<(r+w[3])*(.95 if tries<4000 else .6) for w in W):continue
    W.append([*vs[i].tolist(),float(r)]);c+=1
W.sort(key=lambda w:w[3]+r2.uniform(0,.075))
LG=[]
for s in(1,-1):
  for x in np.linspace(-.45,1.45,13):
    p=at(x,np.pi/2+s*.8);LG.append((p+np.array([0,.012,0])).tolist())
# grown: where each point goes once the memory core has let her grow (js/ship.js moves her there step by step). The two arms and the four blades close to a bud round the Hearth Tree:
# all six ends meet in one spot behind it. The arms are one piece there from the start, so their ends only move and never turn, or the ring would tear open. The painting, the wounds and the tree stay where they are on the wood
def bend(vs,g):
  P2=vs.copy();N2=g.copy();best=np.full(len(vs),.035)
  for s in(1,-1):
    for A,B,r,fl,fat in(([[.6,-.02,.26],[.25,.0,.52],[-.2,.03,.76],[-.75,.07,.8],[-1.25,.1,.52],[-1.62,.12,.04]],[[.6,-.02,.26],[.25,.0,.54],[-.2,.02,.8],[-.78,.04,.84],[-1.34,.1,.54],[-1.68,.12,.04]],[.03,.08,.09,.075,.055,.03],1,.028),
      ([[.05,-.1,.28],[-.3,-.24,.42],[-.8,-.38,.46],[-1.45,-.46,.34]],[[.05,-.1,.28],[-.36,-.33,.46],[-1.0,-.42,.38],[-1.69,.1,.015]],[.09,.13,.085,.006],2.8,.022),
      ([[.0,.12,.24],[-.3,.24,.42],[-.75,.38,.56],[-1.3,.5,.56]],[[.0,.12,.24],[-.34,.4,.46],[-.98,.62,.4],[-1.69,.14,.015]],[.09,.12,.08,.006],2.8,.022)):
      A,B=cr(mir(A,s),40),cr(mir(B,s),40);m=len(A);R=np.interp(np.linspace(0,1,m),np.linspace(0,1,len(r)),r)
      D=(vs[:,None,:]-A[None])*np.array([1,fl,1]);q=np.linalg.norm(D,axis=2)-R[None];i=q.argmin(1);d=q[np.arange(len(vs)),i];ok=d<best;best[ok]=d[ok];i=i[ok]
      Ta,Tb=[t/np.linalg.norm(t,axis=1)[:,None] for t in(np.gradient(A,axis=0),np.gradient(B,axis=0))]
      if fl==1:e=np.linspace(0,1,m);e=np.clip((e-.8)/.2,0,1);e=(e*e*(3-2*e))[:,None];Tb=Tb*(1-e)+Ta*e;Tb/=np.linalg.norm(Tb,axis=1)[:,None]
      ta,tb=Ta[i],Tb[i];c=(ta*tb).sum(1)[:,None];x=np.cross(ta,tb);turn=lambda v:v*c+np.cross(x,v)+x*(x*v).sum(1)[:,None]/(1+c)
      w=i/(m-1);k=np.clip((w-.06)/.3,0,1)[:,None];n=turn(g[ok]);P2[ok]=B[i]+turn(vs[ok]-A[i])+n*k*fat;N2[ok]=n
  return P2,N2
P2,N2=bend(vs,g);P2[tr>.5]=vs[tr>.5];N2[tr>.5]=g[tr>.5]
# pack: neighbours next to each other and only the differences kept, so that it zips well. js/ship.js unpacks it in the same order
o=np.lexsort((vs[:,1],vs[:,2],np.round(vs[:,0]/.03)));r=np.empty(len(o),int);r[o]=np.arange(len(o));vs,g,sap,ao,tr,P2,N2=vs[o],g[o],sap[o],ao[o],tr[o],P2[o],N2[o];i=r[fs];i=i[np.lexsort((i[:,1],i.min(1)))]
d=lambda x:np.diff(x.astype(int),axis=0,prepend=0).T.astype('<i2').tobytes()
bits=np.round(sap*15).astype('u1')|(np.round(ao*7).astype('u1')<<4)|((tr>.5).astype('u1')<<7)
b=d(np.round(vs/1.8*2047))+d(i)+np.round(g*127).astype('i1').T.tobytes()+bits.tobytes()
m=np.round((P2-vs)/1.8*2047).T.astype('<i2').tobytes()+np.round(N2*127).astype('i1').T.tobytes()
T=np.array(TIPS)[np.random.default_rng(5).permutation(len(TIPS))]   # the flames come up here and there, one a step
q=lambda x:np.round(np.array(x),3).tolist()
json_=lambda x:json.dumps(x,separators=(',',':'))
open(os.path.join(R0,'js','ship-mesh.js'),'w').write('// Selene, made by tools/art/ship.py: points, faces, 80 wounds in the order they are mended, branch tips, lights; grown: where each point goes and its normal there\nconst SHIP_MESH = {v:%d, f:%d, tree:%s, w:%s, tips:%s, lights:%s, d:\'%s\',\n  grown:\'%s\'};\n'%(len(vs),len(i),json_(q(TO)),json_(q(W)),json_(q(T)),json_(q(LG)),base64.b64encode(b).decode(),base64.b64encode(m).decode()))
print(len(vs),'points',len(i),'faces',len(W),'wounds',len(T),'tips')
