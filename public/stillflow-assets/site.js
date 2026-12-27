const inks={"light":{"name":"Grove","dark":false,"bg":"#FCFDF9","pane":"#F1F5EE","ink":"#172820","dim":"#516259","act":"#204E38","work":"#13583C","color":["#13583C","#34717A"],"lo":["#145138","#30666d"],"hi":["#38725a","#54878e"],"sun":"#D21D5B","hot":"#A40F46","tint":"#E5F4D9","soft":"#FFD5E1","button":"#163F2B","buttonText":"#F7FFF1","buttonIcon":"#BCF178","butter":"#FFF0F5","heading":"#204E38","deep":"#b9154f","glow":"#D21D5B","complete":"#516259","idle":"#516259","palette":"Grove","mark":"#12603E"},"dark":{"name":"Grove","dark":true,"bg":"#111B17","pane":"#1A2922","ink":"#EEF6ED","dim":"#B4C4B9","act":"#C1EBAD","work":"#91D2A2","color":["#91D2A2","#8BCFD9"],"lo":["#7eb78d","#79b4bc"],"hi":["#a0d8ae","#9bd5dc"],"sun":"#FF6996","hot":"#FF9BBC","tint":"#293F2C","soft":"#64283F","button":"#C2ED89","buttonText":"#122B1D","buttonIcon":"#122B1D","butter":"#3A202B","heading":"#C1EBAD","deep":"#ff85ab","glow":"#FF6996","complete":"#B4C4B9","idle":"#B4C4B9","palette":"Grove","mark":"#D7F3E1"}}
const films={"en":{"src":"/stillflow-assets/board-en.mp4","poster":"/stillflow-assets/board-en.png"},"ko":{"src":"/stillflow-assets/board-ko.mp4","poster":"/stillflow-assets/board-ko.png"}}
const Motion=(()=>{
const {sin,cos,min,max,PI,abs,hypot,sqrt}=Math,TAU=PI*2,clamp=u=>min(1,max(0,u)),mix=(x,y,t)=>x*(1-t)+y*t
const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
function shade(a,b,u){
 if(u<=0)return a;if(u>=1)return b
 let x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);return '#'+[16,8,0].map(k=>Math.round(mix((x>>k)&255,(y>>k)&255,u)).toString(16).padStart(2,'0')).join('')
}
function stroke(c,p,ink,wd,alpha=1){
 if(!p.length||wd<.01||alpha<.004)return
 c.globalAlpha=alpha;c.beginPath();c.moveTo(p[0][0],p[0][1])
 for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1])
 c.strokeStyle=ink;c.lineWidth=wd;c.stroke()
}
function spot(c,x,y,r,ink,a=1){
 if(r<=0)return;c.globalAlpha=a;c.fillStyle=ink;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
}
function grad(c,w,stops){let g=c.createLinearGradient(0,0,w,0);for(let [p,col] of stops)g.addColorStop(clamp(p),col);return g}
function pts(n,fn){let p=[];for(let i=0;i<=n;i++)p.push(fn(i/n,i));return p}
function curve(knots,steps=22){
 let out=[knots[0]]
 for(let j=1;j<knots.length;j++){
 let k=knots[j],o=out.at(-1)
 for(let i=1;i<=steps;i++){
 let t=i/steps,u=1-t
 out.push([0,1].map(x=>u*u*u*o[x]+3*u*u*t*k[x]+3*u*t*t*k[x+2]+t*t*t*k[x+4]))
 }}
 return out
}
// A loose overhand knot. The same three crossings can be read from either side.
const knots=[[[-2.15,0],[-1.15,0,-0.82,0.46,-0.2,0.46],[0.86,0.46,0.99,-0.96,0,-0.96],[-0.99,-0.96,-0.86,0.46,0.2,0.46],[0.82,0.46,1.15,0,2.15,0]],[[-2.15,0],[-1.43,0,-1.18,0.69,-0.4,0.69],[0.68,0.69,0.42,-0.92,1.1,-0.92],[1.94,-0.92,1.43,0.35,0.52,0.35],[-0.4,0.35,-0.61,-0.63,-1.08,-0.63],[-1.91,-0.63,-1.7,0.36,-1.02,0.36],[-0.44,0.36,0.62,0,2.15,0]],[[-2.15,0],[-1.31,0,-0.99,-0.92,-0.52,-0.8],[-0.18,-0.71,-0.18,0.77,0.57,0.77],[1.46,0.77,0.98,-0.46,0,-0.46],[-0.98,-0.46,-1.46,0.77,-0.57,0.77],[0.18,0.77,0.18,-0.71,0.52,-0.8],[0.99,-0.92,1.31,0,2.15,0]],[[-2.15,0],[-1.4,0,-0.9,0.48,-0.27,0.65],[1.39,1.1,1.41,-0.72,0.36,-0.72],[-0.53,-0.72,-1.39,0.5,-0.48,0.82],[0.36,1.11,0.38,0.03,0.01,-0.38],[-0.44,-0.92,-1.17,-0.75,-1.15,-0.12],[-1.14,0.41,0.53,0,2.15,0]],[[-2.15,0],[-1.2,0,-0.74,-0.34,0.3,-0.34],[1.9,-0.34,0.88,1.61,0.29,0.5],[-0.05,-0.15,-0.11,-0.51,-0.44,-0.74],[-1.18,-1.24,-1.36,0.34,-0.36,0.34],[0.74,0.34,1.2,0,2.15,0]],[[-2.15,0],[-1.65,0,-1.11,0.51,-0.56,0.51],[0.09,0.51,0.14,-0.92,-0.62,-0.92],[-1.49,-0.92,-1.55,0.51,-0.36,0.51],[0.32,0.51,0.48,-0.62,1.07,-0.62],[1.81,-0.62,1.64,0.68,0.88,0.68],[0.39,0.68,0.35,0,1.48,0],[1.75,0,1.85,0,2.15,0]],[[-2.15,0],[-1.23,0,-0.99,0.4,-0.58,0.4],[0.68,0.4,0.14,-0.85,0.81,-0.85],[1.64,-0.85,1.23,0.85,0,0.85],[-1.23,0.85,-1.64,-0.85,-0.81,-0.85],[-0.14,-0.85,-0.68,0.4,0.58,0.4],[0.99,0.4,1.23,0,2.15,0]],[[-2.15,0],[-1.31,0,-0.99,0.92,-0.52,0.8],[-0.18,0.71,-0.18,-0.77,0.57,-0.77],[1.46,-0.77,0.98,0.46,0,0.46],[-0.98,0.46,-1.46,-0.77,-0.57,-0.77],[0.18,-0.77,0.18,0.71,0.52,0.8],[0.99,0.92,1.31,0,2.15,0]],[[-2.15,0],[-1.13,0,-0.71,0.4,0.25,0.4],[1.17,0.4,1.14,-0.86,0.57,-0.86],[0.06,-0.86,-0.06,0.86,-0.57,0.86],[-1.14,0.86,-1.17,-0.4,-0.25,-0.4],[0.71,-0.4,1.13,0,2.15,0]],[[-2.15,0],[-1.27,0,-0.98,-0.81,-0.29,-0.81],[0.58,-0.81,0.9,0.44,0.27,0.84],[-0.51,1.34,-1.16,0.21,-0.55,-0.2],[0.27,-0.74,1.02,0,2.15,0]],[[-2.15,0],[-1.3,0,-0.84,0.47,-0.37,0.47],[0.34,0.47,0.51,-1.31,1.08,-0.73],[1.78,-0.01,0.08,1.5,-0.42,0.45],[-1.24,-1.27,0.28,-1.4,-0.05,-0.46],[-0.29,0.21,-1.29,0.39,-1.29,-0.06],[-1.29,-0.52,-0.44,-0.72,0.2,-0.36],[1.15,0.1,1.27,0,2.15,0]],[[-2.15,0],[-1.48,0,-1.28,-0.26,-0.71,-0.26],[0.31,-0.26,0.37,0.88,1.03,0.88],[1.75,0.88,1.42,-0.48,0.54,-0.48],[-0.56,-0.48,-0.53,0.63,-1.25,0.63],[-1.94,0.63,-1.62,-0.76,-0.84,-0.76],[0.07,-0.76,0.73,0,2.15,0]]].map(a=>curve(a,24)),lineK=knots[8]
const sailK=curve([[-2.15,0],[-1.05,0,-.26,.89,.53,.38],[1.48,-.23,1.18,-1.16,.35,-.97],[-.33,-.82,-1.23,.17,-.57,.67],[.10,1.19,.82,.32,1.23,.17],[1.60,.04,1.96,0,2.15,0]],32)
function crosses(a,b,same){
 const hits=[]
 for(let i=0;i<a.length-1;i++){
 let [x,y]=a[i],dx=a[i+1][0]-x,dy=a[i+1][1]-y,l=min(x,x+dx),r=max(x,x+dx)
 for(let j=same?i+5:0;j<b.length-1;j++){
 let m=b[j],n=b[j+1]
 if((m[0]<l&&n[0]<l)||(m[0]>r&&n[0]>r))continue
 let ex=n[0]-m[0],ey=n[1]-m[1],den=dx*ey-dy*ex
 if(abs(den)<.00001)continue
 let h=m[0]-x,k=m[1]-y,p=(h*ey-k*ex)/den,q=(h*dy-k*dx)/den
 if(p>=0&&p<1&&q>=0&&q<1)hits.push({i,j,x:x+p*dx,y:y+p*dy})
 }}
 return hits
}
function bridge(c,p,i,x,y,r,func){
 let l=i,f=i
 while(l>1&&hypot(p[l][0]-x,p[l][1]-y)<r*1.7)l--
 while(f<p.length-1&&hypot(p[f][0]-x,p[f][1]-y)<r*1.7)f++
 c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip()
 func(p.slice(l,f+1));c.restore()
}
function streak(c,path,t,sz=2.2,a=.82,ink='#fff'){
 if(a<.002)return
 let pos=(t+1000)%1,n=path.length-1,b=Math.floor(n*pos)
 let head=ease(pos*14)*ease((1-pos)*12)*a
 for(let j=0;j<12;j++){let i=b-j;if(i<1)break
 stroke(c,[path[i-1],path[i]],ink,sz,(1-j/12)*head)}
}
function ribbon(c,p,k0,k1,k2,thick,opacity=1){
 if(p.length<2)return
 let rows=p.map(([x,y,r,t],i)=>{
 let a=p[max(0,i-1)],b=p[min(i+1,p.length-1)],dx=b[0]-a[0],dy=b[1]-a[1],length=hypot(dx,dy)||1
 return [x,y,-dy*r/length,dx*r/length,t]})
 let edge=m=>rows.map(([x,y,dx,dy])=>[x+m*dx,y+m*dy])
 const upper=edge(1),lower=edge(-1),outline=upper.concat(lower.slice().reverse())
 c.beginPath();c.moveTo(...outline[0]);for(let i=1;i<outline.length;i++)c.lineTo(...outline[i]);c.closePath()
 let g=c.createLinearGradient(p[0][0],p[0][1],p.at(-1)[0],p.at(-1)[1])
 for(let [i,s] of [[0,k0],[.37,k1],[.84,k2],[1,k1]])g.addColorStop(i,s)
 c.fillStyle=g;c.globalAlpha=opacity;c.fill()
 stroke(c,upper,k0,max(.55,thick*.09),.7*opacity)
 stroke(c,lower,'#fff',max(.62,thick*.09),.55*opacity)
 stroke(c,edge(-.57),'#fff',max(.4,thick*.07),.29*opacity)
}
function trace(c,o){
 let {s,w,h,kind=0,held=0,time=0,slot=0,completed=0,phase=0,dense=false,detail=false}=o
 if(w<=1||h<5)return
 c.save();c.lineCap='round';c.lineJoin='round'
 let u=ease(held),live=1-u,v=ease(completed),short=w<115,base=min(1,sqrt(w/184)),size=min(h/102,detail?1.38:1.12)*(.72+base*.28),k0=s.lo[slot],k1=s.color[slot],k2=s.hi[slot],t=time,seed=phase*.941+.15
 let amp=min(h*.226,w*.106,detail?37:27)*(1-v),R=detail?1.32:1,tt=o.lag??1
 let wave=(x,a=1,b=0)=>a*amp*(.79*sin(x*TAU*(.96+.14*cos(seed))+seed-1.0*t+b)+.21*sin(x*TAU*1.77+seed*.2-1.61*t+b))*sin(PI*x)

 function endEase(x){return ease(x*6)*ease((1-x)*6)}
 if(v>.999){
 stroke(c,[[0,0],[w,0]],s.complete,1.65,1);spot(c,0,0,3,s.complete);c.restore();return
 }
 if(kind===0||kind===1){
  const isSilk=kind===1,preset=isSilk?sailK:(knots[(o.knot||9)-1]||lineK)
  let m=o.large?1.2:1;let sc=min(h*(isSilk?.317:.326)*m,w/5.75,(isSilk?34:32)*R*m)
  const loose=ease(held/.50),stretch=isSilk?1:.52+.48*u;sc*=stretch;let sx=sc*(isSilk?1.33:1.18), span=4.3*sx
  if(span>w*.704&&!isSilk){sx=w*.704/4.3;span=w*.704}else if(span>w*.81){sx=w*.81/4.3;span=w*.81}
  let end=w-(isSilk?0:min(w*.182,dense?25:32*R)*u),start=end-span,ratio=start/end; w=end
  const point=(p,j)=>{
   const X=w*p,near=ease((X-start+span*.75)/(.75*span)),stage=ease((X-start+span*.38)/(span*.39)),z=clamp((X-start)/span)
   let y=wave(p,isSilk?1.1:.91),x=X,dy=min(h*.098,9.9*R,w*.043)*endEase(p)
   let space=dy*(.8+.26*sin(TAU*p-t*1.03+seed))*(1-stage*(isSilk?u:loose))
   if(!isSilk)y+=j*space
   const slide=(1-u)*u*4
   y=mix(y,(j*space*.67+wave(p,.32))*(1-stage),(isSilk?u:loose)*(.48+.52*near))
   if(X>=start-.0001&&u>0){
     let n=clamp(z)*(preset.length-1),f=Math.floor(n),a=preset[f],b=preset[min(f+1,preset.length-1)]
     const fx=mix(a[0],b[0],n-f),fy=mix(a[1],b[1],n-f)
     let pull=isSilk?clamp(u+.55*u*(1-u)*(.45-z)):clamp(loose+loose*(1-loose)*.86*(.5-z))
     x=mix(X,start+(fx+2.15)*sx,pull)+.105*span*slide*sin(PI*z)
     y+=fy*sc*pull+sc*.075*slide*sin(TAU*z)
   }
   return [x,y]
  }
  let tailN=158,leadN=65,path=j=>pts(leadN,x=>point(x*ratio,j)).slice(0,-1).concat(pts(tailN,x=>point(ratio+(1-ratio)*x,j)))
  let lead=path(0)
  const heatOn=ease((held-.39)/.25),ropeColor=shade(k1,s.sun,heatOn),topColor=shade(k2,s.glow,heatOn),btm=shade(k0,s.deep,heatOn)
  if(!isSilk){
    let th=(dense?1.6:2.7*R)*base**.24,width=mix(th,min(sc*.244,8.2*R),loose)
    let inks=[k1,k0,shade(k1,k2,.63)]
    let g=grad(c,w,[[0,k2],[max(0,ratio-.29),k1],[ratio+.11,ropeColor],[ratio+.36,ropeColor],[ratio+.54,topColor],[ratio+.76,ropeColor],[1,ropeColor]])
    for(let j of [-1,1]){let p=path(j)
     let ink=grad(c,w,[[0,k1],[max(.05,ratio-.18),inks[j+1]],[min(.99,ratio+.02),shade(inks[j+1],s.sun,u)],[1,shade(inks[j+1],s.sun,u)]])
     stroke(c,p.slice(0,leadN+Math.floor(tailN*(1-ease((held-.02)/.23)))),ink,th,.95)
     if(u<.1)streak(c,p,t*.128+seed*.123+.18*j,th*.84,.88*(1-v))
    }
    stroke(c,lead,g,th)
    if(u>.0001){
     let a=lead.slice(leadN-1);let hot=shade(k1,s.sun,ease(held/.33))
     const cord=p=>{stroke(c,p,hot,width)}
     let at=leadN-1;for(let e=0;e<7;e++){let j=at-7+e;stroke(c,[lead[j],lead[j+1]],shade(k1,hot,e/6),mix(th,width,e/6))}
     cord(a)
     const cross=crosses(a,a,true)
     cross.forEach(({i,j,x,y},ix)=>{
       let idx=ix%2===0?j:i
       bridge(c,a,idx,x,y,width*1.43,p=>{stroke(c,p,s.bg,width*1.83);cord(p)})
     })
    }
    if(u>.001){
     let r=min(8.4*R,h*.108)*ease(u*4)
     spot(c,w,0,r+1.3,s.bg);spot(c,w,0,r,s.sun)
    }
    streak(c,lead,t*.14+.4+seed*.133,th,.91*live)
  }else{
    let th=min(h*.109,(detail?15.5:12.6),w*.062)
    let band=lead.map(([x,y],i)=>{
     let p=i<leadN?i/leadN*ratio:ratio+(i-leadN)/tailN*(1-ratio),q=clamp((i-leadN)/tailN)
     let free=.16+.84*(.5+.5*cos(p*TAU*1.41-t*.8+seed))
     let folded=.55+.19*cos(TAU*(q-.3))-.38*Math.exp(-((q-.468)**2)/.0022)
     let r=th*mix(free,folded,u*ease((p-ratio+.27)/.32))*(.10+.9*ease(min(p,1-p)*6.1))
     return [x,y,r,p]
    })
    let norm=ease((u-.28)/.40);if(norm<1)ribbon(c,band,k0,k1,k2,th);if(norm>0){
     c.save();let cut=leadN+Math.floor(tailN*.462)
     ribbon(c,band.slice(0,leadN+1),k0,k1,shade(k1,k0,.23),th,norm)
     ribbon(c,band.slice(leadN-1,cut+1),k1,ropeColor,topColor,th,norm)
     let front=band.slice(cut)
     const cross=crosses(band.slice(leadN,cut+1),front,false)
     for(let {j,x,y} of cross){
      bridge(c,front,j,x,y,th*1.32,p=>stroke(c,p,s.bg,th*1.50,.94*u))
     }
     ribbon(c,front,shade(ropeColor,s.deep,.39*u),shade(ropeColor,s.deep,.18*u),topColor,th,norm);c.restore()
    }
    streak(c,band,t*.116+seed*.15,th*.21,.42*live)
  }
 }

 else if(kind===2){
   const mPlait=o.large?1.20:1; const length=min(w*.64,124*R*mPlait,h*1.98*mPlait),begin=w-length,count=164
   let thick=min(h*.072,6.7*R,w*.0335)
   let tones=[shade(k0,k1,.23),k1,k2],heat=[shade(s.deep,s.sun,.58),s.sun,shade(s.glow,s.sun,.12)],paths=[]
   const gap=min(13.7*R,h*.136,w*.083)
   for(let j=0;j<3;j++){
    let ink=grad(c,w,[[0,tones[1]],[max(0,begin/w-.24),tones[j]],[1-.84*length/w,shade(tones[j],heat[j],u)],[1,shade(tones[j],heat[j],u)]])
    let p=pts(count,x=>{
     let r=clamp((x*w-begin)/length),easeIn=ease(r*6)*ease((1-r)*5.2)
     let theta=r*TAU*.984+j*TAU/3-.25
     let baseY=(j-1)*gap*(.7+.24*sin(x*TAU*1.4-t+seed))*endEase(x)
     let free=wave(x,.82)+baseY
     let knot=wave(x,.35)*(1-ease(r*5))+baseY*.88*(1-ease(r*6))+sin(theta)*min(22*R,h*.212,length*.18)*easeIn
     let lag=ease(held+1.56*held*(1-held)*(.44-r))
     return [w*x,mix(free,knot,lag),cos(theta)]
    })
    let wd=mix(thick*.47,max(thick*.62,thick*.90),u)
    paths.push({p,ink,wd})
    function rope(line){stroke(c,line,ink,wd,.99);stroke(c,line,'#ffffff',wd*.18,.16*u)}
    rope(p)
    if(u<.99)streak(c,p,t*.123+seed*.159+j*.095,thick*.43,.8*(1-u))
   }
   if(u>.35){
    let start=max(2,Math.floor(begin/w*count))
    for(let j=0;j<3;j++)for(let k=j+1;k<3;k++){
      let a=paths[j],b=paths[k]
      for(let idx=start;idx<count-2;idx++){
       let d=a.p[idx][1]-b.p[idx][1],e=a.p[idx+1][1]-b.p[idx+1][1]
       if((d>=0)===(e>=0))continue
       let front=a.p[idx][2]>b.p[idx][2]?a:b
       let [x,y]=front.p[idx],r=front.wd*1.5
       if(x>w-r*1.5)continue
       bridge(c,front.p,idx,x,y,r,p=>{
        stroke(c,p,s.bg,front.wd*1.64,ease((u-.33)/.25));stroke(c,p,front.ink,front.wd);stroke(c,p,'#ffffff',front.wd*.18,.16*u)
       })
      }
    }
   }
 }else{
   let skip=min(w*.27,h*.55,45*R)*ease(held*1.63),reach=w-skip
   let n=150,high=min(15*R,h*.127,w*.048)
   const running=pts(n,x=>[x*w,wave(x,.72)+sin(PI*x)*sin(x*PI*3+seed*.7-1.33*t)*high*.44])
   let a=pts(n,(x,i)=>{
     let q=ease(x*2.8),f=x*reach
     return [f,mix(running[i][1],-high*1.02*sin(PI*x),u)]
   })
   const wd=max(1.7,min(3.5*R,h*.044))
   let ink=grad(c,w,[[0,k0],[.43,shade(k1,s.deep,u*.45)],[.73,shade(k2,s.sun,u)],[1,shade(k1,s.sun,u)]])
   let scale=dense?w+2:(o.px||w/8)
   for(let j=1;j<=40&&w-j*scale>0;j++){
    let x=w-j*scale,z=min(13*R,h*.153)
    stroke(c,[[x,-z],[x,z]],s.dim,1.18,.14*live)
   }
   if(u>.001){
    let m=reach
    for(let j=0;j<m;j+=10)stroke(c,[[j,0],[min(m,j+4),0]],s.dim,1.7,.40*u)
   }

   stroke(c,a,ink,wd)
   for(let j=1;j<=40&&w-j*scale>0;j++){
    let x=w-j*scale
    if(x<6||x>reach-6)continue
    let at=Math.round(min(n-2,n*x/reach)),y=a[at][1]
    if(j%2){
      let z=min(13*R,h*.153)
      stroke(c,[[x,-z],[x,z]],s.bg,5,live)
      stroke(c,[[x,-z],[x,z]],k1,1.45,live*.49)
    }else{
      stroke(c,a.slice(max(0,at-3),at+4),s.bg,wd+3.4,live);stroke(c,a.slice(max(0,at-4),at+5),ink,wd)
    }
   }
   let j=(.081*t+seed*.153+100)%1,slide=clamp((1-u)*1.9)
   let x=held>0?1:j,bead=a[clamp(x)*n|0]
   let sz=min(h*.102,10.8*R,w*.09),blink=ease(j*8)*ease((1-j)*8)
   let r=held>0?sz*ease(held*6):sz*.61*blink
   if(r>1){spot(c,bead[0],bead[1],r+1.6,s.bg);spot(c,bead[0],bead[1],r,shade(k1,s.sun,u));spot(c,bead[0]-r*.21,bead[1]-r*.31,r*.32,shade(k2,s.glow,u),.78)}
 }
 if(v>0){c.globalAlpha=v;c.fillStyle=s.bg;c.fillRect(-1,-h/2,w+1,h);stroke(c,[[0,0],[w,0]],s.dim,1.5,.4*v)}
 if(o.origin!==false){let r=(dense?3.6:4.8)*R;spot(c,0,0,r,k1);spot(c,0,0,r*.56,s.bg)}
 c.restore()
}
return {trace,crosses,lineK,sailK}
})()

const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), root=document.documentElement, frame=$('#board'), modal=$('#viewer'),movie=$('#movie')
let english=new URL(location).searchParams.get('lang')!=='ko' && location.hash!=='#ko',night=location.hash==='#dark',opened=false,origin,when='',answerAt=0,decision='',inView=false
const L=(ko,en)=>english?en:ko
for(const el of $$('[data-en]'))el.dataset.ko??=el.innerHTML
function localize(){
 root.lang=L('ko','en');root.classList.toggle('dark',night)
 document.title='Stillflow — '+L('여러 AI의 일, 한눈에.','Many agents. One clear view.')
 for(const el of $$('[data-en]'))el.innerHTML=el.dataset[L('ko','en')]
 $('#lang span').textContent=L('EN','KO')
 if(movie.dataset.locale!==root.lang){
   movie.pause()
   const film=films[root.lang]
   movie.dataset.locale=root.lang
   movie.poster=film.poster
   movie.src=film.src
   movie.load()
 }
 $('.scrollmark').setAttribute('aria-label',L('보드 보기','View the board'))
 $('#how form button').setAttribute('aria-label',L('닫기','Close'))
 window.dispatchEvent(new Event('stillflow-language'))
 for(const [s,v] of [['#lang',L('Switch to English','Switch to Korean')],['#theme',night?L('라이트 모드','Light mode'):L('다크 모드','Dark mode')],['#close',L('닫기','Close')],['#reset',L('다시 보기','Replay')]])$(s).setAttribute('aria-label',v)
 frame.title=L('Stillflow 보드 예시','Stillflow sample board')
 showDecision();updateReply();drawExample(performance.now())
}
function bootApp(key='board'){
 const route=[L('ko','en'),key,night?'dark':'light'].join('/')
 frame.src='/stillflow-assets/board.html?view='+encodeURIComponent(route)
}
function openProduct(key){
 if(!opened)origin=document.activeElement
 if(key!=='current')bootApp(key)
 opened=true;$('.stage').inert=false;$('.mob-open').inert=true;document.body.classList.add('expanded');$('#productbar').hidden=false
 for(const e of $$('.pageShell>header,.intro,.under,.scrollmark,#reply,.green,#sources,footer'))e.inert=true
 $('#exit').focus({preventScroll:true})
}
function exitProduct(){
 if(!opened)return
 opened=false;$('.mob-open').inert=false;document.body.classList.remove('expanded');$('#productbar').hidden=true
 for(const e of $$('.pageShell>header,.intro,.under,.scrollmark,#reply,.green,#sources,footer'))e.inert=false
 if(origin)origin.focus({preventScroll:true})
}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==frame.contentWindow)return
 if(e.data?.closePreview)exitProduct()
 if(e.data?.previewMode){
  const {lang,theme}=e.data.previewMode;if(!['ko','en'].includes(lang)||![0,1,false,true].includes(theme))return
  if(english!==(lang==='en')||night!==Boolean(theme)){english=lang==='en';night=!!theme;localize()}
 }
})
function play(){
 modal.showModal();movie.currentTime=0;movie.play().catch(()=>{})
}
modal.onclose=()=>movie.pause()
modal.onclick=e=>{if(e.target===modal&&e.clientY<modal.getBoundingClientRect().top)modal.close()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')exitProduct()})
$('#lang').onclick=()=>{english=!english;const url=new URL(location.href);url.searchParams.set('lang',english?'en':'ko');history.replaceState(null,'',url);localize();frame.contentWindow.postMessage({demoLanguage:root.lang},'*')}
$('#theme').onclick=()=>{night=!night;localize();frame.contentWindow.postMessage({demoTheme:+night},'*')}
$('#exit').onclick=exitProduct;$('#close').onclick=()=>modal.close()
for(const b of $$('[data-open]'))b.onclick=()=>openProduct(b.dataset.open)
for(const b of $$('[data-video]'))b.onclick=play
let reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,freeze=false
const cv=$('#thread'),c=cv.getContext('2d')
function drawExample(now){
 const s=night?inks.dark:inks.light,dt=when?(now-answerAt)/1000:0
 c.clearRect(0,0,1050,240);c.save();c.scale(2,2);c.translate(10,60)
 Motion.trace(c,{w:504,h:119,s:{...s,bg:night?'#1e3027':'#e6f1e4'},kind:0,phase:5,time:when?dt+1.4:1.4,slot:1,held:when?Math.max(0,1-dt/1.37):1,completed:when?Math.min(1,Math.max(0,(dt-2.5)/.45)):0,knot:9,detail:true})
 c.restore()
 if(when&&dt>2.92){
 c.fillStyle=s.complete;c.beginPath();c.arc(1028,120,16,0,Math.PI*2);c.fill();c.strokeStyle=s.bg;c.lineWidth=3.5;c.lineJoin='round';c.lineCap='round';c.stroke(new Path2D('M1021 120l5 5 9 -10'))
 }
}
function updateReply(){
 const done=when&&performance.now()-answerAt>2940
 $('.lab').classList.toggle('resolved',!!when)
 $('#status').textContent=!when?L('4분 대기','Waiting for 4 min'):done?L('완료','Done'):L('예약 중','Booking')
 $('#hint').textContent=!when?L('체험용 예시예요. 실제 예약은 진행되지 않아요.','Try a time. No real booking will be made.'):done?L(when+' · 4명 예약 완료 (예시)',when+' · Table for four confirmed (demo)'):L(when+' 선택 · 예약 요청 중',when+' selected · Sending your choice')
 for(let b of $$('[data-time]')){b.disabled=!!when;b.classList.toggle('chosen',when===b.dataset.time)}
}
let req=0
function animate(now){drawExample(now);if(when&&!reduced&&now-answerAt<3020)req=requestAnimationFrame(animate);else updateReply()}
for(const b of $$('[data-time]'))b.onclick=()=>{
 when=b.dataset.time;answerAt=performance.now()-(reduced?3100:0);updateReply();animate(performance.now())
}
$('#reset').onclick=()=>{cancelAnimationFrame(req);when='';updateReply();drawExample(performance.now())}
function showDecision(){
 $('#ack').hidden=!decision;$('.answer').hidden=!!decision
 $('#saved').textContent=!decision?'':decision==='once'?L('이번 배포에만 적용합니다.','Applied to this release only.'):L('고객몰의 다음 배포부터 적용합니다.','Saved for future Store releases.')
}
for(let b of $$('[data-save]'))b.onclick=()=>{decision=b.dataset.save;showDecision()}
$('#undo').onclick=()=>{decision='';showDecision()}
new IntersectionObserver(items=>{inView=items[0].isIntersecting;frame.contentWindow.postMessage({visible:inView},'*')}).observe(frame)
localize();bootApp()


for(const b of $$('[data-how]'))b.onclick=()=>$('#how').showModal()


;(()=>{
 const field=$('#toys'),paths=$$('#strands path'),icons={"muse":"/stillflow-assets/asset-4.jpg","dots":"/stillflow-assets/asset-6.jpg","pickle":"/stillflow-assets/asset-7.jpg","claude":"/stillflow-assets/asset-3.svg","codex":"/stillflow-assets/asset-5.svg","knot":"/stillflow-assets/asset-8.svg","crest":"/stillflow-assets/asset-9.svg"}
 let group=[],sag=[],w=0,h=0,radius=0,cached=0,raf=0,lastTick=0,arranged=false,seen=false,visible=false,drag=null,settled=0,skip=false
 const clamp=(v,l,r)=>Math.min(r,Math.max(l,v))
 const collection=['claude','codex','dots','muse','pickle','crest']
 const knotLine=document.createElementNS('http://www.w3.org/2000/svg','path')
 const shape=knotLine.cloneNode()
 shape.setAttribute('d','M0 45 C55 45 78 67 128 67 C174 67 172 5 142 5 C115 5 109 85 82 85 C52 85 50 23 98 23 C148 23 167 45 224 45')
 const distances=shape.getTotalLength()
 const points=Array.from({length:111},(_,i)=>shape.getPointAtLength(distances*i/110))
 knotLine.setAttribute('class','knotted')
 $('#strands').append(knotLine)
 let fraction=0,goal=0
 function resetKnot(tied){
   goal=tied?0:1
   if(reduced)fraction=goal
   knotLine.setAttribute('aria-label',tied?L('매듭 정리','Straighten the threads'):L('다시 묶기','Tie again'))
 }
 let nextIcon=0,lastSpawn=0
 const cap=()=>w<700?10:14
 const word=$('.wordfield')
 knotLine.setAttribute('tabindex','0');knotLine.setAttribute('role','button')
 function prune(){
  while(group.length>cap()){
   const oldest=group.shift()
   if(drag?.t===oldest)drag=null
   if(document.activeElement===oldest.el)word.focus({preventScroll:true})
   oldest.el.remove()
  }
 }
 function spawn(x){
   if(!seen){size();seed();seen=true}
   resetKnot(true);arranged=false
   const seq=nextIcon++
   const offset=Math.sin(seq*2.4)*radius*.75
   insert(seq%collection.length,false,clampX(x+offset))
   prune()
   if(reduced)order();else start()
 }
 word.onclick=e=>spawn(e.detail?e.clientX-field.getBoundingClientRect().left:w/2)
  const clampX=(x)=>clamp(x,radius+1,w-radius-1)
 const floor=x=>h-radius*.6-8-(Math.cos(x/w*Math.PI*4+1)*.5+.5)*radius*1.04
 const label=(n)=>({claude:'Claude',codex:'Codex',dots:'ChatGPT · dots',muse:'Meta Muse',pickle:'Pickle',knot:L('내 차례','Your turn'),crest:'Stillflow'})[n]
 function size(){
 const prev=w;w=field.clientWidth;h=field.clientHeight
 if(!w||!h)return
 radius=clamp(w*.0305,22,53);prune()
 field.style.setProperty('--diam',radius*2+'px')
 for(let t of group){t.x=clampX(t.x*w/(prev||w));t.y=clamp(t.y,radius,h-radius)}
 sag=Array.from({length:70},()=>0)
 if(reduced)order();else start()
 }
 function spring(x){return floor(x)+sag[Math.round(clamp(x/w,0,1)*(sag.length-1))]}
 function draw(){
 const mid=w*.5,z=Math.min(radius/74,w/1040),y0=floor(mid)-radius*.24
 knotLine.setAttribute('d',points.map((p,i)=>{
 const dx=(p.x-112)*(1-fraction)+(i*224/110-112)*fraction
 return (i?'L':'M')+(mid+dx*z).toFixed(2)+' '+(y0+(p.y-45)*z*(1-fraction)).toFixed(2)
 }).join(' '))
 knotLine.style.strokeWidth=String(3+z*10*(1-fraction));knotLine.style.opacity=String(1-fraction)
 paths.forEach((p,k)=>{let d=''
 for(let i=0;i<sag.length;i++){let x=w*i/(sag.length-1);d+=(i?'L':'M')+x.toFixed(1)+' '+(floor(x)+sag[i]+(k-1)*radius*.24).toFixed(1)}
 p.setAttribute('d',d)})
 group.forEach(t=>{t.el.style.transform='translate3d('+(t.x-radius).toFixed(1)+'px,'+(t.y-radius).toFixed(1)+'px,0) rotate('+t.angle.toFixed(1)+'deg)'})
 }
 function order(){
 if(!w)return
 const slots=Math.max(1,Math.min(group.length,Math.floor(w*.92/(radius*2.3))))
 group.forEach((t,i)=>{
 const n=i%slots,row=Math.floor(i/slots),count=Math.min(slots,group.length-row*slots)
 const x=w*.5+(n-(count-1)/2)*Math.min(radius*2.75,w*.9/Math.max(1,count-1))
 t.tx=clampX(x);t.ty=floor(t.tx)-radius*(1+row*2.22)
 if(reduced){t.x=t.tx;t.y=t.ty;t.angle=0}
 })
 draw()
 }
 function step(dt){
 fraction+=clamp(goal-fraction,-dt*1.46,dt*1.46);const dips=sag.map(()=>0)
 let motion=0
 for(let t of group){
 if(t===drag?.t)continue
 if(w>660&&!arranged&&t.y>h-radius*4&&Math.abs(t.x-w*.5)<radius*2.7&&fraction<.8)t.vx+=(t.x<w*.5?-1:1)*dt*480
 if(t.delay>0){t.delay-=dt;motion++;continue}
 t.vy+=dt*(arranged?(t.ty-t.y)*75-t.vy*15:Math.max(970,h*3.2))
 if(arranged)t.vx+=dt*((t.tx-t.x)*75-t.vx*15)
 t.vx*=Math.exp(-dt*.75);t.y+=t.vy*dt;t.x+=t.vx*dt
 t.angle+=t.spin*dt;t.spin*=Math.exp(-dt*1.7)
 if(arranged)t.angle*=Math.exp(-dt*7)
 if(t.x<radius||t.x>w-radius){t.x=clampX(t.x);t.vx*=-.58}
 if(t.y<radius&&t.vy<0)t.vy=0
 if(arranged){motion+=Math.abs(t.vx)+Math.abs(t.vy);continue}
 const level=spring(t.x)-radius
 if(t.y>level){
 const hit=t.vy;t.y=level;t.vy=hit>52?-hit*.44:0;t.vx*=.85;t.spin*=.45
 if(hit>130)t.spin+=t.vx*.27
 for(let i=0;i<sag.length;i++){let x=w*i/(sag.length-1);dips[i]+=Math.exp(-(((x-t.x)/(radius*2.15))**2))*(radius*.09+Math.max(0,hit-100)*.028)}
 }
 motion+=Math.abs(t.vx)+Math.abs(t.vy)
 }
 if(!arranged)for(let pass=0;pass<4;pass++)for(let i=0;i<group.length;i++)for(let j=i+1;j<group.length;j++){
 const a=group[i],b=group[j];if(a.delay>0||b.delay>0)continue
 let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,gap=radius*2.06-d;if(gap<=0)continue
 dx/=d;dy/=d
 const x=drag?.t===a?0:drag?.t===b?1:.5
 a.x=clampX(a.x-gap*dx*x);a.y-=gap*dy*x;b.x=clampX(b.x+gap*dx*(1-x));b.y+=gap*dy*(1-x)
 const impulse=Math.min(0,(b.vx-a.vx)*dx+(b.vy-a.vy)*dy)*1.28
 a.vx+=impulse*dx*x;a.vy+=impulse*dy*x;b.vx-=impulse*dx*(1-x);b.vy-=impulse*dy*(1-x)
 }
 sag=sag.map((v,i)=>v+(Math.min(dips[i],radius*.34)-v)*Math.min(1,dt*18))
 if(motion<8&&fraction===goal)settled++;else settled=0
 }
 function loop(t){
 raf=0
 if(!visible||reduced||document.hidden||!w)return
 let dt=Math.min(.034,(t-lastTick)/1000);lastTick=t
 for(let i=0;i<3;i++)step(dt/3)
 draw()
 if((t-cached<6300&&settled<20)||drag)raf=requestAnimationFrame(loop)
 }
 function start(){settled=0;cached=performance.now();lastTick=cached;if(!raf&&visible&&!reduced)raf=requestAnimationFrame(loop)}
 function insert(i,init=false,fromX=0){

 let n=collection[i%collection.length],el=document.createElement('button')
 el.type='button';el.className='drop '+n;el.dataset.kind=n;el.dataset.order=String(lastSpawn++);el.setAttribute('aria-label',label(n));el.title=label(n);el.innerHTML='<img draggable="false" alt="" src="'+icons[n]+'">'
 let t={x:clampX(init?w*[.12,.66,.31,.86,.19,.79][i]:fromX),y:-radius*1.6,vx:(i%2?1:-1)*(70+i%4*17),vy:0,delay:init?i*.085:0,spin:i%2?66:-72,angle:(i%3-1)*17,tx:0,ty:0,el}
 el.addEventListener('pointerdown',e=>{
 if(reduced||drag)return;skip=false
 e.preventDefault();el.setPointerCapture(e.pointerId);t.delay=0;drag={t,id:e.pointerId,x:e.clientX,y:e.clientY,ms:performance.now(),moved:false};arranged=false;el.classList.add('grab');start()
 })
 el.addEventListener('pointermove',e=>{
 if(drag?.t!==t||drag.id!==e.pointerId)return
 let l=field.getBoundingClientRect(),x=clampX(e.clientX-l.left),y=clamp(e.clientY-l.top,radius,floor(x)-radius),ms=performance.now(),dt=Math.max(14,ms-drag.ms)
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>4)drag.moved=true
 t.vx=clamp((x-t.x)/dt*1000,-880,880);t.vy=clamp((y-t.y)/dt*1000,-880,720);t.x=x;t.y=y;drag.ms=ms
 })
 const drop=e=>{if(drag?.t!==t||e.pointerId!==drag.id)return;skip=drag.moved;t.spin=t.vx*.34;el.classList.remove('grab');drag=null;start()}
 el.onpointerup=drop;el.onpointercancel=drop;el.onlostpointercapture=drop
 el.onclick=e=>{if(skip&&e.detail){skip=false;return}
 spawn(t.x);if(reduced||!el.isConnected)return
 arranged=false;t.delay=0;t.vy=-Math.sqrt(2*Math.max(970,h*3.2)*h*.58);t.vx=t.x>w/2?-232:232;t.spin=t.vx*.59;start()}
 field.append(el);group.push(t)
 }
 function seed(){nextIcon=0;resetKnot(true);drag=null;group.forEach(t=>t.el.remove());group=[];arranged=false;for(let i=0;i<6;i++)insert(i,true);if(reduced)order();else start()}
 const toggleKnot=()=>{if(goal===1){resetKnot(true);arranged=false;for(const t of group){t.vy=-190;t.vx=(t.x-w/2)*.32}start();return}resetKnot(false);arranged=true;order();start()}
 knotLine.addEventListener('click',toggleKnot)
 knotLine.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();toggleKnot()}})
  new ResizeObserver(()=>{size();if(arranged)order()}).observe(field)
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){size();if(!seen){seen=true;seed()}else start()}},{threshold:.08}).observe(field)
 document.addEventListener('visibilitychange',()=>{if(visible&&!document.hidden)start()})
 function localLabels(){field.setAttribute('aria-label',L('앱 아이콘 놀이','App icon playground'));word.setAttribute('aria-label',L('Stillflow 로고에서 앱 아이콘 떨어뜨리기','Drop an app icon from the Stillflow logo'));resetKnot(!goal)}
 localLabels();window.addEventListener('stillflow-language',localLabels)
})()


;(()=>{
 const host=$('#flow'),pin=$('.pin'),surface=$('#silk'),g=surface.getContext('2d'),tiles=$$('.flyer'),message=$('.intro'),join=$('.join'),board=$('.stage'),cue=$('.scrollmark')
 let w=0,h=0,progress=0,raf=0,previous=-1000,awake=true
 const clamp=n=>Math.min(1,Math.max(0,n)),mix=(a,b,p)=>a+(b-a)*p
 const ease=(p,l,r)=>{const x=clamp((p-l)/(r-l));return x*x*(3-2*x)}
 const measure=()=>{
  w=surface.clientWidth;h=surface.clientHeight
  if(!w||!h)return
  const dpr=Math.min(2,devicePixelRatio||1)
  const ww=Math.round(dpr*w),hh=Math.round(dpr*h)
  if(surface.width===ww && surface.height===hh){update();return}
  surface.width=ww;surface.height=hh
  g.setTransform(dpr,0,0,dpr,0,0)
  update()
  if(raf){cancelAnimationFrame(raf);raf=0}
  previous=-1000;render(performance.now())
 }
 function update(){
  if(opened)return
  progress=reduced?0:clamp((pin.getBoundingClientRect().top-host.getBoundingClientRect().top)/Math.max(1,host.offsetHeight-pin.offsetHeight))
  schedule()
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(render)}
 const baseX=[.125,.325,.475,.61,.865],slots=[0,2,1,0,2],tilts=[-12,10,-8,9,12]
 function render(time){
  raf=0
  if(!w||!h||opened)return
  if(!reduced&&progress===0&&time-previous<30){schedule();return}
  const t=reduced?0:time*.001,p=progress,phone=w<680
  const collect=ease(p,.02,.39),spot=ease(p,.26,.47),finish=ease(p,.45,.76),entrance=ease(p,.48,.93),title=ease(p,.035,.244)
  const scale=reduced?.50:phone?.665:.658
  message.style.opacity=1-title
  message.style.transform='translateY('+(-title*105)+'px) scale('+(1-.12*title)+')'
  cue.style.opacity=1-ease(p,.01,.15);cue.style.pointerEvents=p>.12?'none':'auto';cue.tabIndex=p>.12?-1:0
  join.style.opacity=ease(p,.247,.328)*(1-ease(p,.54,.70))
  join.style.transform='translateY('+((1-ease(p,.16,.4))*43-finish*97)+'px)'
  board.style.opacity=reduced?1:ease(p,.49,.705)
  board.style.transform=reduced?'none':'translate3d(0,'+((1-entrance)*h*.48)+'px,0) scale('+(0.73+entrance*.27)+')'
  board.style.pointerEvents=p>.79||reduced?'auto':'none';board.inert=!(p>.79||reduced)
  if(p>=.92&&!reduced){$('#signal').style.opacity='0';g.clearRect(0,0,w,h);tiles.forEach(el=>el.style.opacity=0);return}
  const yc=h*(reduced?.5:mix(scale,.57,collect)),A=(reduced?h*.275:Math.min(h*(phone?.11:.131),w*.186))*(1-.91*collect)
  const colors=night?['#9BD3AE','#509675','#74B9BF']:['#166041','#5BA27A','#267376']
  const pose=(x,i)=>{
   const u=x/w
   const amp=Math.cos(u*5.85+i*1.13+.56*Math.sin(t*.71+i))*.84+Math.sin(u*10.3-.35*t+i*.48)*.36
   const drift=yc+A*(amp+(i-1)*.22)
   const meet=ease(u,phone?.52:.54,.677)*(1-ease(u,.81,.97))
   return mix(drift,yc+A*.28,meet*.99)
  }
  const center=mix(w*(phone?.73:.745),w*.5,collect), knotY=mix(pose(center,1),yc,collect)
  const breadth=mix(Math.min(w*(phone?.30:.18),293),Math.min(w*.63,h*.94),spot)
  g.clearRect(0,0,w,h)
  g.lineCap='round';g.lineJoin='round'
  for(let i=0;i<3;i++){
   g.globalAlpha=(1-ease(p,.30,.465))*(i===1?.88:1)
   g.strokeStyle=colors[i];g.lineWidth=phone?3.5:Math.max(5,w/238)
   const knotWidth=breadth
   const cut=center-.246*knotWidth
   g.beginPath()
   let gap=false
   for(let x=-5;x<w+6;x+=3){
     const y=mix(pose(x,i),knotY,1-ease(Math.abs(x-center)/knotWidth,.247,.62))
     if(x>cut&&x<cut+knotWidth*.49){gap=true;continue}
     if(x===-5||gap){g.moveTo(x,y);gap=false}else g.lineTo(x,y)
   }
   g.stroke()
   const x=w*((t*.076+i*.29+.081)%1)
   g.fillStyle=night?'#111b17':'#fcfdf9';g.beginPath();g.arc(x,pose(x,i),g.lineWidth*.71,0,Math.PI*2);g.fill()
  }
  function knot(x,y,width,held,alpha){
   if(alpha<.001)return
   const s=night?inks.dark:inks.light
   g.save()
   g.globalAlpha=alpha
   g.translate(x-width*.62,y);g.scale(width/235,width/235)
   Motion.trace(g,{s,w:235,h:105,kind:0,held,time:2.18,slot:0,knot:9,phase:5,origin:false})
   g.restore()
  }
  const k=1-ease(p,.46,.655)
  if(!reduced&&p<.92){
   $('#signal').style.opacity=String(1-ease(p,.52,.628))
  }
  knot(center,knotY,breadth,k,1-finish)
  tiles.forEach((el,i)=>{
    const move=ease(p,.04+i*.016,.32+i*.008)
    const x0=w*(phone?[.11,.265,.41,.57,.905][i]:baseX[i])+Math.sin(t*.52+i)*w*.011
    const x=mix(x0,w*.5,move),y=mix(pose(x0,slots[i]),yc,move)
    const sz=el.offsetWidth,ratio=1-.76*move
    el.style.translate=(x-sz*.5)+'px '+(y-sz*.5)+'px'
    el.style.rotate=(tilts[i]*(1-move)+Math.sin(t*.7+i)*3)+'deg'
    el.style.transformOrigin='50% 50%'
    el.style.scale=(ratio*(i===1||i===3?.83:1)).toString()
    el.style.opacity=String(1-ease(move,.56,1))
  })
  if(!reduced&&awake&&!document.hidden&&p<.92){previous=time;schedule()}
 }
 new ResizeObserver(measure).observe(pin)
 addEventListener('scroll',update,{passive:true})
 addEventListener('resize',measure)
 new IntersectionObserver(([x])=>{awake=x.isIntersecting;update()}).observe(host)
 document.addEventListener('visibilitychange',update)
 $('#theme').addEventListener('click',schedule)
 new MutationObserver(()=>{if(!opened)requestAnimationFrame(measure)}).observe(document.body,{attributes:true,attributeFilter:['class']})
 const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.removeAttribute('data-before');observer.unobserve(e.target)}},{threshold:.08})
 if(!reduced)for(let section of $$('.chapter,.ways')){section.setAttribute('data-before','');observer.observe(section)}
 measure()
})()



if(new URL(location).searchParams.get('watch')==='1'){play()}
