// ShiftSprites · Game Studio. Each drawing, target and path uses the room's native coordinates.
;(()=>{
'use strict'
const W=1921,H=819,ink='#26182a',cream='#fff0c9',gold='#eca532'
// Name, specialty, feet, activity, headgear, three ink tones, facing direction, scale.
const cast=[
 ['Skiff','Level designer',347,700,'level','hood','efaa17 ab5516 ffe760',1,1.31],
 ['Mizzle','Gameplay programmer',136,700,'code','wool','6859bd 3f3278 b6aafa',1,1.32],
 ['Glimmer','Sprite artist',781,700,'art','band','52c8a1 216d57 c9ffe6',1,1.32],
 ['Cinder','Character animator',1045,708,'flipbook','wool','c74742 773024 ff9660',-1,1.46],
 ['Taffy','Playtester',1382,680,'play','stripe','ee781d 933113 ffc356',1,1.31],
 ['Spritz','Game producer',1808,709,'plan','band','45bfa8 215961 a1f5cc',-1,1.47],
 ['Cobalt','Sound designer',577,711,'sound','visor','367fb8 223f63 85c6ff',-1,1.48],
 ['Tango','Controls designer',1574,681,'play','cap','e4698b 833751 ffafcc',-1,1.34]
]
const roster=Object.freeze(cast.map(([nick,role,,,,,palette])=>Object.freeze({
 nick,role,color:'#'+palette.split(' ')[2]
})))
const {sin,cos,PI,abs,min,max}=Math
const clamp=t=>max(0,min(1,t)),mix=(a,b,k)=>a+(b-a)*k
const source=new URL('room.webp',document.currentScript.src).href
function create({canvas,onSelect=()=>{},onError=()=>{}}){
 const g=canvas.getContext('2d',{alpha:false}),room=new Image()
 let visible=false,paused=false,reduced=false,dead=false,loaded=false,frame=0,last=0,time=0
 let pinned=null,point=null,current=null,pressed=null
 const crew=cast.map(([nick,,x,y,job,gear,tones,face,size],i)=>({
  i,nick,home:{x,y,job},x,y,job,gear,tones:tones.split(' ').map(c=>'#'+c),
  face,size,left:face<0,moving:false,pace:0,active:false,goal:null
 }))
 // Take a sketch, snack or coffee to a colleague. Reserve the shared aisle through return.
 const visits=[[5,1177,'snack'],[3,1678,'coffee'],[6,928,'notes'],[0,1177,'notes'],
  [7,648,'snack'],[2,1678,'coffee'],[4,920,'snack'],[1,648,'notes']]
 let visitor=null,turn=0,nextVisit=1.65
 function settle(p,target){
  p.x=target.x;p.y=target.y;p.job=target.job;p.goal=null;p.moving=false
  p.left=target===p.home?p.face<0:target.x!==648
  if(target===p.home){visitor=null;nextVisit=time+4}
  else p.until=time+4.5
 }
 function route(p,target){
  p.goal=target;p.job='walk';p.moving=true
  const distance=abs(p.x-target.x)
  p.travel={x:p.x,y:p.y,duration:max(.3,distance/(p.active?249:185)),age:0}
  if(distance<1)settle(p,target)
 }
 function snap(){
  if(visitor)settle(visitor,visitor.home)
 }
 function advance(dt){
  time+=dt
  if(!visitor&&time>=nextVisit){
   nextVisit=time+2
   for(let j=0;j<visits.length;j++){
    const [i,x,job]=visits[turn++%visits.length]
    if(crew[i].active)continue
    visitor=crew[i];visitor.prop=job
    route(visitor,{x,y:751,job})
    break
   }
  }
  const p=visitor
  if(!p)return
  if(!p.goal&&time>=p.until)route(p,p.home)
  if(!p.goal)return
  const a=p.travel
  a.age+=dt
  const u=clamp(a.age/a.duration),v=u*u*(3-2*u)
  const x=mix(a.x,p.goal.x,v)
  p.left=x<p.x;p.pace+=Math.abs(x-p.x)/19
  p.x=x;p.y=mix(a.y,p.goal.y,v)+sin(PI*u)*(773-(a.y+p.goal.y)/2)
  if(u===1)settle(p,p.goal)
 }
 const foot=p=>p.y
 const desk=p=>['level','code','art'].includes(p.job)
 const hip=p=>desk(p)?-81:p.job==='play'?-73:-42

 const shapes=new Map()
 function paint(fill,edge,w,shape){
  if(fill){g.fillStyle=fill;shape?g.fill(shape):g.fill()}
  if(edge&&w){g.lineWidth=w;g.strokeStyle=edge;shape?g.stroke(shape):g.stroke()}
 }
 function path(d,f,e=ink,w=2.2){
  let shape=shapes.get(d)
  if(!shape){shape=new Path2D(d);shapes.set(d,shape)}
  paint(f,e,w,shape)
 }
 function box(x,y,w,h,r,f,e=ink,z=2.1){
  g.beginPath();g.roundRect(x,y,w,h,r);paint(f,e,z)
 }
 function oval(x,y,a,b,f,e=ink,w=2.1){
  g.beginPath();g.ellipse(x,y,a,b,0,0,PI*2);paint(f,e,w)
 }
 function line(x,y,X,Y,w,c=ink){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);paint(null,c,w)
 }
 function grad(x,y,X,Y,...colors){
  const a=g.createLinearGradient(x,y,X,Y)
  colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a
 }
 function halo(x,y,r,c){
  const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00')
  g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function link(x,y,X,Y,width,dark,base,shine){
  line(x,y,X,Y,width+4,ink);line(x,y,X,Y,width,dark)
  line(x+1,y-2,X+1,Y-2,width*.72,base)
  if(shine)line(x+2,y-width*.28,X+2,Y-width*.28,1.7,shine)
 }
 function helmet(p,t,tilt){
  const [base,dark,shine]=p.tones
  g.save();g.rotate(tilt)
  const hood=p.gear==='hood',cap=p.gear==='cap',wool=p.gear==='wool'
  if(hood){
   path('M-39 29Q-55 23 -45 9Q-60 -5 -44 -15Q-31 -46 -5 -38Q25 -39 30 -18L22 25Z',grad(0,-40,-28,18,shine,base,dark),ink,3)
   path('M-45 -14Q-43 3 -30 5M-30 -25Q-16 -35 1 -30',null,shine,3)
  }
  const shell=grad(3,-29,0,34,'#ffffdf','#fff4cf','#e2c696','#816349')
  path('M-32 10Q-41 -21 -18 -29Q10 -40 30 -19Q43 -1 33 16Q25 32 -1 29Q-27 30 -32 10Z',shell,ink,3.3)
  path('M-22 17Q-8 32 22 19L15 26Q-16 33 -22 17Z','#75503c76',null)
  if(p.gear==='band'||p.gear==='stripe'){
   path('M-33 3Q-31 -35 5 -32L20 -28Q-11 -34 -18 5Z',base,ink,2.6)
   path('M-29 -4Q-24 -26 -3 -30',null,shine,2.9)
  }
  if(wool||cap){
   if(wool)oval(-31,-32,13,13,grad(-33,-43,-32,-21,shine,base,dark))
   path('M-38 3Q-49 -20 -31 -31Q-8 -48 21 -30L30 -15Z',grad(0,-39,-5,-4,shine,base,dark),ink,3)
   for(let i=-28;i<=15;i+=9){
    line(i-7,-24-6*cos(i*.082),i,-10-4*cos(i*.08),1.8,dark)
   }
   path('M-39 9Q-50 6 -40 -5Q-18 -30 23 -28Q33 -27 32 -16Q-10 -14 -30 8Z',grad(-34,0,18,-25,dark,base,shine),ink,2.8)
   path('M-37 -2Q-20 -23 24 -25',null,'#fff6d666',2)
   if(cap)path('M-9 -11Q14 -21 38 -20Q53 -17 38 -13L0 -9Z',base)
  }
  if(hood||p.gear==='visor'){
   path('M-36 14 Q-46 -24 -16 -33 Q15 -47 34 -19L38 -10Q21 -16 -5 -13Q-20 -4 -21 16Z',grad(0,-35,0,15,shine,base,dark),ink,2.5)
   path('M-20 -11Q-11 -24 34 -21L41 -15 Q-5 -19 -20 -7Z',shine)
  }
  oval(-25,8,13.5,14,dark)
  oval(-25,7,11,11,base,ink,1.6)
  oval(-25,7,7.6,7.6,shine,ink,1.4)
  oval(-25,8,5,5,base,null)
  line(-31,1,-28,-1,2,cream)
  path('M-7 0Q-5 -13 13 -13Q35 -16 36 2Q38 24 16 22Q-11 24 -7 0Z',grad(0,-13,0,16,'#15292a','#100f11','#201a18'),ink,2.3)
  path('M-3 -3Q4 -14 27 -10',null,'#61706b',1.9)
  let blink=(time+p.i*.57)%4.19<.115
  for(const x of [9,25]){
   const dx=sin(t*.69)*1.5
   halo(x+dx,5,9,'#ffdf3355')
   oval(x+dx,5,2.7,blink?1:5.9,'#ffeb4c',null)
   if(!blink)oval(x+dx,2,1.7,2.3,'#fffcb5',null)
  }
  if(p.gear==='band'){
   path('M-22 17Q-21 30 3 26',null,ink,3)
   box(0,23,9,5,2,dark,ink,1.3)
  }
  if(p.active){
   halo(-25,7,24,'#baff4885')
   oval(-25,7,7,7,'#caff59',ink,1.7);oval(-27,5,2,2,'#fffdd8',null)
   const top=(cap||hood||wool||p.gear==='visor')?-40:-35
   box(-12,top,20,6,3,'#53623c',ink,1.8)
   box(-9,top-2,14,5,2,'#ceff63',ink,1.4)
   halo(-2,top,18,'#caff5b63')
  }
  g.restore()
 }

 function leg(p,side,h,step,seated){
  const [base,dark,shine]=p.tones,back=side<0
  const stride=max(0,step*side)*11
  const knee=seated?[27+side*8,h+21]:[side*(10+step*13)+2,h*.55-stride*.75]
  const boot=seated?[34+side*11,-9+sin(time*4+p.i+side)*2]:[side*(11+step*16),-7-stride]
  const pants='#504b41'
  link(side*8,h,...knee,14,back?'#342c26':'#39362e',pants)
  link(...knee,...boot,12,'#352a25',pants,back?null:'#a69672')
  if(seated)link(boot[0]-1,boot[1]-14,boot[0],boot[1]-8,13,dark,base,shine)
  g.save();g.translate(...boot);g.rotate(-step*side*.18)
  box(-8,-9,17,12,3,dark)
  path('M-9 5V-3Q-8 -7 3 -6L12 -4Q16 -3 16 4Z',grad(0,-6,0,4,shine,base,dark))
  box(-9,3,26,4,1.7,'#362e29',ink,1.5)
  line(7,-3,11,-2,2,cream);g.restore()
 }
 function coat(p,h,apron){
  const [base,dark,shine]=p.tones,hip=p.gear==='hood'||apron?9:0
  g.save();g.translate(0,h+hip)
  g.scale(1,1+hip*.018)
  const light=['art','sound'].includes(p.home.job)
  path('M-21 -3L-20 -41Q-17 -52 -1 -50Q20 -51 21 -40L24 -3Q23 2 17 2H-17Z',light?grad(-22,0,20,0,base,cream,'#fff4cf'):grad(-20,0,21,0,dark,base,shine,base),ink,2.8)
  path('M-18 -44Q-12 -35 15 -39M10 -40V-1',null,ink,1.8)
  line(12,-39,12,-4,1.5,'#fff3ce99')
  if(apron){
   path('M-9 -35Q5 -31 18 -36L23 2H-17Z',grad(-11,0,24,0,'#b7986c',cream))
   box(-3,-17,15,11,2,'#eed3a1',ink,1.4)
  }else{
   box(-13,-19,15,12,2,light?base:dark,ink,1.6);line(-11,-16,-1,-16,2,shine)
   box(14,-28,6,5,1,shine,ink,1.2)
   if(['code','level','play'].includes(p.home.job)){
    for(let i=0;i<3;i++)oval(6,-8-i*9,1.6,1.6,ink,null)
   }else{
    box(-22,-15,46,6,1,'#584333',ink,1.6)
    box(3,-16,10,8,1,gold,ink,1.3)
    box(-30,-16,15,17,3,'#b37636');line(-27,-10,-18,-10,2,cream)
   }
  }
  if(p.gear==='hood')line(-18,-5,7,-5,3,cream)
  g.restore()
 }
 function steam(x,y,t){
  g.save();g.translate(x,y)
  for(let i=0;i<2;i++){
   g.beginPath();g.moveTo(i*6,0)
   const d=sin(t*3+i*2)*4
   g.bezierCurveTo(d-6,-9,9+d,-16,d+i*3,-26+3*cos(t*4))
   paint(null,'#fff5d9a9',2)
  }
  g.restore()
 }
 // Every display works on the same little platform game, Rooftop Radish.
 function screen(x,y,w,h,draw){
  g.save()
  g.translate(x,y);g.scale(w/240,h/138)
  g.beginPath();g.roundRect(0,0,240,138,3);g.clip()
  draw()
  const sheen=grad(0,0,240,138,'#fffaff21','#fffaff00','#ffc88c16')
  g.fillStyle=sheen;g.fillRect(0,0,240,138)
  g.restore()
 }
 function fill(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function hero(x,y,k,t,hop=0){
  g.save();g.translate(x,y)
  g.scale(k,k)
  const bob=sin(t*8)
  for(const s of [-1,1]){
   oval(s*6+2,11+s*bob*3,5,3,'#6c3046','#39263b',1.6)
  }
  g.save();g.rotate(-.21+.14*bob)
  path('M-1 -8Q-18 -10 -14 -21Q-4 -22 0 -12Q2 -28 12 -25Q16 -17 4 -10Z','#9feb58','#273439',1.8)
  line(-1,-11,7,-20,1.6,'#40a85a')
  g.restore()
  path('M-12 1Q-14 -11 1 -12Q15 -12 13 2Q12 10 2 13Q-9 11 -12 1Z','#ff526b','#411c39',1.9)
  path('M-9 5Q-2 8 11 4Q8 9 2 11Q-4 10 -9 5Z','#fff6da',null)
  oval(-5,-7,3,1.5,'#ffd2c0',null)
  for(const x of [-1,7])oval(x,-2,1.4,t%4<.12?.6:2.6,'#341e37',null)
  line(-9,0,-6,0,1.4,'#ffdbae')
  if(hop>.6)oval(4,2,1.5,1.3,ink,null)
  g.restore()
 }
 function gameplay(){
  fill(0,0,240,138,grad(0,0,0,119,'#66cdf0','#a8f5dd','#ffcb92'))
  oval(194,29,17,17,'#fff195',null)
  for(let i=0;i<5;i++){
   const x=268-(time*9+i*73)%306,y=20+i%3*12
   box(x-24,y,47,8,4,'#fffce6',null);oval(x,y-3,13,8,'#fffce6',null)
  }
  for(let i=0;i<10;i++){
   const h=23+(i*29)%51,x=i*32-(time*14)%32-16
   fill(x,138-h,28,h,'#5687ab')
   for(let j=0;j<4;j++)fill(x+5+j%2*11,144-h+Math.floor(j/2)*12,6,7,'#ffe2a2')
  }
  const u=(time*.76)%1,hop=max(0,sin(PI*(u-.16)/.72))
  for(let i=0;i<4;i++){
   const x=66+i*112-u*112
   box(x-48,105,87,56,3,'#ba5659','#44293d',3)
   box(x-51,100,93,10,3,'#ffb343','#44293d',2)
   fill(x-48,101,86,3,'#fff68d')
   for(let n=0;n<4;n++)box(x-39+n*21,118,13,16,1,'#57446e','#693044',2)
   if(i>1||i===1&&u<.6){
    const dx=x-46,dy=45+3*sin(time*5)
    oval(dx,dy,4+abs(cos(time*7))*3,8,'#ffe242','#ae571a',2)
    line(dx,dy-4,dx,dy+3,2,cream)
   }
  }
  if(u>.6&&u<.97){
   const r=(u-.6)*61
   for(let j=0;j<7;j++){
    const x=65+sin(j*.9)*r,y=43+cos(j*.9)*r
    line(x,y,x+sin(j*.9)*4,y+cos(j*.9)*4,2,'#fff996')
   }
  }
  hero(65,86-hop*45,.98,time,hop)
  for(let j=0;j<4;j++)oval(47-j*7,97-abs(sin(time*6+j*4))*7,3-j*.45,2.2,'#fff8da',null)
  for(let i=0;i<3;i++){
   g.save();g.translate(14+16*i,12)
   path('M0 6L-6 0Q-7 -9 0 -5Q7 -9 6 0Z','#fb4c60','#683653',1.3);g.restore()
  }
 }
 function spriteEditor(){
  fill(0,0,240,138,'#3c3156')
  fill(30,13,163,102,'#736982')
  for(let y=0;y<10;y++)for(let x=0;x<16;x++)if((x+y)%2)fill(32+x*10,14+y*10,10,10,'#8c839a')
  hero(112,78,2.44,time)
  for(let i=0;i<7;i++){
   const c=['#fd667c','#ffd8ad','#ffd955','#bdeb7b','#7ecde2','#7f68c9','#f0c8ec'][i]
   fill(204,14+i*15,24,11,c);box(7,14+i*15,13,10,2,i===3?'#fff5d2':'#ab9fc6',null)
  }
  for(let i=0;i<8;i++)fill(33+i*20,121,16,10,i===Math.floor(time*5)%8?'#ffd675':'#a18eaf')
  g.save();g.translate(137+sin(time*2)*27,62+cos(time*2.8)*16)
  path('M0 0L2 19L7 14L12 21L16 19L11 11L18 10Z',cream,ink,1.6);g.restore()
 }
 function coding(){
  fill(0,0,240,138,'#25283e')
  fill(0,0,240,15,'#3e4763')
  for(let i=0;i<3;i++)oval(10+10*i,7,2.7,2.7,['#ff727e','#f8c455','#80ed9d'][i],null)
  fill(0,15,17,123,'#191d33')
  for(let i=0;i<10;i++){
   const y=23+i*11,x=24+i%3*11
   fill(7,y,4,4,'#808bab')
   fill(x,y,18,5,i%3?'#fba9e3':'#98e2ff')
   fill(x+23,y,21+i*23%43,5,i%3?'#ffe4ab':'#8cebd7')
   const n=i===9?Math.floor(10*time)%10*5:20+i*3
   fill(x+49+i*23%43,y,n,5,'#9b91fc')
   if(i===9)fill(x+51+i*23%43+n,y-2,2,9,'#fbffb9')
  }
  g.save();g.translate(154,22);g.scale(.34,.43);g.beginPath();g.rect(0,0,240,138);g.clip()
  gameplay();g.restore()
  for(let i=0;i<10;i++){
   const h=6+abs(sin(time*3.8+i*.8))*23
   fill(158+i*7.6,125-h,5,h,'#66e2af')
  }
 }
 function levelEditor(){
  gameplay()
  for(let i=0;i<12;i++)line(i*20,0,i*20,138,.9,'#18274844')
  for(let i=0;i<7;i++)line(0,i*20,240,i*20,.9,'#18274844')
  const x=102+Math.floor(time*1.8)%4*20
  box(x,60,20,20,2,'#ffff9940','#fffdda',2.2)
  fill(207,0,33,138,'#25243d')
  for(let i=0;i<5;i++)box(213,i*25+7,21,20,2,['#ffba48','#feb787','#84df90','#84ceff','#d797fa'][i],null)
 }

 function chair(p){
  const {x,y}=p.home
  g.save();g.translate(x,y);g.scale(p.size,p.size)
  oval(0,0,45,4,'#5f301d63',null)
  line(0,-78,0,-12,11);line(0,-60,0,-12,6,'#93889c')
  for(const i of [-30,0,30]){
   line(0,-15,i,-8,7,ink);oval(i,-5,6,5,'#554557')
  }
  box(-30,-82,60,14,5,'#514553')
  box(-31,-118,13,41,5,'#473951')
  g.restore()
 }
 function sketch(job,t){
  g.save();g.rotate(.16+sin(t*2)*.04)
  if(job==='sound'){
   box(-17,-19,38,39,5,'#403044')
   for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    fill(i*6-12,j*7-11,4,5,['#89f6f7','#ee7594','#fdb76b','#ffed8c'][(i+j+Math.floor(t*3))%4])
   }
   line(-10,12,13,12,2,cream)
  }else{
   box(-17,-22,39,47,4,job==='plan'?'#975533':'#373050')
   box(-14,-18,33,39,1,job==='plan'?cream:'#c4f5e9',null)
   if(job==='plan'){
    box(-6,-25,17,7,2,gold)
    for(let j=0;j<4;j++){
     line(-3,j*8-10,14,j*8-10,1.3,'#825363')
     line(-10,j*8-10,-7,j*8-10,3,j%2?'#68a68b':'#c7776f')
    }
   }else hero(2,6,.91,t)
  }
  g.restore()
 }
 function props(p,t,job,k){
  if(job==='coffee'){
   oval(-8,1,9,7,'#af6346')
   box(-9,-10,26,22,6,'#ffcb65')
   oval(4,-9,12,3,'#723620',cream,2)
   steam(1,-10,t)
  }else if(job==='snack'){
   path('M-21 -7L-16 22L15 22L22 -7Z','#f86b54')
   for(const x of [-12,0,12])line(x*.78,19,x,-6,6,cream)
   for(let i=0;i<11;i++){
    oval(15*cos(i*3.8),-8-i%3*4,6,6,i%2?cream:'#ffd673','#783928',1.1)
   }
  }else if(job==='play'){
   g.rotate(sin(t*3)*.09)
   path('M-23 -6Q-21 -12 -10 -10H13Q24 -12 27 7Q27 16 19 13L12 6H-9L-17 12Q-30 15 -23 -6Z','#413653')
   line(-16,-1,-7,-1,3,cream);line(-11,-6,-11,4,3,cream)
   oval(13,-3,3,3,'#f4736f',null)
   oval(18,2,3,3,k>.6?'#f8ff97':'#78d7cc',null)
  }else sketch(job,t)
 }
 function bot(p){
  const [base,dark,shine]=p.tones,t=time+p.i*2.93,seat=desk(p)||p.job==='play'
  const step=p.moving?sin(p.pace):0
  const task=p.job==='walk'?p.prop:p.job
  const n=sin(t*(p.active?13:8)),k=clamp(sin(t*1.68))**4
  const cheer=task==='play'&&p.i===4?clamp(sin(time*.76*PI*2-1))**3:0
  const h=hip(p)-abs(step)*4+sin(t*3)*1.35-cheer*6
  const tilt=sin(t*(p.active?3:1.5))*.067+(task==='art'?.15:task==='play'?-.2-cheer*.16:p.moving?-.03:.08)
  g.save();g.translate(p.x,p.y);g.scale((p.left?-1:1)*p.size,p.size)
  if(current===p){
   halo(0,h-41,112,'#fff77594')
   oval(0,-2,49,7,'#ffb13142','#ffe889',3)
   const a=h-137+sin(time*4)*3
   g.save();g.translate(0,a);path('M-10 -8H10L0 3Z','#fff182');g.restore()
  }
  oval(1,0,38+abs(step)*4,4,'#5e281866',null)
  let a=[-21-step*18,h-2],b=[26,h-13],prop=null
  if(desk(p)){
   if(task==='art'){
    const x=67+sin(t*4)*12,y=h-69+4*cos(t*6)
    a=[36,h-45];b=[x,y]
    line(x+6,y+18,x-6,y-19,5,ink);line(x+6,y+15,x-5,y-16,2.5,'#fff0ad')
    halo(x+6,y+18,8,'#88ffffa9')
   }else{
    a=[43,h-49+4*n];b=[65,h-51+4*cos(t*12)]
    if(p.i===0)b=[74,h-49+2*sin(t*3)]
   }
  }else{
   prop=task
   if(task==='coffee')b=[40-6*k,h-27-22*k]
   else if(task==='play'){
    b=[37,h-28+2*n-14*cheer];a=[21,b[1]+2]
   }else{
    b=[40,h-25+sin(t*3)*3];a=[24,b[1]+6+n*3]
   }
  }
  function arm(near){
   const [x,y]=near?a:b,sx=near?-15:14,sy=h-33
   const ex=(x+sx)*.5+(near?-5:4),ey=(y+sy)*.5+(near?13:10)
   link(sx,sy,ex,ey,14,dark,base,shine)
   link(ex,ey,x,y,12,dark,base,shine)
   oval(x,y,8,7,cream);oval(x-4,y+3,4,3,cream,ink,1.1)
  }
  arm(false)
  leg(p,1,h,step,seat);leg(p,-1,h,step,seat)
  coat(p,h,task==='art')
  g.save();g.translate(desk(p)?5:0,h-72);helmet(p,t,tilt);g.restore()
  if(prop){
   g.save();g.translate(...b);props(p,t,prop,k)
   if(prop==='play'){oval(20,5,6,6,cream);oval(16,2,4,3,cream,ink,1.1)}
   g.restore()
  }
  arm(true)
  if(desk(p)){
   box(-36,h-40,22,45,7,'#514263')
   box(-33,h-38,16,39,5,'#916a73',null)
   line(-26,h-29,-26,h-17,2,'#ffd396')
   box(-30,h+1,40,8,4,'#42374c')
  }
  g.restore()
 }
 function office(){
  screen(151,383,186,107,coding)
  screen(355,383,178,107,levelEditor)
  screen(806,378,192,112,spriteEditor)
  screen(1316,256,317,177,gameplay)
  for(const [x,y] of [[386,114],[924,114],[1493,115],[198,354]]){
   halo(x,y,94+sin(time*1.2+x)*4,'#ffe89b69')
  }
  for(let i=0;i<33;i++){
   const x=285+(i*73)%998+19*sin(time*.7+i),y=142+(i*53+time*13)%203
   oval(x,y,1.7,1.7,'#fff6aeaa',null)
  }
  // A folded-paper glider drifts between the pendant lights.
  const u=((time+1)%19)/7
  if(u<1){
   g.save();g.translate(216+u*1410,253-97*sin(PI*u)+16*sin(u*17))
   g.rotate(-.1-.2*cos(PI*u))
   path('M-32 -14L38 -2L-24 17L-18 1Z','#fff6d8','#7c513c',2)
   path('M-19 1L38 -2L-14 7L-24 17Z','#ffc675','#926247',1.6)
   g.restore()
  }
  steam(1744,420,time)
  for(const p of crew)if(['code','art','level'].includes(p.home.job))chair(p)
 }

 // Hit testing uses current rig centres in scene units, including the front aisle.
 function hit({x,y,touch}){
  const r=canvas.getBoundingClientRect()
  if(!r.width||x<r.left||x>r.right||y<r.top||y>r.bottom)return null
  x=(x-r.left)*W/r.width;y=(y-r.top)*H/r.height
  const reach=touch?min(100,max(54,22*W/r.width)):54
  let nearest=null,best=Infinity
  for(const p of crew){
   const dx=x-p.x,dy=foot(p)-y,h=(116-hip(p))*p.size
   if(abs(dx)>reach*p.size||dy< -9||dy>h+8)continue
   const dist=dx*dx+(dy-h*.66)**2*.55
   if(dist<best){best=dist;nearest=p}
  }
  return nearest
 }
 function notify(p){
  if(current===p)return
  current=p;onSelect(p?.nick??null)
 }
 function draw(){
  if(dead||!visible||!loaded||document.hidden)return
  if(point&&!pinned)notify(hit(point))
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  g.lineCap=g.lineJoin='round'
  g.drawImage(room,0,0,W,H)
  office()
  for(const p of crew)if(!p.goal)bot(p)
  for(const p of crew)if(p.goal)bot(p)
 }
 function select(nick){
  if(dead)return
  point=null
  pinned=crew.find(p=>p.nick===nick)||null
  notify(pinned);draw()
 }
 const where=e=>({x:e.clientX,y:e.clientY,touch:e.pointerType==='touch'})
 function hover(e){
  if(!pinned&&e.pointerType!=='touch'&&!pressed){point=where(e);const p=hit(point);if(p!==current){notify(p);draw()}}
 }
 function leave(){
  pressed=null;point=null
  if(!pinned&&current){notify(null);draw()}
 }
 function down(e){if(e.isPrimary&&e.button===0)pressed=where(e)}
 function up(e){
  if(!pressed)return
  const start=pressed;pressed=null
  if(Math.hypot(start.x-e.clientX,start.y-e.clientY)>10)return
  const p=hit(where(e))
  select(p===pinned?null:p?.nick)
 }
 function escape(e){if(e.key==='Escape'&&current)select(null)}
 const handlers={pointermove:hover,pointerdown:down,pointerup:up,pointerleave:leave,pointercancel:leave,keydown:escape}
 for(const [event,fn] of Object.entries(handlers))canvas.addEventListener(event,fn)
 // The adapter validates complete snapshots before passing a frozen display state.
 function update(state){
  if(dead)return
  const running=new Set(state?.running||[])
  for(const p of crew){
   const was=p.active
   p.active=running.has(p.nick)
   if(!was&&p.active&&(p.goal||p.job!==p.home.job))route(p,p.home)
  }
  if(reduced||(!visible||paused)&&crew.some(p=>p.active&&p.goal))snap()
  draw()
 }
 function loop(now){
  frame=0
  if(dead||!visible||document.hidden||paused||reduced||!loaded)return
  if(now-last>=40){
   advance(last?min(.09,(now-last)/1000):0)
   last=now;draw()
  }
  frame=requestAnimationFrame(loop)
 }
 function schedule(){
  if(frame)cancelAnimationFrame(frame)
  frame=last=0
  if(dead||!visible||document.hidden)return
  draw()
  if(!paused&&!reduced&&loaded)frame=requestAnimationFrame(loop)
 }
 function resize(){
  if(dead)return
  const width=canvas.clientWidth
  const w=width?min(W,max(640,Math.round(width*(devicePixelRatio||1)))):W
  if(w!==canvas.width){canvas.width=w;canvas.height=Math.round(w*H/W)}
  draw()
 }
 function setOptions(options={}){
  if(dead)return
  const v=options.visible??visible,p=options.paused??paused,r=options.reduced??reduced
  if(v===visible&&p===paused&&r===reduced)return
  visible=v;paused=p;reduced=r
  if(reduced)snap()
  if(!visible)leave()
  if(visible)resize()
  schedule()
 }
 function destroy(){
  if(dead)return
  dead=true
  if(frame)cancelAnimationFrame(frame)
  document.removeEventListener('visibilitychange',schedule)
  for(const [event,fn] of Object.entries(handlers))canvas.removeEventListener(event,fn)
  room.onload=room.onerror=null
  shapes.clear()
 }
 document.addEventListener('visibilitychange',schedule)
 canvas.width=W;canvas.height=H
 room.onload=()=>{loaded=true;schedule()}
 room.onerror=()=>{if(!dead)onError()}
 room.src=source
 return {update,setOptions,resize,select,destroy}
}
window.GameStudio=Object.freeze({roster,create})
})()
