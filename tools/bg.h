// Fondos pintados por código, con varias capas para dar profundidad. bgKind elige el paisaje; bgA/bgB, sus colores.
static float ridge(float x,float f,float seed){return fbm(V(x*f+seed,seed*3.1f,0),5)-.47f;}
static V stars(V col,float u,float v,float th){float st=hsh(floorf(u*430),floorf(v*430),7);if(st>th)col=col+V((st-th)*180);return col;}
static V bokeh(V col,float u,float v,V c,int n,float y0,float y1,float r0){for(int i=0;i<n;i++){float x=(hsh(i,1,(int)bgSeed)-.5f)*1.7f,y=y0+(y1-y0)*hsh(i,2,(int)bgSeed),r=r0*(.4f+hsh(i,3,(int)bgSeed));float d=sqrtf((u-x)*(u-x)+(v-y)*(v-y));if(d<r)col=col+c*((.35f+.65f*hsh(i,4,(int)bgSeed))*smooth(r,r*.55f,d));}return col;}
// árboles en capas: troncos con ramas y, si hay copa, manchas de hojas
static V trees(V col,V rd,V dark,float canopy,float snow){float y=rd.y;
 for(int l=0;l<4;l++){float dens=5.5f+l*4.2f;float fx=rd.x*dens+l*7.31f+bgSeed;int c=floorf(fx);float off=fx-c-.5f-(hsh(c,l,8)-.5f)*.5f;
  float lean=(hsh(c,l,9)-.5f)*.5f;off-=lean*y*dens*.25f;float w=(.05f+.09f*hsh(c,l,5))*(1-l*.17f);w*=1-clampf(y*.9f,0,.5f);float h=.2f+.6f*hsh(c,l,3);
  bool in=fabsf(off)<w+.012f*(fbm(V(off*40,y*50,c),3)-.5f)&&y<h;
  float by=y*13+hsh(c,l,2)*3;float br=fabsf((by-floorf(by))-.5f-fabsf(off)*1.1f);if(!in&&fabsf(off)<.34f&&br<.045f*(1-fabsf(off)*2.6f)&&hsh(c,(int)floorf(by),l)>.55f&&y<h)in=true;
  float leaf=0;if(canopy>0){float n=fbm(V(rd.x*(9+l*3)+l*3.7f,y*(13+l*3),bgSeed+l),5);leaf=smooth(.5f,.62f,n+(y-.24f+l*.05f)*1.1f*canopy)*smooth(.03f,.14f,y);}
  float m=in?1:leaf*.92f;if(m>0){V lc=mix(dark,bgB,.62f-l*.2f);if(snow>0&&!in)lc=mix(lc,V(.4f,.48f,.62f),smooth(.55f,.75f,fbm(V(rd.x*30,y*46,l),3))*snow*(.3f+l*.2f));col=mix(col,lc,m);}
 }return col;}
static V background(V rd,float u,float v){float y=rd.y;V col=mix(skyHor,skyTop,smooth(-.05f,.45f,y));
 float n=fbm(V(rd.x*3.2f+bgSeed,y*7.f,1.3f),6);
 float sd=max(dot(rd,norm(V(sunD.x,.3f,-1))),0.f);col=col+sunC*(powf(sd,7)*.05f);
 if(bgKind==0||bgKind==11){ // bosque (bgA = troncos, bgB = bruma); 11 = nevado
  col=mix(col,col*1.6f+V(.01f),smooth(.5f,.8f,n)*.6f);col=trees(col,rd,bgA,bgKind==0&&bgSeed<50?1.f:(bgKind==11?.55f:0),bgKind==11?1.f:0);
  float rays=smooth(.45f,.75f,vnoise(V((rd.x+y*.6f)*16,bgSeed,0)));col=col+bgB*(rays*.22f*smooth(-.05f,.3f,y));
  col=mix(col,bgB,smooth(.06f,-.12f,y)*.75f);
 }else if(bgKind==1){ // ciudad de noche con torre del reloj
  col=mix(col,col*1.8f,smooth(.52f,.8f,n)*.7f);
  for(int l=0;l<2;l++){float fx=rd.x*(11+l*7)+l*3.3f;int c=floorf(fx);float rh=-.03f+(.09f-l*.04f)*hsh(c,l,9)+(.06f-l*.02f)*max(0.f,1-fabsf(fx-c-.5f)*2.6f)-l*.03f;
   if(y<rh){col=mix(V(.008f,.01f,.022f),skyHor,.4f-l*.25f);float wx=(fx-c)*4,wy=y*46;if(hsh((int)floorf(wx)+c*7,(int)floorf(wy),l)>.86f&&y<rh-.012f&&fabsf(wx-floorf(wx)-.5f)<.2f&&fabsf(wy-floorf(wy)-.5f)<.28f)col=bgA;}}
  float x=rd.x+.19f;bool tw=(fabsf(x)<.065f&&y<.2f)||(y>=.2f&&y<.33f&&fabsf(x)<.08f*(1-(y-.2f)/.13f));
  if(tw){col=mix(V(.012f,.015f,.03f),skyHor,.2f);float r=len(V(x,y-.13f,0));if(r<.042f){col=bgA*(1-.4f*smooth(.02f,.042f,r));if((fabsf(x)<.0032f&&y>.13f&&y<.162f)||(fabsf(y-.13f)<.0032f&&x>0&&x<.026f)||(r>.033f&&fabsf(sinf(atan2f(y-.13f,x)*6))<.22f))col=V(.05f,.035f,.03f);}}
  col=stars(col,u,v,.9975f);
 }else if(bgKind==2){ // caverna (bgA = roca iluminada, bgB = cristales)
  col=mix(skyTop,bgA,smooth(.32f,.75f,fbm(V(rd.x*7+bgSeed,y*7,4.f),6)));
  float st=fbm(V(rd.x*24,y*3+bgSeed,0),4);if(y>.23f+.12f*(st-.5f)*4*.4f-.1f*hsh((int)floorf(rd.x*19),1,2))col=col*.35f;
  for(int i=0;i<11;i++){float cx=-.45f+.09f*i+.04f*hsh(i,1,(int)bgSeed),base=-.1f,hh=.07f+.27f*hsh(i,2,(int)bgSeed),ww=.014f+.024f*hsh(i,3,3),dx=rd.x-cx-(y-base)*(hsh(i,4,(int)bgSeed)-.5f)*.7f;
   if(y<base+hh&&fabsf(dx)<ww*(1-max(0.f,y-base-hh*.68f)/(hh*.32f)))col=mix(col,dx<0?bgB:bgB*.45f,.5f);}
  col=col+bgB*(.4f*powf(max(0.f,1-len(V(rd.x*1.4f,y-.06f,0))*2.2f),2));col=bokeh(col,u,v,bgB*.5f,22,-.3f,.45f,.014f);
 }else if(bgKind==3){ // cumbres bajo las estrellas
  col=mix(col,col*1.9f+V(.02f,.02f,.04f),smooth(.48f,.8f,n)*smooth(-.02f,.15f,y)*.75f);if(y>0&&n<.55f)col=stars(col,u,v,.9962f);
  for(int l=0;l<3;l++){float h=.17f-l*.075f+.34f*ridge(rd.x,2.5f+l*1.5f,l*9+bgSeed)*.5f+.02f*ridge(rd.x,30,l);if(y<h){col=mix(bgA,bgB,.6f-l*.24f);float snow=smooth(.05f,0,h-y)*smooth(.48f,.62f,fbm(V(rd.x*46,y*70,l),4));col=mix(col,bgB*2.2f+V(.03f),snow*(.6f-l*.2f));}}
 }else if(bgKind==4){ // mar o lago (bgA = agua, bgB = luz del horizonte)
  if(y>.02f){col=mix(col,col*1.7f+bgB*.12f,smooth(.45f,.75f,fbm(V(rd.x*4+bgSeed,y*16,0),6)));float isl=.02f+max(0.f,ridge(rd.x,5,bgSeed))*.3f;if(y<isl)col=mix(bgA,bgB,.35f);}
  else{float d=.02f-y;float w=fbm(V(rd.x*(5/(d+.05f))*.6f,1/(d+.02f)*1.1f,bgSeed),4);col=mix(bgB,bgA,smooth(0,.16f,d));col=col+bgB*(smooth(.56f,.75f,w)*(1.3f*max(0.f,1-fabsf(rd.x-.12f)*3)+.25f));}
  col=col+bgB*(powf(max(0.f,1-fabsf(y-.02f)*14),2)*.5f);
 }else if(bgKind==5){ // prado y colinas (bgA = hierba lejana, bgB = bruma)
  col=mix(col,col+bgB*.35f,smooth(.5f,.8f,n)*.8f);
  for(int l=0;l<3;l++){float h=.1f-l*.06f+ridge(rd.x,2.2f+l,l*4+bgSeed)*.2f+.012f*ridge(rd.x,40,l+2);if(y<h){col=mix(bgA,bgB,.66f-l*.28f);col=col*(.75f+.5f*fbm(V(rd.x*40,y*60,l),4));}
   float fx=rd.x*(16+l*8)+l;int c=floorf(fx);if(hsh(c,l,31)>.62f){float cy=h+.012f+.012f*hsh(c,l,2);if(len(V((fx-c-.5f)/(16+l*8),(y-cy)*.8f,0))<.022f*(.7f+fbm(V(rd.x*90,y*90,l),3)*.8f))col=mix(bgA*.55f,bgB,.55f-l*.25f);}}
  col=bokeh(col,u,v,bgB*.45f,26,-.45f,.2f,.016f);
 }else if(bgKind==6||bgKind==7){ // sala de piedra (6) con ventanal; 7 = biblioteca
  float wx=rd.x*9,wy=y*13;int row=floorf(wy);wx+=(row&1)*.5f;float mort=smooth(.0f,.09f,min(wx-floorf(wx),wy-row));
  col=bgA*(.45f+.7f*hsh((int)floorf(wx),row,(int)bgSeed))*(.35f+.65f*mort)*(.6f+.8f*fbm(V(rd.x*30,y*30,2),4));
  if(bgKind==7){float sy=y*8.5f;int r=floorf(sy);float bx=rd.x*52+r*13.7f;int c=floorf(bx);float ty=sy-r;if(ty<.12f)col=V(.028f,.015f,.008f);else if(ty<.55f+.4f*hsh(c,r,1)){V bc(hsh(c,r,2),hsh(c,r,3),hsh(c,r,4));col=mix(V(.08f,.035f,.018f),bc*.16f,.55f)*(.4f+.6f*sinf((bx-c)*3.14159f));if(fabsf(ty-.4f)<.02f)col=col+V(.09f,.06f,.015f);}else col=V(.012f,.007f,.004f);}
  float ax=rd.x-.17f,ay=y-.12f;float arch=ay<0?fabsf(ax):sqrtf(ax*ax+ay*ay);
  if(arch<.085f&&y>-.04f){col=bgB*(.75f+.5f*fbm(V(rd.x*11,y*11,bgSeed),4))*(1.25f-arch*5);if(fabsf(ax)<.004f||fabsf(y-.1f)<.004f||fabsf(fabsf(ax)-.043f)<.003f)col=V(.01f,.008f,.006f);}else if(arch<.1f&&y>-.05f)col=col*1.9f+bgB*.05f;
  col=col+bgB*(.32f*powf(max(0.f,1-len(V(ax,ay-.02f,0))*3.2f),2));col=col*(1-.6f*smooth(.12f,.45f,y))*(.45f+.55f*smooth(.65f,.05f,fabsf(rd.x-.1f)));
  col=bokeh(col,u,v,bgB*.3f,14,-.3f,.4f,.01f);
 }else if(bgKind==8){ // desierto
  col=mix(col,bgB,smooth(.5f,.8f,fbm(V(rd.x*3+bgSeed,y*20,0),5))*.4f);
  for(int l=0;l<3;l++){float h=.09f-l*.065f+ridge(rd.x,1.7f+l*.8f,l*5+bgSeed)*.22f;if(y<h){col=mix(bgA,bgB,.55f-l*.24f);col=col*(.8f+.35f*smooth(0,.05f,h-y)+.12f*sinf(y*330+fbm(V(rd.x*9,y*9,l),3)*14));col=mix(col,col*1.8f,smooth(.012f,0,h-y));}}
  col=mix(col,bgB,smooth(.05f,-.02f,fabsf(y-.02f)-.02f)*.35f);col=bokeh(col,u,v,bgB*.25f,18,-.3f,.4f,.008f);
 }else if(bgKind==9){ // tormenta (bgB = relámpago)
  float c1=fbm(V(rd.x*3.5f+bgSeed,y*6,0),7),c2=fbm(V(rd.x*8,y*13+3,1),6);col=mix(skyTop,skyHor,smooth(.3f,.72f,c1));col=col+skyHor*(smooth(.52f,.8f,c2)*.8f);
  for(int k=0;k<2;k++){float bx=(k?.23f:-.2f)+(fbm(V(y*11,k*9,bgSeed),5)-.5f)*.22f+(fbm(V(y*44,k,2),3)-.5f)*.03f;float d=fabsf(rd.x-bx);if(y<.38f-k*.07f){col=col+bgB*(.9f*expf(-d*d/.000006f)+.14f*expf(-d*d/.002f));}}
  float h=-.035f+ridge(rd.x,3,bgSeed)*.2f;if(y<h)col=bgA*(.8f+.4f*fbm(V(rd.x*30,y*40,0),4));
  col=col+V(.05f,.06f,.09f)*(smooth(.8f,.95f,vnoise(V((u+v*.25f)*190,v*9,0)))*.9f);
 }else if(bgKind==10){ // ciénaga de noche (bgB = fuegos fatuos)
  col=mix(col,col*1.8f,smooth(.5f,.8f,n)*.6f);col=trees(col,rd,bgA,0,0);
  float m=fbm(V(rd.x*5+bgSeed,y*22,0),5);col=mix(col,skyHor*1.5f,smooth(.09f,-.06f,y+(m-.5f)*.14f)*.7f);
  float fx=rd.x*70;int c=floorf(fx);float h=-.07f+.14f*hsh(c,4,4)*hsh(c,5,5);if(y<h&&fabsf(fx-c-.5f-(y+.1f)*(hsh(c,1,1)-.5f)*9)<.13f)col=bgA*.6f;
  col=bokeh(col,u,v,bgB,20,-.25f,.3f,.012f);
 }else{ // cielo nocturno con nebulosa
  float a=fbm(V(rd.x*4+bgSeed,y*4,0),7),b=fbm(V(rd.x*7,y*7+4,2),7);col=mix(skyTop,skyHor,smooth(.35f,.8f,a));col=col+bgA*(powf(smooth(.45f,.85f,b),2)*.8f)+bgB*(powf(smooth(.5f,.9f,fbm(V(rd.x*3,y*9,5),6)),2)*.6f);
  col=stars(col,u,v,.9935f);col=stars(col,u*.37f,v*.37f,.997f);
 }
 return col;}
