/* The moving pictures: Selene from outside as a turning model, and a slow drift through the painted rooms. Drawn with WebGL on one hidden canvas and copied to
   the page. Without WebGL the pages keep their still pictures. Nothing here touches the rules or the save: it only reads what app.js hands it. */
const SHIP = (() => {
const src = f => f;   // tools/onefile.js puts the packed pictures here
const NOISE = `float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+1.),f.x),f.y),f.z);}`;
const EYE = 'uniform mat3 R;uniform vec2 V;vec4 eye(vec3 v){float z=6.-v.z;return vec4(v.x*V.x,v.y*V.y,(z-6.)*.4*z/6.,z);}';
const HEAD = 'attribute vec3 p,n;attribute vec3 s;', GROW = 'attribute vec3 p2,n2;uniform float grow,big;';   // s: sap, open to the light, part of the Hearth Tree
// 1. the skin: the painting with wounds, scars and moss. Drawn again only where a wound changed
const SKIN = [HEAD + `uniform mat3 R;uniform vec4 B;varying vec3 P,N;varying vec2 u;varying float tr;void main(){P=p;N=n;tr=s.z;vec3 v=R*p;vec2 g=vec2((v.x-B.x)/B.z,(v.y-B.y)/B.w);u=g*.5+.5;gl_Position=vec4(g,-v.z*.4,1.);}`,
`precision highp float;varying vec3 P,N;varying vec2 u;varying float tr;uniform sampler2D A;uniform vec4 W[80];uniform vec2 C;uniform float w,green,sap,k;${NOISE}
void main(){vec3 c=texture2D(A,vec2(u.x,C.x+(1.-u.y)*C.y)).rgb;
 float am=smoothstep(.62,.85,c.r)*smoothstep(.16,.42,c.r-c.b);c=mix(c,vec3(.17,.085,.04),am*.85*(1.-sap*.6));   // painted sap goes out with the sap
 c=mix(c,vec3(.2,.11,.05),smoothstep(.03,.12,c.b-c.r*.8));c=pow(c,vec3(1.42,1.42,1.36))*1.02;
 float l=dot(c,vec3(.35,.5,.15));c=mix(vec3(l)*vec3(.92,.82,.70)*.72,c*.92,.22+.72*k);   // grey and dry at first
 float a=.5,g=0.,z=no(P*26.)*.55+no(P*62.)*.45;
 for(int i=0;i<80;i++){vec4 o=W[i];float d=length(P-o.xyz)/o.w;if(d>2.6)continue;float f=clamp(w-float(i),0.,1.),e=d+(z-.5)*.75;
  if(f<1.){float x=e/((1.-f)*.35+.65);if(x<.78)a=0.;c=mix(c,vec3(.045,.03,.02),smoothstep(2.1,1.05,x)*.82);c=mix(c,vec3(.62,.46,.29)*(.55+z*.7),smoothstep(1.12,.98,x)*smoothstep(.74,.86,x)*.9);}
  if(f>0.){float r=abs(e-.62*f*(1.-.35*f));c=mix(c,vec3(.50,.29,.13)*(.8+.5*z),smoothstep(1.,.5,e)*.55*f);c=mix(c,vec3(.95,.52,.16),smoothstep(.16,.03,r)*.55*f*(1.-.55*k));g=max(g,smoothstep(.14,.02,r)*.35*f*(1.-.6*k));}}
 float up=smoothstep(.15,.75,N.y),q=no(P*34.)*.6+no(P*80.)*.4,m=smoothstep(0.,.1,up*green*.62-1.02*no(P*3.2+7.)-(q-.5)*.75)*step(.01,green)*(1.-tr);
 if(a>.1)c=mix(c,mix(vec3(.03,.05,.018),vec3(.19,.24,.075),smoothstep(.25,.8,q)),m*.92);
 gl_FragColor=vec4(c,a<.1?0.:.5+.5*g);}`];
// 2. the hull, every frame
const HULLS = [HEAD + GROW + EYE + 'varying vec3 P,N,M;varying vec3 q;void main(){P=p;M=n;N=R*mix(n,n2,grow);q=s;gl_Position=eye(R*(p+p2*grow)*big);}',
`precision highp float;varying vec3 P,N,M,q;uniform sampler2D A;uniform float T,sap,fire,join;uniform vec3 hub;
vec4 g(vec2 a,vec2 o){return texture2D(A,vec2(a.x/3.5+.5,o.x+o.y*(a.y*.5+.5)));}
vec4 wood(vec3 Q,float up,vec3 w){vec4 y=up>0.?g(vec2(Q.x,-Q.z/1.0208),vec2(0.,.3735)):g(vec2(Q.x,Q.z/1.0208),vec2(.3735)),x=g(vec2(Q.x,(Q.y-.033)/.6927),vec2(.747,.253));return vec4((y*w.y+x*w.z).rgb,(w.y>.5?y.a:x.a)<.3?-1.:y.a*w.y+x.a*w.z);}
void main(){vec3 n=normalize(N),m=normalize(M);if(!gl_FrontFacing)n=-n;vec3 w=pow(abs(m),vec3(3.));w.z+=w.x*.6;w.y+=w.x*.4;w/=w.y+w.z;
 float e=-1.57-P.x;vec4 t;   // the painting has a gap between the ends of the arms: there the wood of both arms runs on, mirrored, and one passes into the other. join: how far back it is taken from
 if(e>0.){vec3 Q=vec3(-1.57+e*join,P.y,max(abs(P.z),.09)+e*join);t=mix(wood(Q*vec3(1.,1.,-1.),m.y,w),wood(Q,m.y,w),smoothstep(-.07,.07,P.z));}else t=wood(P,m.y,w);
 if(t.a<0.)discard;
 if(!gl_FrontFacing){gl_FragColor=vec4(pow(vec3(.05,.028,.014)+vec3(.20,.09,.025)*sap*(.8+.2*sin(T*2.2))*max(n.y+.5,0.),vec3(.85)),1.);return;}
 vec3 a=t.rgb;float o=q.y,l=dot(a,vec3(.35,.5,.15));vec3 L=normalize(vec3(-.5,.8,.55));n=normalize(n+vec3((l-.3)*.25,0.,0.));float d=dot(n,L),r=max(d*.5+.5,0.);d=max(d,0.);
 vec3 c=a*(.10+.55*r*r*o+1.25*d*o)+vec3(1.,.8,.55)*pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),22.)*.22*o*(.35+l*1.6);
 c+=vec3(.62,.46,.26)*pow(1.-max(n.z,0.),3.)*.3*(.35+.65*max(.4-n.x*.6,0.));
 float u=.55+.45*pow(.5+.5*sin(P.x*3.4+T*2.2),3.),v=q.x*sap;c=mix(c,vec3(1.,.60,.19)*(.35+.95*u),smoothstep(.3,.95,v)*.9)+vec3(.95,.42,.1)*smoothstep(0.,.7,v)*.2*u+vec3(1.,.55,.15)*max(t.a-.5,0.)*1.1;
 c+=a*vec3(2.2,1.2,.42)*fire*exp(-length(P-hub)*3.)*(.8+.2*sin(T*5.))+vec3(.16,.06,.01)*q.z*fire;
 gl_FragColor=vec4(pow(max(c,0.),vec3(.86)),1.);}`];
// 3. small lights and flames
const DOTS = ['attribute vec3 p;uniform float z,T;varying float f;' + EYE + 'void main(){f=.7+.3*sin(T*1.7+p.x*9.);gl_Position=eye(R*p);gl_Position.z-=.03*gl_Position.w;gl_PointSize=z;}',
`precision mediump float;varying float f;uniform vec3 col;uniform float flame;void main(){vec2 d=gl_PointCoord*2.-1.;float r=length(d),y=1.-gl_PointCoord.y;
 if(flame>.5){float w=.34*sqrt(max(y,0.))*(1.-y)*2.2+.001,b=(1.-smoothstep(w*.4,w,abs(d.x*.9+sin(y*5.+f*9.)*.06*y)))*smoothstep(0.,.08,y)*smoothstep(1.,.9,y),g=exp(-r*r*4.5)*.4*smoothstep(1.,.6,r);gl_FragColor=vec4(mix(vec3(1.,.5,.1),vec3(1.,.9,.6),b)*(b+g)*f,(b+g)*f);return;}
 float a=(exp(-r*r*18.)+exp(-r*r*4.)*.24)*f*step(r,1.);gl_FragColor=vec4(col*a*1.3,a*.9);}`];
// 4. the bubble of warm air she carries, so that the Hearth Tree has something to breathe
const AIR = ['attribute vec3 p;uniform vec3 S;varying vec3 P,N;' + EYE + 'void main(){P=p;N=normalize(R*(p/S));gl_Position=eye(R*(p*S+vec3(0.,.04,0.)));}',
`precision highp float;varying vec3 P,N;uniform float T,warm,eddy;${NOISE}
float ring(vec3 c,float t){float d=length(P-normalize(c));return sin(d*24.-t*2.6)*exp(-d*1.5)*smoothstep(0.,.25,d);}
void main(){float e=pow(1.-abs(normalize(N).z),2.6),q=no(P*3.2+vec3(T*.16,-T*.11,T*.07)),r=ring(vec3(-.5,.8,.4),T)+ring(vec3(.9,.2,-.5),T*.9+2.)+ring(vec3(.1,-.6,.8),T*1.1+4.);
 float a=(gl_FrontFacing?1.:.45)*(e*(.34+.34*q)+.030*smoothstep(.25,1.,r)*(.4+q)+e*.22*r+.012+.03*smoothstep(.55,.8,q))*warm*.72;a=clamp(a,0.,.5);vec3 c=mix(vec3(.13,.85,1.),vec3(.3,1.,.69),smoothstep(-.6,.6,sin(P.x*3.+P.y*4.+T*.9)));
 float s=eddy*(e*.7+.1)*pow(.5+.5*sin(P.x*11.+q*5.-T*1.7),8.);gl_FragColor=vec4(mix(vec3(1.,.66,.27),c,eddy*.8)*a+c*s*.55,a*.55+s*.2);}`];
// 5. the rooms: near things, away from the point the eye is drawn to, move more than far ones, and the painted sap glows
const ROOM = ['attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}',
`precision highp float;varying vec2 u;uniform sampler2D A;uniform vec4 C;uniform vec2 v,e;uniform float T,z,y;
void main(){vec2 q=C.xy+u*C.zw;q=(q-v)*.93+v+(vec2(.5)-v)*.07;vec2 d=(q-v)*vec2(1.,y);float n=pow(min(length(d)/.62,1.),1.2);q+=e*(n-.35)-(q-v)*z*n;
 vec3 c=texture2D(A,q).rgb;float l=max(c.r-c.b*1.35-.12,0.),w=max(c.b-c.r*.95-.1,0.);c+=c*(l*.8*sin(T*1.5+q.x*9.-q.y*4.)+w*.9*sin(T*1.1+q.x*14.));gl_FragColor=vec4(c,1.);}`];
// 6. the Eddy behind her: arms of neon light that wind inwards, thinner towards the middle, and rings that run in along them
const EDDY = ['attribute vec2 p;varying vec2 u;void main(){u=p;gl_Position=vec4(p,.999,1.);}',
`precision highp float;varying vec2 u;uniform float T,on,y;uniform vec2 at;${NOISE}
void main(){vec2 q=(u-at)*vec2(1.,y*1.75);float d=length(q)+.02,a=atan(q.y,q.x),g=log(d),s=a*2.+g*5.2+T*.42;
 float f=no(vec3(cos(s*.5)*2.2,sin(s*.5)*2.2,g*3.+T*.35)),v=no(vec3(cos(a+g*2.6+T*.21)*9.,sin(a+g*2.6+T*.21)*9.,g*1.6));
 float l=pow(.5+.5*sin(s+f*2.4),3.)*(.35+.65*v)+pow(v,6.)*1.3,r=pow(.5+.5*sin(g*9.+T*1.1),24.)*.35*f;
 vec3 c=mix(vec3(.05,.62,.95),vec3(.16,1.,.62),smoothstep(.25,.75,f+.25*sin(s*.5)));float m=smoothstep(.02,.35,d)*smoothstep(1.75,.35,d)*on;
 vec3 o=(c*(l*.62+r)+vec3(.01,.10,.14))*m;gl_FragColor=vec4(o,clamp(max(o.g,o.b),0.,1.)*.9);}`];
const ROOMS = {roots:[.78, .5], mind:[.5, .46], gardens:[.5, .1], grafts:[.5, .55], vault:[.42, .54], grove:[.8, .62],
  current:[.74, .5], dark:[.4, .5], turn:[.7, .35], boughs:[.45, .45], watch:[.7, .52], hive:[.46, .5], kernel:[.51, .57], tessaly:[.51, .47], orbit:[.4, .6], coast:[.4, .42], river:[.33, .36], height:[.5, .22], hearth:[.5, .6], nursery:[.48, .38], hall:[.49, .55], whole:[.5, .35]};   // the far point of each picture

let gl = null, cv = null, dead = false, lost = 0, skin = null, todo = []; const P = {}, B = {}, tex = {}, AW = 1024, AH = 1600;
// a phone may take the graphics away while the app rests: start afresh, and after the fourth time leave the pictures still
const lose = () => { gl = skin = null; todo = []; for (const o of [P, B, tex]) for (const k in o) delete o[k]; dead = ++lost > 3; };
function start(){
  if (gl || dead) return !dead;
  try {
    cv = document.createElement('canvas'); gl = cv.getContext('webgl', {alpha:true, antialias:true, depth:true, powerPreference:'low-power'});
    if (!gl || gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS) < 100) throw 0;
    const mine = cv; cv.addEventListener('webglcontextlost', () => { if (cv === mine) lose(); });
    for (const [k, [v, f]] of Object.entries({skin:SKIN, hull:HULLS, dots:DOTS, air:AIR, room:ROOM, eddy:EDDY})) {
      const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); }
      ['p', 'n', 's', 'p2', 'n2'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw 0;
      const u = {}; P[k] = {p, u:n => n in u ? u[n] : u[n] = gl.getUniformLocation(p, n)};
    }
    B.quad = buf(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]));
  } catch (e) { dead = true; }
  return !dead;
}
const buf = (t, d) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; };
function texture(f){   // null until the picture is here
  if (f in tex) return tex[f]; tex[f] = null;
  const i = new Image(), was = gl; i.onload = () => { if (gl !== was) return; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); soft(); tex[f] = {t, w:i.naturalWidth, h:i.naturalHeight}; };
  i.src = src(`css/art/${f}.webp`); return null;
}
function soft(){ for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); }
function mesh(){
  const M = SHIP_MESH, b = Uint8Array.from(atob(M.d), c => c.charCodeAt(0)), d = new DataView(b.buffer), n = M.v, v = new Float32Array(n * 9), x = new Uint16Array(M.f * 3); let o = 0;
  for (let k = 0; k < 3; k++) for (let i = 0, a = 0; i < n; i++, o += 2) v[i * 9 + k] = (a += d.getInt16(o, true)) * 1.8 / 2047;
  for (let k = 0; k < 3; k++) for (let i = 0, a = 0; i < M.f; i++, o += 2) x[i * 3 + k] = a += d.getInt16(o, true);
  for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++, o++) v[i * 9 + 3 + k] = d.getInt8(o) / 127;
  for (let i = 0; i < n; i++, o++) { const q = b[o]; v[i * 9 + 6] = (q & 15) / 15; v[i * 9 + 7] = (q >> 4 & 7) / 7; v[i * 9 + 8] = q >> 7; }
  const G = Uint8Array.from(atob(M.grown), c => c.charCodeAt(0)), e = new DataView(G.buffer), w = new Float32Array(n * 6); for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) { w[i * 6 + k] = e.getInt16((k * n + i) * 2, true) * 1.8 / 2047; w[i * 6 + 3 + k] = e.getInt8(n * 6 + k * n + i) / 127; }
  B.g = buf(gl.ARRAY_BUFFER, w); B.v = buf(gl.ARRAY_BUFFER, v); B.i = buf(gl.ELEMENT_ARRAY_BUFFER, x); B.lights = buf(gl.ARRAY_BUFFER, new Float32Array(M.lights.flat())); B.tips = buf(gl.ARRAY_BUFFER, new Float32Array(M.tips.flat()));
  const s = [], y = [], U = 48, V = 24; for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) { const a = i / U * 2 * Math.PI, t = j / V * Math.PI; s.push(Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)); }
  for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const a = j * (U + 1) + i, c = a + U + 1; y.push(a, a + 1, c, a + 1, c + 1, c); } B.ball = buf(gl.ARRAY_BUFFER, new Float32Array(s)); B.bi = buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(y)); B.bn = y.length;
  B.skin = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, B.skin); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, AW, AH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); soft();
  const z = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, z); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, AW, AH);
  B.fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, B.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, B.skin, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
function hullMesh(){ gl.bindBuffer(gl.ARRAY_BUFFER, B.v); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); } gl.bindBuffer(gl.ARRAY_BUFFER, B.g); for (let i = 3; i < 5; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12 - 36); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, B.i); gl.drawElements(gl.TRIANGLES, SHIP_MESH.f * 3, gl.UNSIGNED_SHORT, 0); }
function only(b, n){ gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(0); for (let i = 1; i < 5; i++) gl.disableVertexAttribArray(i); gl.vertexAttribPointer(0, n, gl.FLOAT, false, 0, 0); }
const use = (k, o) => { const p = P[k]; gl.useProgram(p.p); for (const n in o) { const v = o[n]; if (typeof v === 'number') gl.uniform1f(p.u(n), v); else if (v.length === 2) gl.uniform2fv(p.u(n), v); else if (v.length === 3) gl.uniform3fv(p.u(n), v); else if (v.length === 4) gl.uniform4fv(p.u(n), v); else gl.uniformMatrix3fv(p.u(n), false, v); } return p; };
// the painting is seen from above, from below and from the side: [turn, centre and half size, first row and rows in the picture]
const VIEWS = [[[1, 0, 0, 0, 0, 1, 0, -1, 0], [0, 0, 1.75, 1.0208], [0, .3735]], [[1, 0, 0, 0, 0, -1, 0, 1, 0], [0, 0, 1.75, 1.0208], [.3735, .3735]], [[1, 0, 0, 0, 1, 0, 0, 0, 1], [0, .033, 1.75, .6927], [.747, .253]]];
/* What the ship shows, from the game: w wounds mended (with the part of the one being mended), sap 0-1, k how well the wood is, lights, green 0-1, fire 0-10, grow 0-1, eddy 0-1: how strongly the Eddy shows round her. */
const base = s => [s.sap, s.k, s.green].map(x => x.toFixed(2)).join();
function dress(s){   // one view a frame when all of it changed, else only the patches round the wounds that changed
  if (!skin || base(skin) !== base(s) || Math.abs(s.w - skin.w) > 6) { skin = {...s}; todo = VIEWS.map((v, i) => [i, null]); }
  else if (s.w !== skin.w && !todo.length) { const a = Math.min(s.w, skin.w), b = Math.max(s.w, skin.w); skin = {...s}; for (let i = Math.floor(a); i < b && i < 80; i++) VIEWS.forEach((v, j) => todo.push([j, SHIP_MESH.w[i]])); }
  if (!todo.length) return;
  gl.bindFramebuffer(gl.FRAMEBUFFER, B.fb); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.enable(gl.SCISSOR_TEST); gl.bindTexture(gl.TEXTURE_2D, tex.ship.t); gl.clearColor(.12, .07, .035, .5);
  const p = use('skin', {w:skin.w, green:skin.green, sap:skin.sap, k:skin.k}); gl.uniform4fv(p.u('W'), new Float32Array(SHIP_MESH.w.flat()));
  for (const [i, o] of todo.splice(0, todo[0][1] ? 3 : 1)) {
    const [R, b, c] = VIEWS[i], y0 = Math.round(c[0] * AH), h = Math.round(c[1] * AH); gl.viewport(0, y0, AW, h);
    if (o) { const m = [0, 1, 2].map(r => R[r] * o[0] + R[3 + r] * o[1] + R[6 + r] * o[2]), r = o[3] * 2.7, x = ((m[0] - r - b[0]) / b[2] * .5 + .5) * AW, y = ((m[1] - r - b[1]) / b[3] * .5 + .5) * h, a = Math.max(0, Math.floor(x)), t = Math.max(0, Math.floor(y)); gl.scissor(a, y0 + t, Math.max(0, Math.min(AW, Math.ceil(x + r / b[2] * AW)) - a), Math.max(0, Math.min(h, Math.ceil(y + r / b[3] * h)) - t)); } else gl.scissor(0, y0, AW, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); use('skin', {R, B:b, C:c}); hullMesh();
  }
  gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
function size(to, dpr){ const w = Math.round(to.clientWidth * dpr), h = Math.round(to.clientHeight * dpr); if (!w || !h) return 0; if (to.width !== w || to.height !== h) { to.width = w; to.height = h; } if (cv.width < w || cv.height < h) { cv.width = Math.max(cv.width, w); cv.height = Math.max(cv.height, h); } gl.viewport(0, cv.height - h, w, h); return [w, h]; }
let sky = null;
function stars(w, h){ sky = document.createElement('canvas'); sky.width = w; sky.height = h; const x = sky.getContext('2d'); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 110; i++) { x.globalAlpha = .15 + .55 * r(); x.fillStyle = r() < .2 ? '#bfeef2' : '#f2e6c9'; x.beginPath(); x.arc(r() * w, r() * h, w / 780 * (.5 + r()), 0, 7); x.fill(); } }
let grown = null, last = 0;
function ship(to, s, t){   // t: seconds. false until there is something to show. s.grow, 0-1, is how far her arms and blades have closed; she takes a while to get there, and standing still she is there at once
  if (!start() || !texture('ship')) return false; if (!B.v) mesh();
  s = {grow:0, eddy:0, ...s}; dress(s); if (todo.length && !todo[0][1]) return false;
  const q = size(to, Math.min(1.5, devicePixelRatio || 1)); if (!q) return false; const [w, h] = q;   // 1.5: half the work of 2, a little less sharp (owner's pick, 2026-12-24)
  const dt = t - last; last = t; grown = grown === null || dt <= 0 ? s.grow : grown + Math.max(-dt * .4, Math.min(dt * .04, s.grow - grown));
  const e = s.eddy, big = 1 + .08 * grown, a = -.6 + t * .16 + e * .35 * Math.sin(t * .37), i = .30 + .05 * Math.sin(t * .23) + e * .16 * Math.sin(t * .29), l = .05 * Math.sin(t * .31) + e * .2 * Math.sin(t * .21), A = Math.cos(a), D = Math.sin(a), E = Math.cos(i), F = Math.sin(i), G = Math.cos(l), H = Math.sin(l);
  const R = [A, F * D, -E * D, D * H, E * G - F * A * H, F * G + E * A * H, D * G, -E * H - F * A * G, E * A * G - F * H], z = Math.min(1, 1.85 / (w / h)) * 2.8, V = [z, z * w / h];   // in a low, wide picture the height decides
  const up = Math.round(.0231 * z * w / 2); gl.viewport(0, cv.height - h + up, w, h);   // seen from above, the bubble reaches further down than up: this centres it, so it fits whole at every turn
  gl.clearColor(0, 0, 0, 0); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, cv.height - h, w, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
  if (e > 0) { gl.viewport(0, cv.height - h, w, h); use('eddy', {T:t, on:e, y:h / w, at:[.1 * Math.sin(t * .11), .08 * Math.sin(t * .17)]}); only(B.quad, 2); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.viewport(0, cv.height - h + up, w, h); }   // in the Eddy she rides its turning, and it winds round behind her
  gl.enable(gl.DEPTH_TEST);
  const air = (face, on) => { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.CULL_FACE); gl.cullFace(face); gl.depthMask(false); use('air', {R, V, S:[1.95, .88, 1.22], T:t, warm:on, eddy:s.eddy}); only(B.ball, 3); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, B.bi); gl.drawElements(gl.TRIANGLES, B.bn, gl.UNSIGNED_SHORT, 0); gl.disable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.BLEND); };
  gl.bindTexture(gl.TEXTURE_2D, B.skin); const o = SHIP_MESH.tree; use('hull', {R, V, T:t, grow:grown * (1 - .07 * e * (1 - grown) * (1 + Math.sin(t * .8))), big, sap:s.sap, fire:s.fire / 10, join:.3 + 1.3 * Math.max(0, Math.min(1, (s.w - 59) / 3)), hub:[o[0], o[1] + .3, o[2]]}); hullMesh();   // join: while the wounds near the ends of the arms are open (59 are mended before the last of them closes) the wood there comes from close by, or they would show twice
  air(gl.FRONT, 1);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
  for (const [b, n, m, d] of [[B.lights, s.lights ? SHIP_MESH.lights.length : 0, 0, .017], [B.tips, Math.min(s.fire, SHIP_MESH.tips.length), 1, .042]]) if (n) { use('dots', {R:R.map(x => x * big), V, T:t, z:d * w, flame:m, col:[.45, .95, 1]}); only(b, 3); gl.drawArrays(gl.POINTS, 0, n); }
  gl.depthMask(true); gl.disable(gl.BLEND); air(gl.BACK, 1);
  const x = to.getContext('2d'); if (!sky || sky.width !== w || sky.height < h) stars(w, h); const m = t * w * .004 % w; x.clearRect(0, 0, w, h); x.drawImage(sky, -m, 0); x.drawImage(sky, w - m, 0); x.drawImage(cv, 0, 0, w, h, 0, 0, w, h); return true;
}
function room(to, name, at, t){   // at: which part of the picture shows, as in CSS background-position (0 to 1)
  if (!start()) return false; const p = texture(name); if (!p) return false; const q = size(to, Math.min(2, devicePixelRatio || 1)); if (!q) return false; const [w, h] = q, k = Math.max(w / p.w, h / p.h), cw = w / k / p.w, ch = h / k / p.h;
  gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindTexture(gl.TEXTURE_2D, p.t); use('room', {C:[(1 - cw) * at[0], (1 - ch) * at[1], cw, ch], v:ROOMS[name], e:[.022 * Math.sin(t * .37), .009 * Math.sin(t * .29)], z:.035 + .035 * Math.sin(t * .23), T:t, y:p.h / p.w});
  only(B.quad, 2); gl.drawArrays(gl.TRIANGLES, 0, 3); to.getContext('2d').drawImage(cv, 0, 0, w, h, 0, 0, w, h); return true;
}
return {ship, room, ROOMS, get dead(){ return dead; }, lose};   // lose: also for the browser checks
})();
