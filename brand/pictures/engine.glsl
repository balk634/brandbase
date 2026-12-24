#version 300 es
precision highp float; precision highp int;
layout(location=0) out vec4 oObj; layout(location=1) out vec4 oFloor;
uniform vec2 uRes; uniform int uFrame; uniform int uSpp; uniform vec3 uBg; uniform int uPart; uniform float uT;
uniform vec3 uCam; uniform vec3 uTgt; uniform float uFov; uniform vec2 uShift; uniform vec3 uKey; uniform float uKeyI; uniform float uAmb; uniform float uSoft;
uint sd;
float rnd(){ sd = sd*747796405u+2891336453u; uint w=((sd>>((sd>>28u)+4u))^sd)*277803737u; w=(w>>22u)^w; return float(w)/4294967296.0; }
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
float h21(vec2 p){ return h31(vec3(p,7.31)); }
vec2 h22(vec2 p){ return vec2(h21(p),h21(p+41.7)); }
float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*ns(p); p=p*2.03+vec3(3.1,1.7,5.2); a*=.5; } return s; }
vec3 grd(vec3 p,float f){ float e=.35/f; float a=ns(p*f); return vec3(ns((p+vec3(e,0,0))*f)-a,ns((p+vec3(0,e,0))*f)-a,ns((p+vec3(0,0,e))*f)-a); }
// short paper fibres, each one its own way, never a pattern
float fib(vec2 p,float f,float dens){ float o=0.; for(int k=0;k<3;k++){ vec2 q=p*f*(1.+.37*float(k))+float(k)*17.3; vec2 ip=floor(q); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=ip+vec2(i,j); vec2 h=h22(g+float(k)*5.); if(h21(g+9.1+float(k))>dens) continue; float a=h.x*6.283; vec2 v=q-g-.2-.6*h; v=mat2(cos(a),-sin(a),sin(a),cos(a))*v; float L=.22+.42*h.y; o=max(o,smoothstep(.045,.012,abs(v.y+.10*sin(v.x*4.+h.y*9.)))*smoothstep(L,L*.6,abs(v.x))*(.4+.6*h.y)); } } return o; }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
// small flakes scattered through a solid: 1 on a flake, 0 off it
float flk(vec3 p,float f,float dens,float sz){ vec3 q=p*f; vec3 c=floor(q),r=fract(q); float m=0.; for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z); vec2 a=h22(c.xy+g.xy+(c.z+g.z)*17.3),b=h22(c.yz+g.yz+(c.x+g.x)*31.7+5.); if(b.y>dens) continue; vec3 o=g+vec3(a,b.x)-r; vec2 h=h22(a*91.+b*37.); o.xz=rot(h.x*6.28)*o.xz; o.xy=rot(h.y*3.1)*o.xy; float s=sz*(.55+.9*h.y); m=max(m,1.-smoothstep(s*.75,s,length(o*vec3(1.,2.3,1.5)))); } return m; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float smax(float a,float b,float k){ return -smin(-a,-b,k); }
float rbox(vec3 p,vec3 b,float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
float caps(vec3 p,vec3 a,vec3 b,float r){ vec3 pa=p-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-r; }
float cyl(vec3 p,float r,float h,float e){ vec2 d=vec2(length(p.xz)-r+e,abs(p.y)-h+e); return min(max(d.x,d.y),0.)+length(max(d,0.))-e; }
struct Mat{ vec3 al; float ro; float f0; float metal; float glass; vec3 tint; float sss; };
const float FAR=40.;
//SCENE
#ifndef HASBUMP
vec3 bumpn(vec3 p,vec3 n,float id){ return n; }
#endif
// map(p) -> vec2(dist, id); id 0 is the floor and is handled apart
vec2 world(vec3 p){ vec2 m=map(p); if(p.y<m.x) m=vec2(p.y,0.); return m; }
vec3 nrm(vec3 p,float e){ vec2 k=vec2(1,-1); return normalize(k.xyy*world(p+k.xyy*e).x+k.yyx*world(p+k.yyx*e).x+k.yxy*world(p+k.yxy*e).x+k.xxx*world(p+k.xxx*e).x); }
bool march(vec3 o,vec3 d,float tmax,out float t,out float id){ t=.002; id=-1.;
 for(int i=0;i<STEPS;i++){ vec3 p=o+d*t; if(t>tmax) return false; if(p.y>TOP&&d.y>0.) return false;
  if(p.y>TOP){ t+=max((p.y-TOP)/-d.y,.001); continue; }
  vec2 m=world(p); if(m.x<.0004+.0001*t){ id=m.y; return true; } t+=m.x*STEPK; }
 id=world(o+d*t).y; return true; }
float shadow(vec3 o,vec3 d){ float t=.006,tr=1.; for(int i=0;i<STEPS;i++){ vec3 p=o+d*t; if(p.y>TOP) return tr; vec2 m=map(p);
  if(m.x<.0006){ if(GLS==0) return 0.; Mat q=material(p,vec3(0,1,0),m.y); if(q.glass>.5){ tr*=.93; t+=.05; if(tr<.35) return tr; continue; } return 0.; } t+=max(m.x*STEPK,.0015); } return tr; }
vec3 ortho(vec3 n){ return normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))); }
vec3 cone(vec3 n,float ca){ float z=mix(1.,ca,rnd()),f=6.2831853*rnd(),r=sqrt(max(0.,1.-z*z)); vec3 u=ortho(n),v=cross(n,u); return normalize(u*cos(f)*r+v*sin(f)*r+n*z); }
vec3 cosd(vec3 n){ float r=rnd(),f=6.2831853*rnd(); vec3 u=ortho(n),v=cross(n,u); return normalize((u*cos(f)+v*sin(f))*sqrt(r)+n*sqrt(1.-r)); }
vec3 env(vec3 d,bool key){ vec3 k=normalize(uKey); vec2 kh=normalize(k.xz); float side=dot(d.xz,kh);
 float up=smoothstep(.02,.80,d.y); vec3 c=vec3(1.,.988,.968)*uAmb*(mix(.30,1.06,up)+.24*side*up); if(key){ float zen=smoothstep(.84,.995,d.y); c*=1.-ZEN*zen+ZEN*3.*zen*side; }
 vec3 f=normalize(vec3(-kh.x,.62,-kh.y)),fu=normalize(cross(f,vec3(0,1,0))),fv=cross(fu,f); float z=dot(d,f); if(z>0.){ vec2 q=abs(vec2(dot(d,fu),dot(d,fv)))/z; c+=vec3(.93,.965,1.)*uAmb*.95*smoothstep(.78,.56,q.x)*smoothstep(.34,.22,q.y); }
 if(key){ vec3 u=normalize(cross(k,vec3(0,1,0))),v=cross(u,k); z=dot(d,k); if(z>0.){ vec2 q=vec2(dot(d,u),dot(d,v))/z; q=abs(q)/uSoft; float w=smoothstep(1.,.86,max(q.x,q.y)); c+=vec3(1.,.965,.91)*uKeyI*.42*w*(1.-.18*q.y); } }
 return c; }
// rough gloss, the way real surfaces spread a highlight
vec3 ggx(vec3 n,float a){ float u=rnd(),f=6.2831853*rnd(); float c=sqrt((1.-u)/(1.+(a*a-1.)*u)),z=sqrt(max(0.,1.-c*c)); vec3 t=ortho(n),b=cross(n,t); return normalize(t*cos(f)*z+b*sin(f)*z+n*c); }
float g1(float x,float a){ return 2.*x/(x+sqrt(a*a+(1.-a*a)*x*x)); }
vec3 ball(){ float z=2.*rnd()-1.,f=6.2831853*rnd(),r=sqrt(max(0.,1.-z*z)); return vec3(cos(f)*r,z,sin(f)*r); }
void main(){
 vec4 A=vec4(0),B=vec4(0);
 for(int s=0;s<uSpp;s++){
  sd=uint(gl_FragCoord.x)*1973u+uint(gl_FragCoord.y)*9277u*7u+uint(uFrame*uSpp+s)*26699u+1u; rnd(); sd^=uint(uFrame*uSpp+s)*2654435769u; rnd();
  float r1=2.*rnd(),r2=2.*rnd(); vec2 j=vec2(r1<1.?sqrt(r1)-1.:1.-sqrt(2.-r1),r2<1.?sqrt(r2)-1.:1.-sqrt(2.-r2))*.8;
  vec2 uv=((gl_FragCoord.xy+j)*2.-uRes)/uRes.y+uShift;
  vec3 f=normalize(uTgt-uCam),rt=normalize(cross(f,vec3(0,0,-1))),up=cross(rt,f);
  vec3 o=uCam,d=normalize(f+(rt*uv.x+up*uv.y)*tan(uFov*.5)); 
  vec3 L=vec3(0),T=vec3(1); bool key=true,refl=false; float first=-1.; bool inside=false; float ca=cos(uSoft*.62);
  for(int b=0;b<BOUNCES;b++){
   float t,id;
   if(inside){ t=.004; bool ex=false; for(int i=0;i<90;i++){ vec3 p=o+d*t; float m=-map(p).x; if(m<.0005){ ex=true; break; } t+=max(m*.9,.001); }
     vec3 p=o+d*t; Mat m=material(p,vec3(0,1,0),map(p).y); T*=exp(-m.tint*t); vec3 n=-nrm(p,.0012); 
     vec3 rf=refract(d,n,IOR); float c=max(dot(-d,n),0.); float r0=.03; float F=rf==vec3(0)?1.:r0+(1.-r0)*pow(1.-c,5.);
     if(rnd()<F){ d=reflect(d,n); o=p+n*.003; } else { d=rf; o=p-n*.004; inside=false; } key=true; continue; }
   if(!march(o,d,FAR,t,id)){ if(first<0.) first=0.; L+=T*env(d,key); break; }
   vec3 p=o+d*t; if(first<0.) first=id<.5?1.:2.;
   vec3 n; Mat m;
   if(id<.5){ n=vec3(0,1,0); m=Mat(uBg,1.,0.,0.,0.,vec3(0),0.); if(refl) m.al*=mix(.72,.20,smoothstep(.9,3.2,length(p.xz))); } else { n=nrm(p,NEPS); if(dot(n,d)>0.) n=normalize(n-d*dot(n,d)*1.02); m=material(p,n,id); vec3 bn=bumpn(p,n,id); if(dot(bn,d)<-.02) n=bn; }
   if(m.glass>.5){ float c=max(dot(-d,n),0.); float F=.025+.975*pow(1.-c,5.); if(rnd()<F){ d=reflect(d,n); o=p+n*.004; } else { d=refract(d,n,1./IOR); o=p-n*.005; inside=true; } key=true; refl=false; continue; }
   float c=max(dot(-d,n),0.); float F=m.f0+(1.-m.f0)*pow(1.-c,5.)*(1.-m.ro*.7); if(m.metal>.5) F=1.; if(id<.5) F=0.;
   if(rnd()<F){ float a=max(m.ro*m.ro,.0012); vec3 h=ggx(n,a); vec3 r=reflect(d,h); float nl=dot(n,r); if(nl<=0.){ r=reflect(d,n); nl=max(dot(n,r),.02); h=n; } float nv=max(c,.03),vh=max(dot(-d,h),0.); T*=min(1.35,g1(nl,a)*g1(nv,a)*vh/(nv*max(dot(n,h),.02))); if(m.metal>.5) T*=m.al+(1.-m.al)*pow(1.-vh,5.); d=r; refl=true; key=m.ro<.6||m.metal>.5; o=p+n*.004; }
   else { if(m.glass<0.){ // light goes in and comes out a little further along, warm colours furthest
     float dm=-m.glass*1.5; float r=(rnd()<.25?-dm:-3.*dm)*log(max(rnd(),1e-4)); float rm=9.*dm; if(r<rm){ float ph=6.2831853*rnd(); vec3 tu=ortho(n),tv=cross(n,tu); vec3 q0=p+(tu*cos(ph)+tv*sin(ph))*r; float hh=min(sqrt(rm*rm-r*r),r*1.6+.004); vec3 q=q0+n*hh; float tt=0.; bool ok=false; float qi=id; for(int i=0;i<26;i++){ vec2 w=map(q-n*tt); if(w.x<.0008){ ok=tt>0.; qi=w.y; break; } tt+=w.x*STEPK; if(tt>2.*hh) break; }
      if(ok&&abs(qi-id)<.95){ q-=n*tt; vec3 ne=nrm(q,NEPS); Mat m2=material(q,ne,qi); float mx=max(m2.al.x,max(m2.al.y,m2.al.z)); vec3 dc=dm*mix(vec3(.30),vec3(1.12),m2.al/max(mx,.01)); vec3 Rc=.25*exp(-r/dc)/dc+.25*exp(-r/(3.*dc))/dc; float pd=.25*exp(-r/dm)/dm+.25*exp(-r/(3.*dm))/dm; m.al=mix(m.al,m2.al,.2)*min(Rc/pd,vec3(3.)); p=q; n=ne; vec3 bn=bumpn(p,n,qi); if(dot(bn,ne)>.5) n=normalize(mix(ne,bn,.6)); } } }
     T*=m.al; vec3 l=cone(normalize(uKey),ca); float nl=dot(n,l); float w=m.sss; float nw=max((nl+w)/(1.+w),0.);
     if(nw>0.){ vec3 so=p+n*.006; float sh=shadow(so,nl>0.?l:normalize(l+n*(-nl+.05))); L+=T*vec3(1.,.96,.9)*uKeyI*2.*(1.-ca)*nw*sh; }
     d=cosd(n); o=p+n*.004; key=false; refl=false; }
   if(b>2){ float q=max(T.x,max(T.y,T.z)); if(rnd()>q) break; T/=max(q,.05); }
  }
  L=min(L,vec3(7.));
  if(first>1.5) A+=vec4(L,1.); else B+=vec4(L,1.);
 }
 oObj=A; oFloor=B;
}
