// Renderizador propio de campos de distancia para las ilustraciones de Umbralia (estilo cine oscuro).
// Uso: rt escena.scn lamina.ppm recorte.pam ancho alto
#include <cstdio>
#include <cmath>
#include <vector>
#include <cstdlib>
#include <algorithm>
#include <cstring>
using namespace std;
struct V{float x,y,z;V(float a=0):x(a),y(a),z(a){}V(float a,float b,float c):x(a),y(b),z(c){}};
static inline V operator+(V a,V b){return V(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V operator-(V a,V b){return V(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V operator*(V a,V b){return V(a.x*b.x,a.y*b.y,a.z*b.z);} static inline V operator*(V a,float s){return V(a.x*s,a.y*s,a.z*s);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline float len(V a){return sqrtf(dot(a,a));}
static inline V norm(V a){float l=len(a);return l>1e-8f?a*(1/l):V(0,1,0);} static inline V cross(V a,V b){return V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float clampf(float x,float a,float b){return x<a?a:x>b?b:x;} static inline V mix(V a,V b,float t){return a+(b-a)*t;}
static inline float smooth(float a,float b,float x){float t=clampf((x-a)/(b-a),0,1);return t*t*(3-2*t);}
static inline float hsh(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483029u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777216.f;}
static float vnoise(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float fx=p.x-x,fy=p.y-y,fz=p.z-z;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);fz=fz*fz*(3-2*fz);
 auto L=[](float a,float b,float t){return a+(b-a)*t;};
 return L(L(L(hsh(x,y,z),hsh(x+1,y,z),fx),L(hsh(x,y+1,z),hsh(x+1,y+1,z),fx),fy),L(L(hsh(x,y,z+1),hsh(x+1,y,z+1),fx),L(hsh(x,y+1,z+1),hsh(x+1,y+1,z+1),fx),fy),fz);}
static float fbm(V p,int n=4){float s=0,a=.5f;for(int i=0;i<n;i++){s+=a*vnoise(p);p=p*2.03f+V(3.1f,1.7f,5.3f);a*=.5f;}return s;}
static void worley(V p,float&f1,float&f2,V&c){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);f1=f2=9;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){V q(x+i+hsh(x+i,y+j,z+k),y+j+hsh(y+j,z+k,x+i),z+k+hsh(z+k,x+i,y+j));float d=len(q-p);if(d<f1){f2=f1;f1=d;c=q;}else if(d<f2)f2=d;}}
struct Mat{V c,c2;float spec,gloss,emis;int tex;float scale,bump;V flow;};
struct Prim{int type,mat,group;float k;V a,b,c;float r1,r2;V ax,ay,az;};
struct Group{V c;float R,maxk;vector<int> ids;int scenery=0;float amp=0,freq=30;V flow;};
static vector<Mat> mats;static vector<Prim> prims;static vector<Group> groups;
static V camP,camT,sunD,sunC,rimD,rimC,skyTop,skyHor,fogC,ambC;static float fov=30,fogDen=0,focusD=6,aper=0,exposure=1;static int W=720,H=960,bgKind=0;
struct Glow{V p,c;float r;int disc;};static vector<Glow> glows;static V bgA,bgB;static float bgSeed=0;
static float STEP=.85f;
static float sdPrim(const Prim&q,V p){
 if(q.type==0){V ba=q.b-q.a,pa=p-q.a;float l2=dot(ba,ba);if(l2<1e-8f)return len(pa)-q.r1;float rr=q.r1-q.r2,a2=l2-rr*rr,il2=1/l2;float y=dot(pa,ba),z=y-l2;V w=pa*l2-ba*y;float x2=dot(w,w),y2=y*y*l2,z2=z*z*l2,k=(rr>0?1:-1)*rr*rr*x2;
   if((z>0?1:-1)*a2*z2>k)return sqrtf(x2+z2)*il2-q.r2; if((y>0?1:-1)*a2*y2<k)return sqrtf(x2+y2)*il2-q.r1; return (sqrtf(x2*a2*il2)+y*rr)*il2-q.r1;}
 if(q.type==1){V d=p-q.a;V l(dot(d,q.ax),dot(d,q.ay),dot(d,q.az));V r=q.b;float k0=len(V(l.x/r.x,l.y/r.y,l.z/r.z)),k1=len(V(l.x/(r.x*r.x),l.y/(r.y*r.y),l.z/(r.z*r.z)));return k1>1e-8f?k0*(k0-1)/k1:-min(r.x,min(r.y,r.z));}
 if(q.type==2){ // triángulo con grosor (membranas, orejas, plumas grandes)
  V a=q.a,b=q.b,c=q.c,ba=b-a,pa=p-a,cb=c-b,pb=p-b,ac=a-c,pc=p-c,nor=cross(ba,ac);
  auto sg=[](float v){return v>0?1.f:(v<0?-1.f:0.f);};auto d2=[](V v){return dot(v,v);};
  float s=sg(dot(cross(ba,nor),pa))+sg(dot(cross(cb,nor),pb))+sg(dot(cross(ac,nor),pc));
  float v=s<2?min(min(d2(ba*clampf(dot(ba,pa)/d2(ba),0,1)-pa),d2(cb*clampf(dot(cb,pb)/d2(cb),0,1)-pb)),d2(ac*clampf(dot(ac,pc)/d2(ac),0,1)-pc)):dot(nor,pa)*dot(nor,pa)/d2(nor);
  return sqrtf(v)-q.r1;}
 // caja redondeada
 V d=p-q.a;V l(fabsf(dot(d,q.ax))-q.b.x,fabsf(dot(d,q.ay))-q.b.y,fabsf(dot(d,q.az))-q.b.z);
 return len(V(max(l.x,0.f),max(l.y,0.f),max(l.z,0.f)))+min(max(l.x,max(l.y,l.z)),0.f)-q.r1;
}
static inline float smin(float a,float b,float k){if(k<=0)return min(a,b);float h=max(k-fabsf(a-b),0.f)/k;return min(a,b)-h*h*k*.25f;}
// distancia a la escena; near = primitiva más cercana
static float scene(V p,int*near=nullptr){float d=1e9,best=1e9;(void)best;
 for(auto&g:groups){float bd=len(p-g.c)-g.R;if(bd>d+g.maxk){continue;}
  float gd=1e9;for(int i:g.ids){const Prim&q=prims[i];float e=sdPrim(q,p);gd=smin(gd,e,q.k);if(near){float ea=(mats[q.mat].tex==0&&e>.007f)?e+1.f:e;if(ea<best){best=ea;*near=i;}}}
  if(g.amp>0&&gd<g.amp*2.5f){V q=p-g.flow*(dot(p,g.flow)*.86f);float n=vnoise(q*g.freq)*.68f+vnoise(q*(g.freq*2.3f)+V(7,3,1))*.32f;n=n*n*1.7f;gd-=g.amp*(n-.25f);}
  d=min(d,gd);}
 return d;}
// relieve de la superficie según el material (pelo, escamas, plumas, piedra...)
static float texH(int m,V p,float*tone=nullptr){const Mat&M=mats[m];V f=M.flow;float t=0,h=0;
 if(M.tex==1){ // pelo: ruido estirado en la dirección del flujo
  V a=p-f*(dot(p,f)*.82f);h=vnoise(a*M.scale)*.65f+vnoise(a*(M.scale*2.3f))*.35f;t=fbm(p*5.f,3);}
 else if(M.tex==2||M.tex==6){float f1,f2;V c;worley(p*M.scale,f1,f2,c);float e=smooth(0,.28f,f2-f1);h=e*(1-.45f*f1);t=hsh(floorf(c.x*7),floorf(c.y*7),floorf(c.z*7))*.6f+fbm(p*3.f,3)*.6f-.1f;if(tone)*tone=clampf(t+(1-e)*-.5f,0,1);return h;}
 else if(M.tex==3){ // plumas: celdas alargadas con raquis
  V a=p-f*(dot(p,f)*.62f);float f1,f2;V c;worley(a*M.scale,f1,f2,c);h=smooth(0,.3f,f2-f1)*(1-.5f*f1)+.18f*vnoise((p-f*(dot(p,f)*.9f))*(M.scale*7));t=hsh(floorf(c.x*5),floorf(c.y*5),floorf(c.z*5))*.7f+fbm(p*4.f,3)*.5f-.1f;}
 else if(M.tex==4){h=fbm(p*M.scale,5);t=fbm(p*M.scale*.4f,4);}
 else if(M.tex==5){h=vnoise(p*M.scale)*.6f+vnoise(p*M.scale*3)*.4f;t=fbm(p*6.f,4);} // cuero
 if(tone)*tone=clampf((t-.25f)*1.8f,0,1);return h;}
static V normalAt(V p){const float e=.0025f;V n(0);V k[4]={V(1,-1,-1),V(-1,-1,1),V(-1,1,-1),V(1,1,1)};for(auto&o:k)n=n+o*scene(p+o*e);return norm(n);}
static bool march(V ro,V rd,float&t,int&prim){t=.05f;for(int i=0;i<320;i++){V p=ro+rd*t;float d=scene(p);if(d<.0009f*max(t,1.f)){scene(p,&prim);return true;}t+=d*STEP;if(t>40)break;}return false;}
static float shadow(V ro,V rd){float res=1,t=.03f;for(int i=0;i<60;i++){float d=scene(ro+rd*t);res=min(res,9*d/t);if(res<.02f)break;t+=clampf(d,.015f,.4f);if(t>7)break;}res=clampf(res,0,1);return res*res*(3-2*res);}
static float aoAt(V p,V n){float o=0,s=1;for(int i=1;i<=5;i++){float h=.012f+.06f*i;o+=(h-scene(p+n*h))*s;s*=.72f;}return clampf(1-1.7f*o,0,1);}
#include "bg.h"
static V aces(V c){auto f=[](float x){return clampf((x*(2.51f*x+.03f))/(x*(2.43f*x+.59f)+.14f),0,1);};return V(f(c.x),f(c.y),f(c.z));}
static void load(const char*path){FILE*f=fopen(path,"r");char t[32];
 while(fscanf(f,"%31s",t)==1){
  auto v=[&](){V a;if(fscanf(f,"%f %f %f",&a.x,&a.y,&a.z)!=3)exit(2);return a;};auto s=[&](){float a;if(fscanf(f,"%f",&a)!=1)exit(3);return a;};
  if(!strcmp(t,"cam")){camP=v();camT=v();fov=s();}else if(!strcmp(t,"sun")){sunD=norm(v());sunC=v();}else if(!strcmp(t,"rim")){rimD=norm(v());rimC=v();}
  else if(!strcmp(t,"sky")){skyTop=v();skyHor=v();ambC=v();}else if(!strcmp(t,"fog")){fogC=v();fogDen=s();}else if(!strcmp(t,"dof")){focusD=s();aper=s();}
  else if(!strcmp(t,"glow")){Glow g;g.p=v();g.c=v();g.r=s();g.disc=s();glows.push_back(g);}
  else if(!strcmp(t,"mat")){Mat m;m.c=v();m.c2=v();m.spec=s();m.gloss=s();m.emis=s();m.tex=s();m.scale=s();m.bump=s();m.flow=norm(v());mats.push_back(m);}
  else if(!strcmp(t,"group")){groups.push_back(Group());Group&g=groups.back();g.maxk=0;g.scenery=s();g.amp=s();g.freq=s();g.flow=norm(v());if(g.amp>0)STEP=.6f;}
  else if(!strcmp(t,"bg")){bgKind=s();bgA=v();bgB=v();bgSeed=s();}
  else{Prim q;q.type=t[0]-'0';q.mat=s();q.k=s();
   if(q.type==0){q.a=v();q.b=v();q.r1=s();q.r2=s();}
   else if(q.type==1||q.type==3){q.a=v();q.b=v();if(q.type==3)q.r1=s();V e=v();float cy=cosf(e.x),sy=sinf(e.x),cp=cosf(e.y),sp=sinf(e.y),cr=cosf(e.z),sr=sinf(e.z);
     auto rot=[&](V p){V a(p.x*cr-p.y*sr,p.x*sr+p.y*cr,p.z);V b(a.x,a.y*cp-a.z*sp,a.y*sp+a.z*cp);return V(b.x*cy+b.z*sy,b.y,-b.x*sy+b.z*cy);};q.ax=rot(V(1,0,0));q.ay=rot(V(0,1,0));q.az=rot(V(0,0,1));}
   else if(q.type==4){q.a=v();q.b=v();V u=v(),nn=v();q.ay=norm(u);q.az=norm(nn-q.ay*dot(nn,q.ay));q.ax=cross(q.ay,q.az);q.type=1;}
   else{q.a=v();q.b=v();q.c=v();q.r1=s();}
   q.group=groups.size()-1;prims.push_back(q);groups.back().ids.push_back(prims.size()-1);groups.back().maxk=max(groups.back().maxk,q.k);}
 }
 fclose(f);
 for(auto&g:groups){V lo(1e9),hi(-1e9);auto add=[&](V p,float r){lo=V(min(lo.x,p.x-r),min(lo.y,p.y-r),min(lo.z,p.z-r));hi=V(max(hi.x,p.x+r),max(hi.y,p.y+r),max(hi.z,p.z+r));};
  for(int i:g.ids){Prim&q=prims[i];if(q.type==0){add(q.a,q.r1);add(q.b,q.r2);}else if(q.type==1)add(q.a,max(q.b.x,max(q.b.y,q.b.z)));else if(q.type==2){add(q.a,q.r1);add(q.b,q.r1);add(q.c,q.r1);}else add(q.a,len(q.b)+q.r1);}
  g.c=(lo+hi)*.5f;g.R=len(hi-lo)*.5f+g.amp*2;}
}
int main(int argc,char**argv){load(argv[1]);if(argc>4){W=atoi(argv[4]);H=atoi(argv[5]);}
 V fw=norm(camT-camP),rt=norm(cross(fw,V(0,1,0))),up=cross(rt,fw);float tf=tanf(fov*.5f*3.14159265f/180);
 vector<V> cine(W*H),cut(W*H);vector<float> depth(W*H,1e3f),alpha(W*H,0);
 const int SS=2;
 #pragma omp parallel for schedule(dynamic,2)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
  V acc(0),acc2(0);float dep=0;int hits=0;
  for(int s=0;s<SS*SS;s++){
   float px=x+(s%SS+.5f)/SS,py=y+(s/SS+.5f)/SS;float u=(2*px-W)/H,v=(H-2*py)/H;V rd=norm(fw+rt*(u*tf)+up*(v*tf));
   float t;int pi=-1;V col;bool hero=false;
   if(march(camP,rd,t,pi)){
    V p=camP+rd*t;V n=normalAt(p);const Prim&q=prims[pi];const Mat&M=mats[q.mat];float tone=0;hero=!groups[q.group].scenery;
    if(M.tex){float e=.004f;float h0=texH(q.mat,p,&tone);V g(texH(q.mat,p+V(e,0,0))-h0,texH(q.mat,p+V(0,e,0))-h0,texH(q.mat,p+V(0,0,e))-h0);g=g*(1/e);g=g-n*dot(g,n);n=norm(n-g*M.bump);}
    V base(0);float wsum=0;bool hard=M.emis>0||M.tex==0;for(int i:groups[q.group].ids){if(hard)break;const Prim&o=prims[i];const Mat&N=mats[o.mat];if((N.emis>0||N.tex==0)&&o.mat!=q.mat)continue;float d=sdPrim(o,p);float w=expf(-max(d,0.f)*42);if(w<.01f)continue;base=base+mix(N.c,N.c2,tone)*w;wsum+=w;}
    base=wsum>0?base*(1/wsum):mix(M.c,M.c2,tone);
    if(M.tex==1)base=base*(.7f+.6f*texH(q.mat,p));if(M.tex==2||M.tex==3)base=base*(.55f+.6f*texH(q.mat,p));if(M.tex==6)base=base*(.75f+.3f*texH(q.mat,p));if(M.tex==4)base=base*(.7f+.6f*texH(q.mat,p));if(M.tex==5)base=base*(.82f+.36f*texH(q.mat,p));
    float ao=aoAt(p,n),ndl=dot(n,sunD),sh=ndl>-.25f?shadow(p+n*.02f,sunD):0;V vdir=rd*-1;
    float soft=(M.tex==1||M.tex==3)?.5f:.35f;
    float diff=max(ndl,0.f)*sh,wrap=clampf((ndl+soft)/(1+soft),0,1)*(.25f+.75f*sh);
    V lit=base*(V(.06f,.055f,.06f)*ao)+base*(sunC*(diff*.78f+wrap*.22f))+base*ambC*((.55f+.45f*n.y)*ao)+base*rimC*(max(-n.y,0.f)*.06f*ao);
    float fr=powf(clampf(1-dot(n,vdir),0,1),3.f);float rl=max(dot(n,rimD),0.f);
    lit=lit+rimC*(fr*(.2f+rl)*(.3f+.7f*ao))*(base*.7f+V(.22f));
    V hv=norm(sunD+vdir);float sp=powf(max(dot(n,hv),0.f),M.gloss)*M.spec*sh;V hv2=norm(rimD+vdir);float sp2=powf(max(dot(n,hv2),0.f),M.gloss)*M.spec*.6f;
    lit=lit+sunC*sp+rimC*sp2;
    if(M.tex==6){V refr=norm(rd+n*-.18f);V bg=background(refr,u,v);float f2=powf(clampf(1-dot(n,vdir),0,1),1.6f);float ins=fbm(p*9.f,4);
     lit=mix(bg*base*3.2f+base*(.05f+.22f*ins),lit,.3f+.45f*f2)+base*(f2*f2*1.6f)+sunC*(powf(max(dot(n,hv),0.f),140)*1.4f);}
    if(M.emis>0)lit=base*M.emis*(.55f+.45f*max(dot(n,vdir),0.f));
    float fog=1-expf(-max(t-focusD,0.f)*fogDen);col=mix(lit,fogC,fog);dep+=t;
    for(auto&g:glows){V d=g.p-camP;float along=dot(d,rd);if(g.disc||along<0||along>t+.15f)continue;float dist=len(d-rd*along);col=col+g.c*expf(-dist*dist/(g.r*g.r)*2.2f);}
    if(hero){hits++;acc2=acc2+col;}
   }else{
    col=background(rd,u,v);dep+=30;
    for(auto&g:glows){V d=g.p-camP;float along=dot(d,rd);if(along<0)continue;float dist=len(d-rd*along);
      if(g.disc){float rr=dist/g.r;if(rr<1){float cr=fbm((camP+rd*along-g.p)*(5/g.r)+g.p,4);col=g.c*(.45f+.9f*cr)*(1-.35f*rr*rr);V lp=(camP+rd*along-g.p)*(1/g.r);if(g.disc==1&&len(lp-V(.55f,.3f,0))<.95f)col=col*.22f;}else col=col+g.c*(powf(max(0.f,1-(rr-1)/1.6f),3)*.16f);}
      else col=col+g.c*expf(-dist*dist/(g.r*g.r)*2.2f);}
   }
   acc=acc+col;}
  float inv=1.f/(SS*SS);cine[y*W+x]=acc*inv;depth[y*W+x]=dep*inv;alpha[y*W+x]=hits*inv;cut[y*W+x]=hits?acc2*(1.f/hits):V(0);}
 vector<V> dof=cine;float sc=H/960.f;
 #pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){float z=depth[y*W+x];float coc=min(fabsf(1/focusD-1/z)*aper*sc,9*sc);if(coc<.8f)continue;V s(0);float ws=0;
  for(int i=0;i<44;i++){float r=coc*sqrtf((i+.5f)/44),a=i*2.39996f;int X=x+r*cosf(a),Y=y+r*sinf(a);if(X<0||Y<0||X>=W||Y>=H)continue;float w=depth[Y*W+X]>z-.5f?1:.12f;s=s+cine[Y*W+X]*w;ws+=w;}
  if(ws>0)dof[y*W+x]=s*(1/ws);}
 vector<V> bl(W*H,V(0)),tmp(W*H,V(0));for(int i=0;i<W*H;i++){V c=dof[i];bl[i]=V(max(c.x-.85f,0.f),max(c.y-.85f,0.f),max(c.z-.85f,0.f));}
 int R=18*sc;for(int pass=0;pass<2;pass++){for(int y=0;y<H;y++){V s(0);for(int x=-R;x<W;x++){if(x+R<W)s=s+bl[y*W+x+R];if(x-R-1>=0)s=s-bl[y*W+x-R-1];if(x>=0)tmp[y*W+x]=s*(1.f/(2*R+1));}}
  for(int x=0;x<W;x++){V s(0);for(int y=-R;y<H;y++){if(y+R<H)s=s+tmp[(y+R)*W+x];if(y-R-1>=0)s=s-tmp[(y-R-1)*W+x];if(y>=0)bl[y*W+x]=s*(1.f/(2*R+1));}}}
 auto tone=[&](V c,float gr){c=aces(c*1.05f);c=V(powf(c.x,1/2.2f),powf(c.y,1/2.2f),powf(c.z,1/2.2f));return c+V(gr);};
 auto put=[](FILE*f,V c){unsigned char o[3]={(unsigned char)(clampf(c.x,0,1)*255),(unsigned char)(clampf(c.y,0,1)*255),(unsigned char)(clampf(c.z,0,1)*255)};fwrite(o,1,3,f);};
 FILE*a=fopen(argv[2],"wb"),*b=fopen(argv[3],"wb");fprintf(a,"P6 %d %d 255\n",W,H);fprintf(b,"P7\nWIDTH %d\nHEIGHT %d\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n",W,H);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){int i=y*W+x;float u=(x-W*.5f)/W,v=(y-H*.5f)/H;float vig=1-.7f*smooth(.28f,.75f,sqrtf(u*u+v*v*.8f));float gr=(hsh(x,y,11)-.5f)*.022f;
  put(a,tone((dof[i]+bl[i]*.9f)*(exposure*vig),gr));put(b,tone(cut[i]*(exposure*1.08f),0));unsigned char al=(unsigned char)(alpha[i]*255);fputc(al,b);}
 fclose(a);fclose(b);return 0;}
