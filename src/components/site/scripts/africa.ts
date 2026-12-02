/* eslint-disable */
// @ts-nocheck -- ported from the design's own scripts ("Ascend Africa by Included VC.html"); see ../runtime.ts
import type { Env } from "../runtime";

/**
 * The Ascend Africa page (green). The design's scripts, run against the page wrapper.
 * Changes from the original: the door rotates through the headlines from the
 * admin, and the values, TLDR stars, ticket tracks and jigsaw message come
 * from the admin (escaped before they reach any markup). The "Your Tuesdays"
 * panel keeps its own component, so its script is not here.
 */
export function page(env: Env, data: any) {
  const { document, window, addEventListener, removeEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, setInterval, clearTimeout, clearInterval, IntersectionObserver, ResizeObserver, MutationObserver, esc } = env;
  var DOOR = (data && data.door) || { rotate: 60, pause: "Pause motion", play: "Play motion" };
  var VALUES = (data && data.values) || [];
  var TLDR = (data && data.tldr) || [];
  var TRACKS = ((data && data.tracks) || []).reduce(function (o, t, i) { o[i] = t; return o; }, {});
  var ROOM = (data && data.room) || { note: "", label: "", href: "#" };
/* ---- the door ---- */
(function(){
var CFG={my:.47,ms:.17},cv=document.getElementById('dhcv');if(!cv)return;
var ctx=cv.getContext('2d'),stage=document.getElementById('dhero'),pin=document.getElementById('dhpin'),beats=stage.querySelectorAll('.dh-beat');
var tA=0,paused=false,seen=true,beat=-1,NT=0,ROT=0,held=false;
var W=0,H=0,DPR=1,STILL=matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={x:-999,y:-999,on:false},now=0,prev=0;
var o=0,m=0,mT=0,pts=[],uni=[],N=0,dust=[];
function mob(){return W<760}
function focus(){return mob()?{x:W*.5,y:H*CFG.my,s:Math.min(W*.42,H*CFG.ms)}:{x:W*.67,y:H*.47,s:Math.min(W*.29,H*.4)}}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function mix(a,b,t){return a+(b-a)*t}
var S3=[[63,163,77],[158,210,58],[242,201,76]];
function rgb(t){t=clamp(t,0,1);var k=t<.52?0:1,u=t<.52?t/.52:(t-.52)/.48,a=S3[k],b=S3[k+1];return [Math.round(mix(a[0],b[0],u)),Math.round(mix(a[1],b[1],u)),Math.round(mix(a[2],b[2],u))]}
function hash(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function shape(){
  var c=document.createElement('canvas');c.width=400;c.height=440;var g=c.getContext('2d');
  g.lineCap='round';g.strokeStyle='#00f';g.lineWidth=17;
  [[168,132,96,150,52,214,34,292],[150,170,92,214,62,280,56,356],[128,236,90,290,84,350,92,420],[196,104,150,84,120,96,96,132]].forEach(function(q){g.beginPath();g.moveTo(q[0],q[1]);g.bezierCurveTo(q[2],q[3],q[4],q[5],q[6],q[7]);g.stroke()});
  g.fillStyle='#fff';g.beginPath();g.moveTo(70,440);g.bezierCurveTo(60,330,90,210,170,130);g.lineTo(184,66);g.lineTo(216,118);
  g.bezierCurveTo(252,122,282,152,300,192);g.bezierCurveTo(324,242,350,286,362,318);g.bezierCurveTo(372,346,350,372,322,366);
  g.bezierCurveTo(298,362,284,346,262,332);g.bezierCurveTo(238,318,224,302,216,290);g.bezierCurveTo(216,350,236,400,252,440);g.closePath();g.fill();
  g.fillStyle='#0f0';g.beginPath();g.moveTo(224,112);g.lineTo(326,6);g.lineTo(256,130);g.closePath();g.fill();
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(266,206,9,0,6.3);g.fill();g.beginPath();g.ellipse(346,338,5,3,.5,0,6.3);g.fill();
  var d=g.getImageData(0,0,400,440).data,out=[],st=5;
  for(var y=2;y<440;y+=st)for(var x=2;x<400;x+=st){var i=(y*400+x)*4;if(d[i+3]>120)out.push({x:(x+hash(i)*st-200)/220,y:(y+hash(i+7)*st-222)/220,k:d[i+1]>200&&d[i]<80?2:(d[i+2]>200&&d[i]<80?1:0)})}
  return out;
}
function init(){
  if(!uni.length)uni=shape();
  N=Math.min(uni.length,mob()?1200:3000);
  var u=uni.slice().sort(function(a,b){return hash(a.x*91+a.y*13)-hash(b.x*91+b.y*13)}).slice(0,N),f=focus();pts=[];
  for(var i=0;i<N;i++){var yy=1-2*(i+.5)/N,r=Math.sqrt(1-yy*yy),th=i*2.399963;
    pts.push({sx:Math.cos(th)*r,sy:yy,sz:Math.sin(th)*r,u:u[i],d:hash(i*3.1),x:f.x,y:f.y,vx:0,vy:0,fresh:true})}
  dust=[];for(var j=0;j<(mob()?60:130);j++)dust.push({a:hash(j)*2-1,d:hash(j+.3),s:.2+hash(j+.6)*.8,ph:hash(j+.9)*6.28});
}
function setBeat(nb){beat=nb;[].forEach.call(beats,function(b,k){b.classList.toggle('on',k===nb);if(k===nb)b.removeAttribute('aria-hidden');else b.setAttribute('aria-hidden','true')})}
function frame(ms){
  now=ms/1000;var dt=Math.min(.05,now-prev||.016);prev=now;if(!seen&&!STILL){requestAnimationFrame(frame);return}if(!paused)tA+=dt;var t=tA;
  var f=focus(),cx=f.x,dh=f.s*1.9,dw=f.s*.82,yb=f.y+dh*.5,ey=yb-dh*.52;
  /* the door loops at rest, then opens fully as you scroll */
  if(STILL){o=1;m=1;if(beat!==ROT%beats.length)setBeat(ROT%beats.length)}else{
    var pr=pin.getBoundingClientRect(),sp=clamp((NT-pr.top)/Math.max(1,pin.offsetHeight-H),0,1);
    if(sp<.04){/* at rest the door opens, pauses, closes and opens again */
      var lc=t%7.6,tg=lc<4.2?mix(.1,.5,ease(lc/4.2)):lc<5.9?.5:lc<7.2?mix(.5,.1,ease((lc-5.9)/1.3)):.1;o+=clamp(tg-o,-dt*1.1,dt*1.1)}
    else o=Math.max(o,.1+.9*clamp(sp/.48,0,1));mT=clamp((sp-.56)/.3,0,1);m+=clamp(mT-m,-dt/1.2,dt/1.2);
    var nb=ROT%beats.length;if(nb!==beat){setBeat(nb)}
    var cu=document.getElementById('dhcue');if(cu)cu.classList.toggle('off',sp>.04);
  }
  var eo=ease(o),far=Math.max(cx,W-cx)+40,hw=mix(dw*.05,far,Math.pow(o,2.2)),yt=mix(yb-dh,-30,ease((o-.3)/.7));
  if(o<.3)hw=mix(dw*.05,dw*.5,ease(o/.3)*.55);
  hw=Math.max(hw,mix(dw*.05,dw*.275,ease(o/.3)));
  ctx.clearRect(0,0,W,H);
  /* inside the door */
  ctx.save();ctx.beginPath();ctx.rect(cx-hw,yt,hw*2,yb-yt);ctx.clip();
  var bg=ctx.createRadialGradient(cx,ey,0,cx,ey,Math.max(W,H)*.8);bg.addColorStop(0,'#14261b');bg.addColorStop(.45,'#0f1d15');bg.addColorStop(1,'#0a140e');
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  var sc=mix(.62,1,eo),R=f.s*.9*sc,S=f.s*1.04*sc,rot=t*.28,cr=Math.cos(rot),sr=Math.sin(rot),em=ease(m);
  for(var k=1;k<=3;k++){var c0=rgb(k/3);ctx.strokeStyle='rgba('+c0+','+(.2*(1-em))+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,ey,R*(1.18+k*.16),R*(.34+k*.07),-.25,0,6.283);ctx.stroke()}
  for(var i=0;i<N;i++){var p=pts[i],mi=ease(clamp(m*1.5-p.d*.5,0,1));
    var x3=p.sx*cr-p.sz*sr,z3=p.sx*sr+p.sz*cr,ax=cx+x3*R,ay=ey+p.sy*R*.96,bx=cx+p.u.x*S,by=ey+p.u.y*S+S*.06,sw=Math.sin(mi*Math.PI)*(p.d-.5)*f.s*.9;
    var tx=mix(ax,bx,mi)+sw,ty=mix(ay,by,mi)-Math.abs(sw)*.4;
    if(STILL||p.fresh){p.x=tx;p.y=ty;p.vx=p.vy=0;p.fresh=false}else{
      p.vx=(p.vx+(tx-p.x)*.05)*.8;p.vy=(p.vy+(ty-p.y)*.05)*.8;
      if(P.on){var dx=p.x-P.x,dy=p.y-P.y,dd=dx*dx+dy*dy;if(dd<12000){var fo=(1-dd/12000)*2.6,d=Math.sqrt(dd)+.01;p.vx+=dx/d*fo;p.vy+=dy/d*fo}}
      p.x+=p.vx;p.y+=p.vy}
    var dep=(z3+1)/2,al=mix(.2+.75*dep,.92,mi),sz=mix(.7+dep*1.2,p.u.k===2?1.9:1.45,mi)*Math.max(.8,sc);
    var cs=rgb((1-p.sy)/2),cu2=p.u.k===2?[242,201,76]:p.u.k===1?rgb(.12+(p.u.y+1)*.22):[238,250,232];
    ctx.fillStyle='rgba('+Math.round(mix(cs[0],cu2[0],mi))+','+Math.round(mix(cs[1],cu2[1],mi))+','+Math.round(mix(cs[2],cu2[2],mi))+','+al.toFixed(2)+')';
    ctx.beginPath();ctx.arc(p.x,p.y,sz,0,6.283);ctx.fill()}
  if(m>.9){var hx=cx+(326-200)/220*S,hy=ey+(6-222)/220*S+S*.06,tw=.6+.4*Math.sin(t*5),hg=ctx.createRadialGradient(hx,hy,0,hx,hy,50);
    hg.addColorStop(0,'rgba(242,201,76,'+(.55*tw*(m-.9)*10).toFixed(2)+')');hg.addColorStop(1,'rgba(242,201,76,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(hx,hy,50,0,6.283);ctx.fill()}
  /* the blinding light fades as your eyes adjust */
  var veil=1-ease(o/.62);
  if(veil>.01){var dg=ctx.createLinearGradient(0,yt,0,yb);dg.addColorStop(0,'rgba(242,201,76,'+veil+')');dg.addColorStop(.48,'rgba(158,210,58,'+veil+')');dg.addColorStop(1,'rgba(76,168,71,'+veil+')');
    ctx.fillStyle=dg;ctx.fillRect(cx-hw,yt,hw*2,yb-yt);
    var core=ctx.createLinearGradient(cx-hw,0,cx+hw,0);core.addColorStop(0,'rgba(255,255,255,0)');core.addColorStop(.5,'rgba(255,255,255,'+(.8*veil)+')');core.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=core;ctx.fillRect(cx-hw,yt,hw*2,yb-yt)}
  ctx.restore();
  /* the wall, sliding away */
  ctx.fillStyle='#0a140e';ctx.fillRect(0,0,Math.max(0,cx-hw),yb);ctx.fillRect(cx+hw,0,Math.max(0,W-cx-hw),yb);if(yt>0)ctx.fillRect(cx-hw,0,hw*2,yt);
  var wl=1-ease((o-.5)/.5);
  if(wl>.01){var gl=ctx.createRadialGradient(cx,yb-dh*.5,hw*.6,cx,yb-dh*.5,hw+dh*1.1);gl.addColorStop(0,'rgba(158,210,58,'+(.22*wl)+')');gl.addColorStop(.5,'rgba(63,163,77,'+(.14*wl)+')');gl.addColorStop(1,'rgba(63,163,77,0)');
    ctx.save();ctx.beginPath();ctx.rect(0,0,W,yb);ctx.rect(cx-hw,yt,hw*2,yb-yt);ctx.clip('evenodd');ctx.fillStyle=gl;ctx.fillRect(0,0,W,yb);ctx.restore()}
  var eg=ctx.createLinearGradient(0,Math.max(0,yt),0,yb);eg.addColorStop(0,'#f2c94c');eg.addColorStop(.5,'#9ed23a');eg.addColorStop(1,'#4ca847');
  ctx.strokeStyle=eg;ctx.lineWidth=2;ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(cx-hw,yb);ctx.lineTo(cx-hw,yt);ctx.lineTo(cx+hw,yt);ctx.lineTo(cx+hw,yb);ctx.stroke();ctx.globalAlpha=1;
  /* floor: the light spills towards you */
  ctx.fillStyle='#08110c';ctx.fillRect(0,yb,W,H-yb);
  var spread=(H-yb)*1.5+hw*.5,fl=ctx.createLinearGradient(0,yb,0,H);fl.addColorStop(0,'rgba(200,235,140,'+mix(.6,.3,eo)+')');fl.addColorStop(.4,'rgba(158,210,58,'+mix(.24,.12,eo)+')');fl.addColorStop(1,'rgba(63,163,77,0)');
  ctx.fillStyle=fl;ctx.beginPath();ctx.moveTo(cx-hw,yb);ctx.lineTo(cx+hw,yb);ctx.lineTo(cx+hw+spread,H);ctx.lineTo(cx-hw-spread,H);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,yb);ctx.lineTo(W,yb);ctx.stroke();
  for(var j=0;j<dust.length;j++){var q=dust[j],dd2=(q.d+t*.02*q.s)%1,y=yb+(H-yb)*dd2*.9-(STILL?0:Math.sin(t*q.s+q.ph)*6),half=hw+spread*((y-yb)/(H-yb)),x=cx+q.a*Math.min(half,W)*.92;
    if(y<yb||x<0||x>W)continue;ctx.fillStyle='rgba(255,255,255,'+(.2+.4*Math.abs(Math.sin(t*1.3*q.s+q.ph))).toFixed(2)+')';ctx.beginPath();ctx.arc(x,y,.8+dd2*1.8,0,6.283);ctx.fill()}
  /* the person on the threshold */
  var ph=dh*.2,fx=cx-f.s*.02,shd=ctx.createLinearGradient(0,yb,0,yb+ph*2.4);shd.addColorStop(0,'rgba(4,8,6,.85)');shd.addColorStop(1,'rgba(4,8,6,0)');
  ctx.fillStyle=shd;ctx.beginPath();ctx.moveTo(fx-ph*.13,yb);ctx.lineTo(fx+ph*.13,yb);ctx.lineTo(fx+ph*.5,yb+ph*2.4);ctx.lineTo(fx-ph*.5,yb+ph*2.4);ctx.fill();
  ctx.fillStyle='#040806';ctx.beginPath();ctx.arc(fx,yb-ph*.88,ph*.11,0,6.283);ctx.fill();
  ctx.beginPath();ctx.moveTo(fx-ph*.16,yb-ph*.72);ctx.quadraticCurveTo(fx,yb-ph*.8,fx+ph*.16,yb-ph*.72);ctx.lineTo(fx+ph*.11,yb);ctx.lineTo(fx-ph*.11,yb);ctx.closePath();ctx.fill();
  /* keep the copy readable once the wall has gone */
  if(!mob()){var sh=ctx.createLinearGradient(0,0,W*.52,0);sh.addColorStop(0,'rgba(10,20,14,'+(.8*eo)+')');sh.addColorStop(1,'rgba(10,20,14,0)');ctx.fillStyle=sh;ctx.fillRect(0,0,W*.52,H)}
  else{var s1=ctx.createLinearGradient(0,0,0,H*.42);s1.addColorStop(0,'rgba(10,20,14,.92)');s1.addColorStop(.7,'rgba(10,20,14,'+(.7*eo)+')');s1.addColorStop(1,'rgba(10,20,14,0)');ctx.fillStyle=s1;ctx.fillRect(0,0,W,H*.42);
    var s2=ctx.createLinearGradient(0,H*.6,0,H);s2.addColorStop(0,'rgba(10,20,14,0)');s2.addColorStop(.45,'rgba(10,20,14,.78)');s2.addColorStop(1,'rgba(10,20,14,.94)');ctx.fillStyle=s2;ctx.fillRect(0,H*.6,W,H*.4)}
  if(!STILL)requestAnimationFrame(frame);
}
function size(){var r=stage.getBoundingClientRect();W=r.width;H=r.height;NT=parseFloat(getComputedStyle(stage).top)||0;DPR=Math.min(W<760?1.5:2,devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0)}
function pt(e){var r=cv.getBoundingClientRect();P.x=e.clientX-r.left;P.y=e.clientY-r.top;P.on=true}
stage.addEventListener('pointermove',pt);stage.addEventListener('pointerdown',pt);
stage.addEventListener('pointerleave',function(){P.on=false});
var pb=document.getElementById('dhpause');if(pb)pb.addEventListener('click',function(){paused=!paused;pb.setAttribute('aria-pressed',paused?'true':'false');pb.textContent=paused?DOOR.play:DOOR.pause});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(stage);
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();init();if(STILL)frame(performance.now())},120)});
if('ResizeObserver' in window){var lastH=0;new ResizeObserver(function(){var h=stage.getBoundingClientRect().height;if(Math.abs(h-lastH)<1)return;lastH=h;clearTimeout(rt);rt=setTimeout(function(){size();init();if(STILL)frame(performance.now())},120)}).observe(stage);}
var bw=document.getElementById('dhbeats');if(bw){bw.addEventListener('pointerenter',function(){held=true});bw.addEventListener('pointerleave',function(){held=false});bw.addEventListener('focusin',function(){held=true});bw.addEventListener('focusout',function(){held=false})}
if(beats.length>1&&!STILL)setInterval(function(){if(!paused&&!held&&!document.hidden){ROT++;}},Math.max(5,DOOR.rotate||60)*1000);
size();init();o=.1;now=prev=performance.now()/1000;requestAnimationFrame(frame);
})();

/* ---- shared ---- */
var LOW=innerWidth<900||(navigator.hardwareConcurrency||8)<=4,STILL=matchMedia('(prefers-reduced-motion: reduce)').matches;
function watch(el,cb){if(!el)return;if(!('IntersectionObserver' in window)){cb(true);return;}new IntersectionObserver(function(e){cb(e[0].isIntersecting)},{rootMargin:'150px'}).observe(el);}

/* ---- mission reveal ---- */
(function(){var m=document.getElementById('mission');if(!m)return;if(!('IntersectionObserver' in window)){m.classList.add('in');return}
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){m.classList.add('in');o.disconnect()}},{threshold:.3}).observe(m);})();

/* ---- logo orb ---- */
/* shared orb engine: one function, two sections */
function alt(t,a){var S=[[63,163,77],[158,210,58],[242,201,76]],k=t<.52?0:1,u=t<.52?t/.52:(t-.52)/.48,c0=S[k],c1=S[k+1];return 'rgba('+Math.round(c0[0]+(c1[0]-c0[0])*u)+','+Math.round(c0[1]+(c1[1]-c0[1])*u)+','+Math.round(c0[2]+(c1[2]-c0[2])*u)+','+a+')';}
function ascendOrb(opts){
 var pin=document.getElementById(opts.pin),cv=document.getElementById(opts.cv);if(!pin||!cv)return;
 var stage=pin.parentNode,vis=false,lastP=-1,ND=LOW?220:620;watch(stage,function(v){vis=v});var ctx=cv.getContext('2d'),chips=[].slice.call(pin.querySelectorAll('.chip')),lg=document.getElementById(opts.lg),la=document.getElementById(opts.la),W,H,DPR=Math.min(LOW?1:2,devicePixelRatio||1),rot=0,p=0;
 var D=chips.map(function(c){return {g:c.classList.contains('gl')?'global':'africa'}}),N=D.length,SMALL=!!opts.small;
 var pts=D.map(function(d,i){var y=1-2*(i+0.5)/N,r=Math.sqrt(1-y*y),th=i*2.399963;return {x:Math.cos(th)*r,y:y,z:Math.sin(th)*r};});
 function size(){var r=pin.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);}size();addEventListener('resize',size);if('ResizeObserver' in window)new ResizeObserver(function(){size();lastP=-1;}).observe(pin);
 function ease(t){return t<.5?2*t*t:-1+(4-2*t)*t;}
 function gridPos(k,total,cx,cols,top,gap,rg){var row=Math.floor(k/cols),col=k%cols,inRow=Math.min(cols,total-row*cols),x=cx+(col-(inRow-1)/2)*gap,y=top+row*(rg||gap*.62);return [x,y];}
 function frame(){if(!vis||(p>=1&&lastP===p)){requestAnimationFrame(frame);return}lastP=p;rot+=STILL?0:.0035*(1-p);ctx.clearRect(0,0,W,H);
  var cx=W/2,cy=H/2,mob=W<960,RY=H*.40*.72,RX=Math.max(RY,W*.42*.72*1.16);
  RY=Math.min(RY,mob?150:185);RX=Math.max(RY,Math.min(W*.46,760));cy=H*(mob?.44:.40);
  ctx.globalAlpha=1-p;ctx.lineWidth=1;for(var k=1;k<=3;k++){ctx.strokeStyle=alt(k/3,.28);ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(cx,cy,RX*(1+k*.12),RY*(1+k*.12),0,0,6.283);ctx.stroke();}
  if(p<.98)for(var i=0;i<ND;i++){var a=i*2.399963,yy=1-2*(i+.5)/ND,rr=Math.sqrt(1-yy*yy),x=Math.cos(a+rot)*rr,z=Math.sin(a+rot)*rr;if(z<0)continue;ctx.fillStyle=alt((1-yy)/2,((.1+.3*z)*(.6+.4*Math.sin(rot*40+i*1.7))).toFixed(3));ctx.beginPath();ctx.arc(cx+x*RX,cy+yy*RY,.7+z*.8,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;
  var gi=0,ai=0,gTotal=D.filter(function(d){return d.g==='global'}).length,aTotal=N-gTotal;
  var cols=SMALL?(mob?5:Math.max(8,Math.floor(W/150))):(mob?2:4),gap=(SMALL?(mob?Math.min(74,W*.19):Math.min(140,(W-80)/Math.max(8,Math.floor(W/150)))):(mob?Math.min(96,W*.25):Math.min(240,W*.14)))*1.06,leftX=mob?W*.26:W*.25,rightX=mob?W*.74:W*.75,topG=mob?cy-152:cy-130*.72,topA=topG,RG=gap*.62;
  var colsG=(SMALL||mob)?cols:2,colsA=(SMALL||mob)?cols:3;
  if(SMALL){var rows=Math.ceil(N/cols);RG=Math.min(gap*.62,(H-140)/Math.max(1,rows-1));topG=cy-((rows-1)*RG)/2;}
  else if(mob){var mr=Math.max(Math.ceil(gTotal/cols),Math.ceil(aTotal/cols));topG=topA=Math.max(118,cy-152);RG=Math.min(RG,(H-topG-26)/Math.max(1,mr-1));}
  else{var mr2=Math.max(Math.ceil(gTotal/colsG),Math.ceil(aTotal/colsA));RG=Math.min(gap*.78,(H-230)/Math.max(1,mr2-1));topG=topA=Math.max(118,(H-(mr2-1)*RG)/2);}
  var e=ease(p);
  chips.forEach(function(c,i){var d=D[i],q=pts[i];var ca=Math.cos(rot),sa=Math.sin(rot);var x=q.x*ca-q.z*sa,z=q.x*sa+q.z*ca;var ox=cx+x*RX*1.02,oy=cy+q.y*RY*1.08,os=.55+.45*(z+1)/2;var tx,ty;
   if(SMALL){var sp=gridPos(gi++,N,cx,cols,topG,gap,RG);tx=sp[0];ty=sp[1];}
   else if(d.g==='global'){var gp=gridPos(gi++,gTotal,leftX,colsG,topG,gap,RG);tx=gp[0];ty=gp[1];}
   else{var ap=gridPos(ai++,aTotal,rightX,colsA,topA,gap,RG);tx=ap[0];ty=ap[1];}
   var X=ox+(tx-ox)*e,Y=oy+(ty-oy)*e,S=os+(0.82-os)*e;
   c.style.transform='translate(-50%,-50%) translate('+X+'px,'+Y+'px) scale('+S+')';c.style.zIndex=Math.round(100+z*50*(1-p));c.style.opacity=(p<.5?(.35+.65*(z+1)/2):1);});
  if(lg&&la&&!SMALL){lg.style.transform='translate(-50%,-50%) translate('+leftX+'px,'+(topG-(mob?72:112*.72))+'px)';la.style.transform='translate(-50%,-50%) translate('+rightX+'px,'+(topA-(mob?72:135*.72))+'px)';lg.classList.toggle('on',p>.46);la.classList.toggle('on',p>.46);}
  requestAnimationFrame(frame);}
 function upd(){var r=stage.getBoundingClientRect();if(opts.pass){p=Math.min(1,Math.max(0,(innerHeight*0.55-r.top)/(innerHeight*0.5)));return}var h=Math.max(1,(stage.offsetHeight-pin.offsetHeight)*0.84);p=Math.min(1,Math.max(0,(-r.top)/h));}
 addEventListener('scroll',upd,{passive:true});upd();requestAnimationFrame(frame);}
ascendOrb({pin:'orbpin-p',cv:'orbcv-p',lg:'lblG-p',la:'lblA-p'});

/* ---- track drawings ---- */
(function(){
/* two dot drawings: a globe for Ascend Global, the continent for Ascend Africa */
function mix(a,b,t){return Math.round(a+(b-a)*t)}
function col(c0,c1,t){return 'rgb('+mix(c0[0],c1[0],t)+','+mix(c0[1],c1[1],t)+','+mix(c0[2],c1[2],t)+')'}
var G=document.getElementById('tvG'),A=document.getElementById('tvA');if(!G||!A)return;
var o='',N=620;for(var i=0;i<N;i++){var y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.399963+.6,x=Math.cos(th)*r,z=Math.sin(th)*r;if(z<-.05)continue;
 o+='<circle cx="'+(50+x*44).toFixed(2)+'" cy="'+(50+y*44).toFixed(2)+'" r="'+(.45+z*.5).toFixed(2)+'" fill="'+col([109,194,75],[158,210,58],(1-y)/2)+'" opacity="'+(.35+z*.65).toFixed(2)+'"/>'}
G.innerHTML='<svg viewBox="0 0 100 100">'+o+'<ellipse cx="50" cy="50" rx="58" ry="17" fill="none" stroke="rgba(185,215,150,.28)" stroke-width=".35" transform="rotate(-14 50 50)"/></svg>';
var M=[[-5.9,35.8],[3,36.8],[10,37.3],[10.3,33.8],[13.2,32.9],[18.5,30.3],[20,32.1],[24,32],[30,31.2],[32.5,31.2],[34,27],[35.5,23.9],[37.2,19.6],[39.5,15.6],[43.2,11.6],[51.3,11.8],[50.8,10.4],[45.3,2],[42.5,-.4],[39.7,-4],[39.3,-6.8],[40.4,-10.5],[40.7,-15],[34.9,-19.8],[35.5,-23.9],[32.6,-26],[31,-29.9],[25.6,-34],[20,-34.8],[18.4,-34],[18,-32.7],[16.4,-28.6],[14.5,-22.9],[12.1,-15.2],[13.2,-8.8],[12.3,-6],[11.8,-4.8],[9.4,.4],[9.7,4],[6,4.3],[3.4,6.4],[-.2,5.5],[-2.1,4.7],[-4,5.3],[-7.7,4.4],[-10.8,6.3],[-13.2,8.5],[-13.7,9.5],[-15.6,11.9],[-17.5,14.7],[-16,18.1],[-17.05,20.8],[-15.9,23.7],[-13.2,27.1],[-9.6,30.4],[-7.6,33.6]];
var I=[[49.3,-12],[50.5,-15.5],[49.4,-18],[47.6,-24.9],[45.2,-25.6],[43.7,-23.4],[44.3,-20],[44,-17],[46.3,-15.7],[48,-13.4]];
function inside(p,P){var c=false;for(var i=0,j=P.length-1;i<P.length;j=i++){var a=P[i],b=P[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
var d='',st=2.05;for(var la=37;la>=-35;la-=st)for(var lo=-17.5+((Math.round((37-la)/st)%2)?st/2:0);lo<=51.5;lo+=st){var p=[lo,la];if(!inside(p,M)&&!inside(p,I))continue;
 var X=14+(lo+17.5)*1.02,Y=11+(37.3-la)*1.08;d+='<circle cx="'+X.toFixed(2)+'" cy="'+Y.toFixed(2)+'" r=".62" fill="'+col([158,210,58],[242,201,76],Math.min(1,Math.max(0,(37.3-la)/60)))+'"/>'}
A.innerHTML='<svg viewBox="0 0 100 100">'+d+'</svg>';
})();

/* ---- jigsaw ---- */
(function(){
var J=document.getElementById('jig');if(!J)return;
var sec=document.getElementById('who-its-for');
var cells=[].slice.call(J.children),N=cells.length;
var you=J.querySelector('.pc.you');
var msg=document.getElementById('jigmsg'),auto=document.getElementById('jigauto');
var STILL=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* the empty slot the loose piece belongs in */
var ghost=document.createElement('div');
ghost.className='jigghost';ghost.setAttribute('aria-hidden','true');
ghost.innerHTML='<svg><path/></svg>';J.appendChild(ghost);

var cw=0,ch=0,t=0,rows=0,cols=0,W=0,trayH=0,NARROW=false;
var home={x:0,y:0},pos={x:0,y:0},solved=false;

function rnd(seed){return function(){seed=(seed*16807)%2147483647;return seed/2147483647}}

function build(){
 W=J.clientWidth;cols=W<560?3:5;        /* 15 tiles: 3x5 and 5x3 both put the gap in the middle */rows=Math.ceil(N/cols);
 NARROW=W<560;
 cw=W/cols;
 ch=NARROW?Math.max(76,Math.min(100,cw*0.80)):Math.max(118,Math.min(150,cw*0.62));
 t=Math.min(cw,ch)*(NARROW?0.17:0.2);
 if(NARROW){                       /* leave room for the tabs inside the frame */
  cw=(W-2*t)/cols; t=Math.min(cw,ch)*0.17; cw=(W-2*t)/cols;
 }
 trayH=ch+2*t+(NARROW?18:34);          /* room below the board for the loose piece */
 J.style.height=(solved?rows*ch:(rows*ch+trayH))+'px';
 var R=rnd(7),H=[],V=[];  /* H[r][c]: edge below cell; V[r][c]: edge right of cell; +1 tab out, -1 tab in */
 for(var r=0;r<rows;r++){H[r]=[];V[r]=[];for(var c=0;c<cols;c++){H[r][c]=R()<.5?1:-1;V[r][c]=R()<.5?1:-1;}}
 function idx(r,c){var k=r*cols+c;return (r>=0&&c>=0&&c<cols&&k<N)?k:-1}
 function edge(x0,y0,x1,y1,dir){var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=uy,ny=-ux;
  function p(s,o){return (x0+ux*L*s+nx*o*t*dir).toFixed(1)+' '+(y0+uy*L*s+ny*o*t*dir).toFixed(1)}
  if(!dir)return ' L'+p(1,0);
  return ' L'+p(.36,0)+' C'+p(.42,.12)+' '+p(.29,1)+' '+p(.5,1)+' C'+p(.71,1)+' '+p(.58,.12)+' '+p(.64,0)+' L'+p(1,0);}
 cells.forEach(function(el,k){var r=Math.floor(k/cols),c=k%cols;
  var top=idx(r-1,c)<0?0:-H[r-1][c],bottom=idx(r+1,c)<0?0:H[r][c],left=idx(r,c-1)<0?0:-V[r][c-1],right=idx(r,c+1)<0?0:V[r][c];
  var x=t,y=t,w=cw,h=ch,d='M'+x+' '+y+edge(x,y,x+w,y,top)+edge(x+w,y,x+w,y+h,right)+edge(x+w,y+h,x,y+h,bottom)+edge(x,y+h,x,y,left)+' Z';
  el.style.left=(NARROW?(t+c*cw-t):(c*cw-t))+'px';el.style.top=(r*ch-t)+'px';el.style.width=(cw+2*t)+'px';el.style.height=(ch+2*t)+'px';
  el.style.setProperty('--pad',NARROW?((t+9)+'px '+(t+6)+'px'):((2*t+6)+'px '+(2*t+4)+'px'));
  var svg=el.querySelector('svg');svg.setAttribute('viewBox','0 0 '+(cw+2*t)+' '+(ch+2*t));svg.querySelector('path').setAttribute('d',d);
  el.style.setProperty('--dx',((c-(cols-1)/2)*24)+'px');el.style.setProperty('--dy',((r-(rows-1)/2)*24-30)+'px');el.style.setProperty('--rot',(((k*37)%17)-8)+'deg');el.style.transitionDelay=(k*45)+'ms';
  if(el===you){home.x=parseFloat(el.style.left);home.y=parseFloat(el.style.top);}});

 /* the hole, drawn where the loose piece belongs */
 var ys=you.querySelector('svg');
 ghost.style.left=home.x+'px';ghost.style.top=home.y+'px';
 ghost.style.width=(cw+2*t)+'px';ghost.style.height=(ch+2*t)+'px';
 var gs=ghost.querySelector('svg');
 gs.setAttribute('viewBox',ys.getAttribute('viewBox'));
 ghost.querySelector('path').setAttribute('d',ys.querySelector('path').getAttribute('d'));

 /* park it in the tray, or keep it home once the puzzle is done */
 if(solved)setPos(home.x,home.y);
 else {
  /* when the board is wider than the screen, park the piece where it is visible at rest */
  var vis=wrapW(), px=(W-cw)/2-t;
  if(vis && vis < W-4) px=Math.max(10,(vis-cw)/2-t);
  setPos(px, rows*ch+14);
 }
}

function wrapW(){var w=J.parentElement;return w?w.clientWidth:0}
function setPos(x,y){
 var minX=NARROW?0:-t-cw*0.35,maxX=NARROW?(W-cw-2*t):(W-cw-t+cw*0.35);
 var minY=-t-ch*0.35,maxY=rows*ch+trayH-ch-t;
 pos.x=Math.max(minX,Math.min(maxX,x));
 pos.y=Math.max(minY,Math.min(maxY,y));
 you.style.left=pos.x+'px';you.style.top=pos.y+'px';
}
function near(){return Math.hypot(pos.x-home.x,pos.y-home.y)<Math.min(cw,ch)*0.55}

function solve(){
 if(solved)return;
 solved=true;
 you.classList.add('snapping');
 setPos(home.x,home.y);
 J.style.transition='height .4s ease';
 J.style.height=(rows*ch)+'px';   /* the tray folds away once the piece is home */
 ghost.classList.remove('near');
 sec.classList.add('solved');
 you.setAttribute('aria-label',ROOM.note+' '+ROOM.label);
 msg.innerHTML=esc(ROOM.note)+' <a href="'+esc(ROOM.href)+'">'+esc(ROOM.label)+'</a>';
 setTimeout(function(){you.classList.remove('snapping')},420);
}

/* --- dragging: one path for mouse, pen and touch --- */
/* positions are tracked in page coordinates so the board can scroll mid-drag */
var wrap=J.parentElement;                 /* .jigwrap, which scrolls sideways on a phone */
function sideways(){return wrap&&wrap.scrollWidth>wrap.clientWidth+2?wrap.scrollLeft:0}
var dragging=false,sx=0,sy=0,bx=0,by=0,moved=0,lastX=0,lastY=0,raf=0;
function apply(){
 var dx=(lastX+scrollX+sideways())-sx,dy=(lastY+scrollY)-sy;
 moved=Math.max(moved,Math.hypot(dx,dy));
 setPos(bx+dx,by+dy);
 ghost.classList.toggle('near',near());
}
/* picking the piece up brings the gap into view: apply() keeps the piece under the finger */
function revealHole(){
 var g=ghost.getBoundingClientRect(),m=110,moved=false;
 if(!(g.top>m&&g.bottom<innerHeight-m)){
  var want=scrollY+g.top-(innerHeight-g.height)/2;
  var max=document.documentElement.scrollHeight-innerHeight;
  scrollTo(0,Math.max(0,Math.min(max,want)));moved=true;
 }
 /* and sideways, when the board is wider than the screen */
 if(wrap&&wrap.scrollWidth>wrap.clientWidth+2){
  var gr=ghost.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
  if(gr.left<wr.left+20||gr.right>wr.right-20){
   wrap.scrollLeft+=(gr.left-wr.left)-(wr.width-gr.width)/2;moved=true;
  }
 }
 if(moved)apply();
}
/* on a tall board the hole can sit off screen, so the page follows the piece */
function edgeScroll(){
 if(!dragging){raf=0;return}
 var M=96,h=innerHeight,v=0,moved=false;
 if(lastY<M)v=-Math.min(20,(M-lastY)/3.5);
 else if(lastY>h-M)v=Math.min(20,(lastY-(h-M))/3.5);
 if(v){var y0=scrollY;scrollBy(0,v);if(scrollY!==y0)moved=true}
 /* the board itself scrolls sideways when the finger nears its left or right edge */
 if(wrap&&wrap.scrollWidth>wrap.clientWidth+2){
  var wr=wrap.getBoundingClientRect(),H2=70,hv=0;
  if(lastX<wr.left+H2)hv=-Math.min(18,(wr.left+H2-lastX)/3);
  else if(lastX>wr.right-H2)hv=Math.min(18,(lastX-(wr.right-H2))/3);
  if(hv){var x0=wrap.scrollLeft;wrap.scrollLeft+=hv;if(wrap.scrollLeft!==x0)moved=true}
 }
 if(moved)apply();
 raf=requestAnimationFrame(edgeScroll);
}
you.addEventListener('pointerdown',function(e){
 if(solved)return;
 dragging=true;moved=0;
 lastX=e.clientX;lastY=e.clientY;
 sx=e.clientX+scrollX+sideways();sy=e.clientY+scrollY;bx=pos.x;by=pos.y;
 sec.classList.add('drag');
 try{you.setPointerCapture(e.pointerId)}catch(err){}
 revealHole();                       /* bring the gap on screen, piece stays under the finger */
 if(!raf)raf=requestAnimationFrame(edgeScroll);
 e.preventDefault();
});
you.addEventListener('pointermove',function(e){
 if(!dragging)return;
 lastX=e.clientX;lastY=e.clientY;
 apply();
 e.preventDefault();
});
function end(e){
 if(!dragging)return;
 dragging=false;sec.classList.remove('drag');
 if(raf){cancelAnimationFrame(raf);raf=0}
 try{you.releasePointerCapture(e.pointerId)}catch(err){}
 if(near())solve();else ghost.classList.remove('near');
}
you.addEventListener('pointerup',end);
you.addEventListener('pointercancel',end);

/* a drag must not count as a click through to the form */
you.addEventListener('click',function(e){if(!solved||moved>6)e.preventDefault()});
you.addEventListener('dragstart',function(e){e.preventDefault()});

/* --- keyboard: arrows nudge, Enter places --- */
you.addEventListener('keydown',function(e){
 if(solved)return;
 var s=e.shiftKey?30:12,k=e.key,h=false;
 if(k==='ArrowLeft'){setPos(pos.x-s,pos.y);h=true}
 else if(k==='ArrowRight'){setPos(pos.x+s,pos.y);h=true}
 else if(k==='ArrowUp'){setPos(pos.x,pos.y-s);h=true}
 else if(k==='ArrowDown'){setPos(pos.x,pos.y+s);h=true}
 else if(k==='Enter'||k===' '){solve();h=true}
 if(h){ghost.classList.toggle('near',near());e.preventDefault()}
});
if(auto)auto.addEventListener('click',solve);
if('IntersectionObserver' in window){var ioA=new IntersectionObserver(function(e){if(e[0].isIntersecting){ioA.disconnect();setTimeout(function(){if(!solved)solve()},350);}},{threshold:.15});ioA.observe(J);}

build();
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(build,120)});

if('IntersectionObserver' in window&&!STILL){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){sec.classList.add('in');io.disconnect();}},{threshold:.25});io.observe(sec);}else sec.classList.add('in');
})();

/* ---- alumni orb ---- */
ascendOrb({pin:'orbpin-d',cv:'orbcv-d',small:true,pass:true});

/* ---- flags ---- */
(function(){
var SEC=document.getElementById('borders');if(!SEC)return;
var pin=SEC.querySelector('.pinwrap'),stage=SEC.querySelector('.stage'),cv=SEC.querySelector('canvas.gl');
var fs=[].slice.call(SEC.querySelectorAll('.f')),N=fs.length,ctx=cv.getContext('2d');
var W=0,H=0,FW=72,FH=54,DPR=Math.min(LOW?1:2,devicePixelRatio||1),rot=0,p=0,fv=false,lastP=-1,NDOT=LOW?200:460;watch(SEC,function(v){fv=v});
/* the sphere has to clear half a flag at the top and bottom, or it draws over the heading */
function radius(){return Math.max(60,Math.min(W*0.46,(H-FH)/2/0.92));}
var pts=[];for(var i=0;i<N;i++){var y=1-2*(i+0.5)/N,r=Math.sqrt(Math.max(0,1-y*y)),th=i*2.399963;pts.push({x:Math.cos(th)*r,y:y,z:Math.sin(th)*r});}
var dots=[];for(var i=0;i<NDOT;i++){var y=1-2*(i+0.5)/NDOT,r=Math.sqrt(Math.max(0,1-y*y)),th=i*2.399963;dots.push({x:Math.cos(th)*r,y:y,z:Math.sin(th)*r});}
function size(){var r=stage.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);
 var f0=fs[0];if(f0){FW=f0.offsetWidth||FW;FH=f0.offsetHeight||FH;}}
size();addEventListener('resize',function(){size();place();});
/* and again whenever the stage itself changes size (e.g. once the styles have loaded) */
if('ResizeObserver' in window)new ResizeObserver(function(){size();place();}).observe(stage);
var mob=function(){return innerWidth<=860};
function ease(t){return t<.5?2*t*t:-1+(4-2*t)*t;}
function place(){var cx=W/2,cy=H/2,R=radius();
 var availW=Math.min(W,1360);
 var cols=Math.max(5,Math.min(N,Math.round(availW/(FW*1.16))));
 var gw=availW/cols;
 var rows=Math.ceil(N/cols);
 var gh=Math.max(FH*0.92,Math.min(FH*1.34,(H-FH*0.5)/rows));
 var gy=cy-((rows-1)*gh)/2;
 var e=ease(p);var cr=Math.cos(rot),sr=Math.sin(rot);
 fs.forEach(function(f,i){var q=pts[i];var x=q.x*cr-q.z*sr,z=q.x*sr+q.z*cr;var sx=cx+x*R,sy=cy+q.y*R*0.92;var row=Math.floor(i/cols),col=i%cols;var inRow=Math.min(cols,N-row*cols);var tx=cx+(col-(inRow-1)/2)*gw,ty=gy+row*gh;var fx=sx+(tx-sx)*e,fy=sy+(ty-sy)*e;var dep=(z+1)/2,sc=(0.70+dep*0.75)*(1-e)+1*e;
  f.style.transform='translate('+fx+'px,'+fy+'px) scale('+sc+')';f.style.opacity=String((0.35+dep*0.65)*(1-e)+e);f.style.zIndex=String(Math.round(100+dep*100));});}
function frame(){if(!fv||(p>=1&&lastP===p)){requestAnimationFrame(frame);return}lastP=p;rot+=STILL?0:0.0032*(1-p);ctx.clearRect(0,0,W,H);var cx=W/2,cy=H/2,R=radius(),cr=Math.cos(rot),sr=Math.sin(rot);ctx.globalAlpha=Math.max(0,1-p*1.6);
 dots.forEach(function(q){var x=q.x*cr-q.z*sr,z=q.x*sr+q.z*cr;var dep=(z+1)/2;ctx.fillStyle='rgba(255,255,255,'+(0.08+dep*0.3)+')';ctx.beginPath();ctx.arc(cx+x*R,cy+q.y*R*0.92,0.8+dep*1.0,0,6.283);ctx.fill();});
 ctx.globalAlpha=1;place();requestAnimationFrame(frame);}
function upd(){var r=pin.getBoundingClientRect(),h=pin.offsetHeight-innerHeight;p=Math.min(1,Math.max(0,(innerHeight*0.35-r.top)/(innerHeight*0.5)));}
addEventListener('scroll',upd,{passive:true});upd();requestAnimationFrame(frame);
})();

/* ---- ticket tracks ---- */
(function(){
var picks=document.querySelectorAll('.trkpick .trk2b');if(!picks.length)return;
var lab=document.getElementById('tktTrack'),ses=document.getElementById('tktSessions'),note=null;
var D=TRACKS;
function set(k){var d=D[k];if(!d)return;
 [].forEach.call(picks,function(b){var on=b.getAttribute('data-track')===k;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});
 if(lab)lab.textContent=d.lab; if(ses)ses.textContent=d.ses; if(note)note.textContent=d.note;}
[].forEach.call(picks,function(b){b.addEventListener('click',function(){set(b.getAttribute('data-track'))});});
})();

/* ---- values star ---- */
(function(){
var V=VALUES,tips=[].slice.call(document.querySelectorAll('#star .tip')),card=document.getElementById('vcard'),rot=document.querySelector('#star .rot'),cur=0,turns=0,last=0;
function show(i,user){if(user)last=Date.now();turns+=1;cur=i;tips.forEach(function(t,k){t.classList.toggle('on',k===i)});
 if(rot)rot.style.transform='rotate('+(turns*90)+'deg)';
 card.classList.remove('in');void card.offsetWidth;card.innerHTML='<small>0'+(i+1)+' / 0'+V.length+'</small><h3>'+esc(V[i][0])+'</h3><p>'+esc(V[i][1])+'</p>';card.classList.add('in');}
tips.forEach(function(t,k){t.addEventListener('click',function(){show(k,true)});t.addEventListener('mouseenter',function(){if(k!==cur)show(k,true)});});
var star=document.getElementById('star'),vis=false;if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)star.classList.add('in')},{threshold:.3}).observe(star);else star.classList.add('in');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(function(){if(vis&&Date.now()-last>8000)show((cur+1)%tips.length)},4500);
})();

/* ---- TLDR ---- */
(function(){
var I={cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
hour:'<path d="M6 3h12M6 21h12M7 3c0 5 5 5 5 9s-5 4-5 9M17 3c0 5-5 5-5 9s5 4 5 9"/>',fork:'<path d="M12 21v-7M12 14c0-4-6-3-6-9M12 14c0-4 6-3 6-9"/><circle cx="6" cy="4" r="1.6"/><circle cx="18" cy="4" r="1.6"/>',
hands:'<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
pen:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',speech:'<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12.5h5"/>',award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>'};
/* the facts come from the admin; their icons and phone positions follow the order of the design */
var ICON=['cal','clock','hour','fork','hands','pen','speech','award'],MOB=[[14,12,7],[46,5,5],[82,14,5],[28,40,6],[64,36,8],[86,56,6],[20,72,5],[58,76,7]];
var D=TLDR.map(function(f,i){var mb=MOB[i%MOB.length];return [f[0],f[1],f[2],ICON[i%ICON.length],f[3],f[4],mb[0],mb[1],mb[2]]});
var L=D.length===8?[[0,1],[1,3],[3,2],[3,5],[2,4],[5,7],[5,6],[4,6]]:D.slice(1).map(function(_,i){return [i,i+1]});
var map=document.getElementById('gxmap');if(!map||!D.length)return;var svg=map.querySelector('svg'),bs=[],cur=0,mq=matchMedia('(max-width:820px)');
D.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.className='gxst';b.style.setProperty('--m',d[8]);
 b.innerHTML='<span class="g"></span><span class="l"><svg viewBox="0 0 24 24" aria-hidden="true">'+I[d[3]]+'</svg>'+esc(d[0])+'</span>';b.addEventListener('click',function(){show(i)});map.appendChild(b);bs.push(b)});
function lines(){var m=mq.matches;svg.innerHTML=L.map(function(p){var a=D[p[0]],b=D[p[1]],on=(p[0]===cur||p[1]===cur);
 return '<line'+(on?' class="on"':'')+' x1="'+a[m?6:4]+'%" y1="'+a[m?7:5]+'%" x2="'+b[m?6:4]+'%" y2="'+b[m?7:5]+'%"/>'}).join('')}
function place(){var m=mq.matches;bs.forEach(function(b,i){b.style.setProperty('--x',D[i][m?6:4]);b.style.setProperty('--y',D[i][m?7:5])});lines()}
function show(i){cur=(i+D.length)%D.length;bs.forEach(function(b,k){b.setAttribute('aria-pressed',k===cur?'true':'false')});
 document.getElementById('gxk').textContent=D[cur][0];document.getElementById('gxv').textContent=D[cur][1];document.getElementById('gxb').textContent=D[cur][2];lines()}
document.getElementById('gxp').addEventListener('click',function(){show(cur-1)});document.getElementById('gxn').addEventListener('click',function(){show(cur+1)});
place();show(0);if(mq.addEventListener)mq.addEventListener('change',place);
var sec=document.getElementById('glance'),cv=sec.querySelector('canvas'),ctx=cv.getContext('2d'),S=[],W=0,H=0,vis=false,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function rnd(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function build(){var r=sec.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);S=[];
 var n=Math.min(700,Math.round(W*H/2600));for(var i=0;i<n;i++){var band=i%3===0,x=rnd(i)*W,y=band?(H*(.78-.5*x/W)+(rnd(i+.5)-.5)*H*.34):rnd(i+.2)*H;
  S.push({x:x,y:y,r:.25+rnd(i+.7)*rnd(i+.9)*1.25,a:.25+rnd(i+.4)*.6,p:rnd(i+.1)*6.28,s:.3+rnd(i+.3)*.9,c:i%11===0?'190,170,255':i%7===0?'150,235,255':'255,255,255'})}}
function draw(t){if(vis||still){ctx.clearRect(0,0,W,H);for(var i=0;i<S.length;i++){var s=S[i],a=still?s.a:s.a*(.6+.4*Math.sin(t/1000*s.s+s.p));ctx.fillStyle='rgba('+s.c+','+a.toFixed(3)+')';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.283);ctx.fill()}}
 if(!still)requestAnimationFrame(draw)}
build();if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting},{rootMargin:'120px'}).observe(sec);else vis=true;
draw(0);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){build();if(still)draw(0)},150)});
})();

/* ---- logo sizes ---- */
/* balance logos by visual area, so wide wordmarks are not tiny and chunky marks are not huge */
function balanceLogos(sel,k,maxH){[].slice.call(document.querySelectorAll(sel)).forEach(function(img){function fit(){var box=img.parentNode,bw=box.clientWidth,bh=box.clientHeight;if(!img.naturalWidth||!bw)return;var r=img.naturalWidth/img.naturalHeight,A=bw*bh*k*(parseFloat(img.getAttribute('data-k'))||1),h=Math.sqrt(A/r),w=h*r;var mh=(maxH||bh)*1.0;if(h>mh){h=mh;w=h*r}if(w>bw*1.45){w=bw*1.45;h=w/r}img.style.width=w.toFixed(1)+'px';img.style.height=h.toFixed(1)+'px';img.style.maxWidth='none';img.style.maxHeight='none'}if(img.complete)fit();else img.addEventListener('load',fit);addEventListener('resize',fit);});}
balanceLogos('#partners .chip img',.68);
balanceLogos('#destinations .chip img',.68);

/* ---- room reveal, FAQ tabs ---- */
(function(){
 var room=document.getElementById('who-its-for');if(room){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){room.classList.add('in');io.disconnect();}},{threshold:.2});io.observe(room);}
 var tabs=[].slice.call(document.querySelectorAll('#faqside button')),grps=[].slice.call(document.querySelectorAll('#faqgroups .grp'));
 tabs.forEach(function(t){t.addEventListener('click',function(){var g=t.getAttribute('data-g');tabs.forEach(function(x){x.classList.toggle('on',x===t)});grps.forEach(function(x){x.classList.toggle('on',x.getAttribute('data-g')===g)});});});
})();

/* ---- curriculum weeks ---- */
(function(){
/* the fourteen weeks read as a list of titles, and open one at a time on click */
var items=document.querySelectorAll('.cur .list .it');
if(!items.length)return;
var STILL=matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(items,function(it,i){
 var p=it.querySelector('p');if(!p)return;
 var id='curwk'+(i+1);
 var body=document.createElement('div');
 body.className='wkbody';body.id=id;
 p.parentNode.insertBefore(body,p);body.appendChild(p);
 var chev=document.createElement('span');
 chev.className='wkchev';chev.setAttribute('aria-hidden','true');
 it.appendChild(chev);
 it.setAttribute('role','button');
 it.setAttribute('tabindex','0');
 it.setAttribute('aria-expanded','false');
 it.setAttribute('aria-controls',id);
 function shut(){
  body.style.height=body.scrollHeight+'px';
  void body.offsetHeight;                       /* force the reflow so the close animates */
  body.style.height='0px';
 }
 function show(){
  body.style.height=body.scrollHeight+'px';
  if(STILL){body.style.height='auto';return}
  body.addEventListener('transitionend',function h(e){
   if(e.propertyName!=='height')return;
   if(it.classList.contains('open'))body.style.height='auto';
   body.removeEventListener('transitionend',h);
  });
 }
 function toggle(){
  var open=!it.classList.contains('open');
  it.classList.toggle('open',open);
  it.setAttribute('aria-expanded',open?'true':'false');
  if(open)show();else shut();
 }
 it.addEventListener('click',toggle);
 it.addEventListener('keydown',function(e){
  if(e.key==='Enter'||e.key===' '||e.key==='Spacebar'){e.preventDefault();toggle()}
 });
 /* an open week keeps its height correct when the column width changes */
 addEventListener('resize',function(){
  if(it.classList.contains('open'))body.style.height='auto';
 });
});
})();

/* ---- night sky ---- */
(function(){
/* A night sky behind any navy block marked data-stars: drifting stars,
   a few faint constellations and the occasional shooting star. */
var STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
var hosts = document.querySelectorAll('[data-stars]');
if(!hosts.length) return;

[].forEach.call(hosts, function(host){
  var cv = document.createElement('canvas');
  cv.className = 'starfx';
  cv.setAttribute('aria-hidden','true');
  host.insertBefore(cv, host.firstChild);
  var ctx = cv.getContext('2d');
  var DPR = Math.min(2, devicePixelRatio || 1);
  var W = 0, H = 0, stars = [], lines = [], shots = [], seen = false, raf = 0, t = 0;
  var density = parseFloat(host.getAttribute('data-stars')) || 1;

  function build(){
    var r = host.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR,0,0,DPR,0,0);
    var n = Math.round(Math.min(190, Math.max(26, W*H/9000)) * density);
    stars = [];
    for(var i=0;i<n;i++){
      stars.push({x:Math.random()*W, y:Math.random()*H,
                  r:Math.random()*1.25+0.35,
                  a:Math.random()*0.5+0.25,
                  ph:Math.random()*6.283,
                  sp:0.0035+Math.random()*0.006,
                  dx:(Math.random()-0.5)*0.022});
    }
    /* a handful of small constellations drawn from nearby stars */
    lines = [];
    var groups = Math.max(1, Math.round(3*density));
    for(var g=0; g<groups && stars.length>6; g++){
      var seed = stars[Math.floor(Math.random()*stars.length)];
      var near = stars.slice().sort(function(a,b){
        return (Math.pow(a.x-seed.x,2)+Math.pow(a.y-seed.y,2)) - (Math.pow(b.x-seed.x,2)+Math.pow(b.y-seed.y,2));
      }).slice(0, 3+Math.floor(Math.random()*2));
      for(var k=0;k<near.length-1;k++){
        var d = Math.hypot(near[k].x-near[k+1].x, near[k].y-near[k+1].y);
        if(d < Math.min(W,H)*0.3) lines.push([near[k], near[k+1]]);
      }
      near.forEach(function(s){ s.r = Math.max(s.r, 1.1); s.a = Math.max(s.a, 0.55); });
    }
  }

  function spawnShot(){
    var fromLeft = Math.random() < 0.5;
    shots.push({
      x: fromLeft ? -40 : W + 40,
      y: Math.random()*H*0.55,
      vx: (fromLeft ? 1 : -1) * (2.6 + Math.random()*2.2),
      vy: 0.9 + Math.random()*0.8,
      life: 0, max: 90 + Math.random()*40
    });
  }

  function frame(){
    if(!seen){ raf = 0; return; }
    t++;
    ctx.clearRect(0,0,W,H);

    /* constellation threads */
    ctx.lineWidth = 1;
    lines.forEach(function(L){
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.055 + 0.03*Math.sin(t*0.01)) + ')';
      ctx.beginPath(); ctx.moveTo(L[0].x, L[0].y); ctx.lineTo(L[1].x, L[1].y); ctx.stroke();
    });

    /* stars */
    stars.forEach(function(s){
      if(!STILL){
        s.x += s.dx; if(s.x < -4) s.x = W+4; if(s.x > W+4) s.x = -4;
        s.ph += s.sp;
      }
      var a = STILL ? s.a : s.a * (0.65 + 0.35*Math.sin(s.ph));
      ctx.fillStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    });

    /* shooting stars */
    if(!STILL){
      if(shots.length < 2 && Math.random() < 0.0045) spawnShot();
      for(var i=shots.length-1;i>=0;i--){
        var sh = shots[i];
        sh.x += sh.vx; sh.y += sh.vy; sh.life++;
        var fade = 1 - sh.life/sh.max;
        if(fade <= 0 || sh.x < -120 || sh.x > W+120 || sh.y > H+60){ shots.splice(i,1); continue; }
        var tx = sh.x - sh.vx*13, ty = sh.y - sh.vy*13;
        var grd = ctx.createLinearGradient(sh.x, sh.y, tx, ty);
        grd.addColorStop(0, 'rgba(255,255,255,' + (0.85*fade).toFixed(3) + ')');
        grd.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = grd; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(tx, ty); ctx.stroke();
      }
    }
    raf = requestAnimationFrame(frame);
  }

  build();
  if('ResizeObserver' in window){
    var ro = new ResizeObserver(function(){ build(); });
    ro.observe(host);
  } else addEventListener('resize', build);

  if('IntersectionObserver' in window){
    new IntersectionObserver(function(e){
      seen = e[0].isIntersecting;
      if(seen && !raf) raf = requestAnimationFrame(frame);
    }, {rootMargin:'120px'}).observe(host);
  } else { seen = true; raf = requestAnimationFrame(frame); }
});
})();

/* ---- collapsible lists ---- */
(function(){
/* the lists above are static on a desktop and collapsible on a phone */
var mq=matchMedia('(max-width:900px)');
var all=[].slice.call(document.querySelectorAll('[data-collapse] details.cdet'));
if(!all.length)return;
function sync(){
  var small=mq.matches;
  all.forEach(function(d){
    if(small){ if(!d.dataset.touched) d.open=false; }
    else { d.open=true; delete d.dataset.touched; }
  });
}
all.forEach(function(d){
  d.addEventListener('toggle',function(){ if(mq.matches) d.dataset.touched='1'; });
  d.querySelector('summary').addEventListener('click',function(e){ if(!mq.matches) e.preventDefault(); });
});
sync();
if(mq.addEventListener) mq.addEventListener('change',sync); else mq.addListener(sync);
})();

/* ---- faculty row (turns on every screen size here: everyone is listed) ---- */
(function(){
/* the faculty row turns itself on a phone, and stops the moment it is touched */
var row=document.querySelector('.fac .grid'); if(!row) return;
var mq={matches:true}, STILL=matchMedia('(prefers-reduced-motion: reduce)').matches;
var raf=0, paused=false, seen=false, dir=1;
['pointerdown','touchstart','wheel'].forEach(function(ev){
  row.addEventListener(ev,function(){paused=true;},{passive:true});
});
/* on a desktop it also waits while the pointer is over it */
var hover=false;row.addEventListener('mouseenter',function(){hover=true});row.addEventListener('mouseleave',function(){hover=false});
function step(){
  if(!mq.matches||STILL||!seen){raf=0;return;}
  if(!paused&&!hover){
    var max=row.scrollWidth-row.clientWidth;
    if(max>2){
      row.scrollLeft+=0.45*dir;
      if(row.scrollLeft>=max-1) dir=-1;
      if(row.scrollLeft<=0) dir=1;
    }
  }
  raf=requestAnimationFrame(step);
}
if('IntersectionObserver' in window){
  new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen&&!raf)raf=requestAnimationFrame(step);},
    {rootMargin:'80px'}).observe(row);
} else {seen=true;raf=requestAnimationFrame(step);}
})();
}

export default [page];
