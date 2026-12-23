// Procedural illustration, redrawn only when the display size changes.
export function paintCoast(canvas){
 const {width:w,height:h}=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);
 canvas.width=w*d;canvas.height=h*d;
 const c=canvas.getContext('2d');c.scale(d,d);
 let seed=94;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const H=h*.46;
 function band(y,z,colors){let g=c.createLinearGradient(0,y,0,z);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));c.fillStyle=g;c.fillRect(0,y,w,z-y);}
 function ellipse(x,y,a,b,fill){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill();}
 function path(pts,color,width){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke();}else{c.closePath();c.fillStyle=color;c.fill();}}
 band(0,H+1,['#97d7ff','#c6efff','#fff6df']);
 for(let i=0;i<16;i++){
  let x=w*rnd(),y=H*(.27+rnd()*.58),size=(.04+.12*rnd())*w;
  for(let k=0;k<7;k++)ellipse(x+size*(rnd()-.5),y+(rnd()-.5)*h*.02,size*(.12+rnd()*.4),(.004+rnd()*.025)*h,'#ffffff37')
 }
 for(let j=0;j<3;j++){
  let pts=[[0,H+1]];for(let x=0;x<w+4;x+=3){
   let f=x/w,edge=Math.pow(Math.abs(f-.5)*2,2),hill=1.25+Math.sin(19*f+j*4)*.44+Math.sin(53*f-j*4)*.23+Math.sin(98*f+j)*.14+rnd()*.05;
   pts.push([x,H-h*(.018+edge*.077)*hill*(1-j*.28)+j*4]);
  }path([...pts,[w,H+1]],['#a8cee0','#80b6ca','#5d9fb8'][j]);
 }
 for(const [f,scale] of [[.03,.92],[.086,.69],[.92,.68],[.965,1.1]]){
  const x=f*w,L=scale*h*.127,y=H-L-h*.022;path([[x-2,H],[x-.8,y],[x+1,y],[x+2,H]],'#f6ffff');
  for(let k=0;k<3;k++){let a=k*2.094+f*8;const p=(l,b)=>[x+L*l*Math.cos(a+b),y+L*l*Math.sin(a+b)];path([[x,y],p(.21,.12),p(.62,0),p(.12,-.1)],'#fff');}ellipse(x,y,2,2,'#dfedf1');
 }
 band(H,h,['#58bfd2','#31b6ce','#009ac0','#087fae']);
 for(let i=0;i<1800;i++){const x=w*rnd(),y=rnd()**1.8;c.fillStyle=rnd()>.25?'#d9ffff36':'#126c9936';c.fillRect(x,H+y*(h-H),(.1+rnd())*w*(.005+y*.032),.5+y*1.45);}
 for(let i=0;i<8;i++){const x=w*(.26+.42*rnd()),y=h*(.045+rnd()*.12),s=3+rnd()*6;path([[x-s,y],[x-s*.33,y+s*.12],[x,y+s*.45],[x+s*.33,y],[x+s,y-s*.25]],'#5187a4',1.2);}
}
