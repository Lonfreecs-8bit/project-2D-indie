"""Gravure du pilier -> assets/gravure.png, 400 x 263 (Pillow, NumPy, SciPy).
python3 tools/gravure.py gemini.jpg
Garde la composition de l'image et refait le rendu : pixels nets, cinq couleurs, créature en masse noire, voyageurs en silhouettes."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import binary_closing, binary_dilation, binary_fill_holes, binary_opening, gaussian_filter as G, label, median_filter

src = Image.open(sys.argv[1]).convert('RGB'); W0, H0 = src.size
src = src.crop((int(W0 * .016), int(H0 * .024), int(W0 * .984), int(H0 * .978)))   # sans la marge
INK, SOMBRE, MID, PAP, FEU = (np.array(c) for c in ((24, 22, 20), (58, 53, 46), (112, 104, 86), (196, 186, 154), (255, 195, 90)))


def base(w,h):
    a=np.array(src.resize((w,h),Image.BOX)).astype(float); lum=a@[.3,.59,.11]
    sat=a[...,0]-a[...,2]; feu=(a[...,0]>205)&(sat>62)&(lum>185)
    return lum,feu


def disque(r): y,x=np.mgrid[-r:r+1,-r:r+1]; return x*x+y*y<=r*r+1
def rendu(w):
    h=round(w*src.size[1]/src.size[0]); lum,feu=base(w,h); y,x=np.mgrid[:h,:w]; k=w/320
    # silhouette : tout ce qui est sombre au-dessus de l'eau, bouché, puis ouvert pour en retirer les voyageurs
    m=(G(lum,1.1*k)<112)|((x>w*.21)&(x<w*.36)&(y>h*.1)&(y<h*.45)&(lum<150)); m&=(y<h*.745)&(x>w*.205)&(x<w*.95)
    m=binary_fill_holes(binary_closing(m|(feu&(y<h*.4)),disque(int(2*k))))
    l,n=label(m); m=l==np.bincount(l.ravel())[1:].argmax()+1
    corps=binary_opening(m,disque(int(8*k)))
    # échine relevée à la main sur l'image d'origine (largeur 2352) : au-dessus, ce sont les voyageurs ou le ciel
    X=np.array([890,960,1080,1170,1280,1380,1450,1540,1640,1740,1830,1900,1960,2010,2050,2110,2190,2352]);Y=np.array([285,284,258,236,250,282,312,366,436,500,546,600,690,820,950,1070,1165,1400])
    ligne=np.interp(x[0]/w*2352*.968+2352*.016,X,Y,left=0); ligne=(ligne-1568*.024)/(1568*.954)*h
    corps&=y>=ligne; corps|=(y>=ligne)&(y<ligne+6*k)&(x>w*.385)&(x<w*.93)&(y<h*.74)
    tombe=m&(y>h*.4)&~corps&(x<w*.5); corps_t=corps|tombe           # franges qui pendent
    haut=(y<h*.38)&(x>w*.38)&(x<w*.82)&~corps&(y<ligne)
    det=np.array(src.resize((w,h),Image.LANCZOS).convert('L')).astype(float)
    fig=haut&(det<104); l,n=label(fig,np.ones((3,3))); c=np.bincount(l.ravel()); fig=(l>0)&(c[l]>12*k)
    q=np.digitize(G(lum,.4),[62,98,136]); q=np.where(y>h*.7,median_filter(np.digitize(G(lum,(.5,1.6)),[60,92,128]),(1,3)),q)
    vol=np.digitize(G(lum,2.4*k),[70,92]); q=np.where(corps,np.where(vol==0,0,np.where((x+2*y)%4<2,0,1)),q)
    q=np.where(corps&(vol==2)&((x+2*y)%4>=2),2,q); q=np.where(tombe,0,q)
    creux=corps&(x<w*.33)&(y<h*.48)&(lum>118)&~feu; q=np.where(creux,2,q)   # intérieur de la capuche éclairé
    q=np.where(haut,np.where(fig,0,3),q)
    ombre=binary_dilation(fig|corps_t,iterations=1)&~fig&~corps_t&(y<h*.7)
    maisons=((x<w*.24)|(x>w*.86))&(y>h*.52)&(y<h*.72)&(np.digitize(G(lum,.4),[62,98,136])<3)
    ciel=(y<h*.7)&~corps_t&~fig&~maisons; ton=G(np.where(fig|corps_t,190,lum),7*k)
    q=np.where(ciel,3,q); q=np.where(ciel&~ombre&(((y%4==0)&(ton<166))|((y%4==2)&(ton<140))),2,q)
    a=np.stack([INK,SOMBRE,MID,PAP])[q]
    l,n=label(feu,np.ones((3,3))); c=np.bincount(l.ravel()); f=(l>0)&(c[l]>3); a[f]=FEU
    return Image.fromarray(a.astype(np.uint8))


rendu(400).save(Path(__file__).parent.parent / "assets" / "gravure.png")
