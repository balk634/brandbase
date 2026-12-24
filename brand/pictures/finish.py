# clean.py name:out/path[:q] ... : renders are 1.5x; bring to size, smooth the shadow, no visible frame, write webp
import sys,os,numpy as np; from PIL import Image,ImageFilter
P='D:/Downloads/brandbase/public/images/'
def box(x,r,ax):
    n=x.shape[ax]; p=np.concatenate([np.zeros_like(np.take(x,[0],ax)),np.cumsum(x,ax,dtype='float64')],ax); i=np.arange(n); hi=np.minimum(i+r+1,n); lo=np.maximum(i-r,0); sh=[1,1]; sh[ax]=n; return (np.take(p,hi,ax)-np.take(p,lo,ax))/(hi-lo).reshape(sh)
def blur(x,r):
    for _ in range(3): x=box(box(x,r,0),r,1)
    return x
def distance_transform_edt(m,k=8):  # how far each pixel is from the object, worked out small and scaled up
    H,W=m.shape; h,w=max(2,H//k),max(2,W//k); s=np.asarray(Image.fromarray(((~m)*255).astype('uint8')).resize((w,h),Image.BOX))>40; ys,xs=np.where(s)
    if not len(ys): return np.full((H,W),1e3)
    e=s&~(np.pad(s,1)[:-2,1:-1]&np.pad(s,1)[2:,1:-1]&np.pad(s,1)[1:-1,:-2]&np.pad(s,1)[1:-1,2:]); ey,ex=np.where(e); yy,xx=np.mgrid[0:h,0:w]; d=np.full((h,w),1e9)
    for i in range(0,len(ey),64): d=np.minimum(d,(((yy[...,None]-ey[i:i+64])**2+(xx[...,None]-ex[i:i+64])**2).min(-1)))
    d=np.where(s,0,np.sqrt(d))*k; return np.asarray(Image.fromarray(d.astype('float32'),'F').resize((W,H),Image.BICUBIC)).clip(0).astype('float64')
def clean(f,k=1/1.5):
    im=Image.open(f).convert('RGBA'); a=np.asarray(im).astype('float64')/255; pm=np.dstack([a[...,:3]*a[...,3:],a[...,3]]); W,H=round(im.width*k),round(im.height*k)
    ch=[np.asarray(Image.fromarray(pm[...,i].astype('float32'),'F').resize((W,H),Image.LANCZOS)) for i in range(4)]; al=np.clip(ch[3],0,1); rgb=np.clip(np.dstack(ch[:3])/np.maximum(al,1e-4)[...,None],0,1)
    solid=al>.985; near=np.array(Image.fromarray((solid*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)))>0
    w=(~near).astype('float64'); r=max(3,int(.006*max(W,H))); wb=np.maximum(blur(w,r),1e-3); sh=blur(al*w,r)/wb; col=np.dstack([blur(rgb[...,i]*al*w,r)/np.maximum(blur(al*w,r),1e-3) for i in range(3)])
    ring=np.concatenate([x.ravel() for x in (sh[:3],sh[-3:],sh[:,:3],sh[:,-3:])]); m_=np.concatenate([x.ravel() for x in (near[:3],near[-3:],near[:,:3],near[:,-3:])]); base=min(.10,max(.012,float(np.percentile(ring[~m_],35)) if (~m_).any() else .012))
    sh=np.clip((sh-base)/(1-base),0,1); yy,xx=np.mgrid[0:H,0:W]; bd=np.minimum(np.minimum(xx,W-1-xx),np.minimum(yy,H-1-yy)).astype('float64'); od=distance_transform_edt(~solid); t=np.clip(bd/np.maximum(bd+od,1e-6)/.62,0,1); fade=t*t*(3-2*t)
    al2=np.where(solid,1,np.where(near,al,sh)); al2=np.where(near,al2,al2*fade); out=np.where(near[...,None],rgb,col); return Image.fromarray((np.dstack([out,al2])*255+.5).astype('uint8'))
def film(base,steps,out,bg):  # each step laid on its own colour: large, and every second one small for phones
    def flat(im): b=Image.new('RGB',im.size,bg); b.paste(im,(0,0),im); return b
    steps=[int(k) for k in steps.split(',')]; os.makedirs(os.path.dirname(out),exist_ok=True)
    for k in steps:
        im=clean(f'{base}-f{k:02d}.png',1.); flat(im).save(f'{out}-{k:02d}.webp',quality=76,method=6)
        if k%2==0 or k==max(steps): flat(im.resize((560,560),Image.LANCZOS)).save(f'{os.path.dirname(out)}/s-{k:02d}.webp',quality=74,method=6)
    print(out,len(steps),'frames')
if __name__=='__main__':
    if sys.argv[1]=='film': film(*sys.argv[2:6]); sys.exit()
    base,n,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]; a=0
    for i in range(n):
        x=np.asarray(Image.open(f'{base}-p{i}.png').convert('RGBA')).astype('float64')/255
        if x[...,3].max()<.98: sys.exit(f'{base}: pass {i} came out blank, run it again')
        a=a+np.dstack([x[...,:3]*x[...,3:],x[...,3]])/n
    al=a[...,3:]; Image.fromarray((np.clip(np.dstack([a[...,:3]/np.maximum(al,1e-4),al]),0,1)*255+.5).astype('uint8')).save(f'{base}.png')
    im=clean(f'{base}.png'); im.save(out,quality=88,alpha_quality=90,method=6); print(out,im.size,os.path.getsize(out)//1024,'KB')
