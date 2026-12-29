import numpy as np
from PIL import Image
from scipy import ndimage
a=np.asarray(Image.open('shared/phim/thu/ha-nhan-4/goi-1.png'))
def manh(x0,x1): 
    b=a[:, x0:x1].copy(); n,_=ndimage.label(b[...,3]>40); c=np.bincount(n.ravel()); c[0]=0; b[...,3]*=(n==c.argmax()); return b
def trang(b):  # khối trắng lớn nhất gồm cả vệt bóng xám
    v=b[...,:3].astype(int); m=(v.min(2)>175)&(v.max(2)-v.min(2)<14)&(b[...,3]>200)
    n,_=ndimage.label(m); c=np.bincount(n.ravel()); c[0]=0; return ndimage.binary_fill_holes(n==c.argmax())
d=manh(0,590); w=ndimage.binary_dilation(trang(d),iterations=5); D=d.copy(); D[...,3]=D[...,3]*w
s=manh(590,1060); t=ndimage.binary_dilation(trang(s),iterations=3)
v=s[...,:3].astype(int); rom=(v[...,0]-v[...,2]>40)&(s[...,3]>100); n,_=ndimage.label(ndimage.binary_dilation(rom,iterations=6)); 
S=s.copy(); 
# vành mũ: cắt phần trắng và viền dưới của nó, giữ mọi điểm trong 6px quanh rơm
gan=ndimage.binary_dilation(ndimage.binary_fill_holes(ndimage.binary_opening(rom,iterations=2)),iterations=6)
co=(np.indices(gan.shape)[1]>280)&(np.indices(gan.shape)[0]<450)
S[...,3]=S[...,3]*(gan|co)
f=lambda x:(lambda i:i.crop(i.getbbox()))(Image.fromarray(x))
D,S=f(D),f(S); print('đầu',D.size,'mũ',S.size)
k=0.80; D=D.resize((int(D.width*k),int(D.height*k)),Image.LANCZOS)
Z=Image.new('RGBA',(1500,560),'#7d9a90'); ox,oy=70,60
Z.alpha_composite(D,(ox+45,oy+S.height+95-D.height))
m=Image.open('shared/phim/mat-ve/mau/m-lanh-lung-1.png').convert('RGBA'); m=m.crop(m.getbbox()); r=210/m.width; m=m.resize((210,int(m.height*r)),Image.LANCZOS); m=m.crop((0,int(m.height*.45),210,m.height))
Z.alpha_composite(m,(ox+75,oy+S.height+75-m.height))
Z.alpha_composite(S,(ox,oy))
Z.convert('RGB').save('out/ha-nhan-mu-sup-thu.png')
