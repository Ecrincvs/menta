import cv2,numpy as np,json,sys
T='C:/Users/klein/AppData/Local/Temp/claude/s/557939707977/scratchpad/reels/'
K=lambda n:cv2.imread(T+f'k/{n:03d}.png')
def quad(im,ic):
    """parlak ekranın dört kenarı: koyu çerçeveyle çevrili bölge → kenarlara doğru uydur"""
    g=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)[...,2]; m=(g>72).astype('uint8'); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3)))
    n,l=cv2.connectedComponents(m,connectivity=4); k=(l==l[ic[1],ic[0]]).astype('uint8'); c,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(c,key=cv2.contourArea); h=cv2.convexHull(c)[:,0].astype(float)
    hull=cv2.convexHull(c); e=.01
    while True:
        a=cv2.approxPolyDP(hull,e*cv2.arcLength(hull,True),True)
        if len(a)<=4: break
        e+=.004
    a=a[:,0].astype(float); P=c[:,0].astype(float); L=[]
    for i in range(4):
        p,q=a[i],a[(i+1)%4]; d=q-p; u=((P-p)@d)/(d@d); dist=abs(np.cross(np.append(d,0),np.column_stack([P-p,np.zeros(len(P))]))[:,2])/np.linalg.norm(d)
        s=P[(u>.12)&(u<.88)&(dist<7)]; vx,vy,x,y=cv2.fitLine(s.astype('float32'),cv2.DIST_HUBER,0,.01,.01).ravel(); L.append(np.cross([x,y,1],[x+vx,y+vy,1]))
    r=[]
    for i in range(4): z=np.cross(L[i-1],L[i]); r.append(z[:2]/z[2])
    r=np.array(r); o=r[np.argsort(r.sum(1))]; tl=o[0]; br=o[-1]; tr,bl=sorted(o[1:3],key=lambda z:-(z[0]-z[1])); return np.float32([tl,tr,br,bl]),cv2.contourArea(c)
if __name__=='__main__':
    R={}
    for n in (1,70,94,107,112,138):
        ic=(150,690) if n==1 else (110,740) if n==70 else (200,820) if n==94 else (360,640)
        try: q,a=quad(K(n),ic); R[n]=q; print(n,q.round(1).tolist(),a)
        except Exception as e: print(n,'x',e)
    W=np.zeros((1290,2160,3),'uint8')
    for i,(n,q) in enumerate(R.items()):
        im=K(n).copy(); cv2.polylines(im,[q.astype(int)],True,(0,0,255),1,cv2.LINE_AA); W[(i//3)*645:(i//3)*645+640,(i%3)*720:(i%3)*720+720]= im[(540 if n<100 else 60):(540 if n<100 else 60)+640]
    cv2.imwrite(T+'m.png',W)
