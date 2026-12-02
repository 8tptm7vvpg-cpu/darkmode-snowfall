/* Darkmode Holiday — standalone, dependency-free overlay */
(()=>{'use strict';
if(document.getElementById('darkmode-holiday'))return;
const cfg=Object.assign({snow:true,lights:true,gravity:18,wind:9,density:1,zIndex:100,lightSpacing:30},window.DarkmodeHoliday||{});
const start=()=>{
if(document.getElementById('darkmode-holiday'))return;
const layer=document.createElement('div');layer.id='darkmode-holiday';layer.setAttribute('aria-hidden','true');layer.style.cssText=`position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:${cfg.zIndex};`;
const canvas=document.createElement('canvas');canvas.style.cssText='display:block;width:100%;height:100%;pointer-events:none';layer.append(canvas);document.body.append(layer);
const ctx=canvas.getContext('2d');if(!ctx){layer.remove();return;}
const rand=(a,b)=>a+Math.random()*(b-a),colors=['#ff526d','#62efab','#68baff','#ffce70','#c58aff'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let w,h,dpr,flakes=[],raf=0,last=0,t=0;
function sprite(i){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(32,32);g.strokeStyle='rgba(244,250,255,.94)';g.fillStyle='rgba(244,250,255,.95)';g.lineCap='round';g.lineWidth=2.2;g.shadowColor='#e5f3ff';g.shadowBlur=i===0?7:i===1?3:1;if(i===0){g.beginPath();g.arc(0,0,9,0,Math.PI*2);g.fill();}else{for(let a=0;a<6;a++){g.save();g.rotate(a*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-24);for(const y of [-10,-17]){g.moveTo(-6,y-5);g.lineTo(0,y);g.lineTo(6,y-5);}g.stroke();g.restore();}}return c;}
const sprites=[0,1,2].map(sprite);
function flake(initial){const z=Math.pow(Math.random(),1.5),size=3+z*15,terminal=12+z*52;return{x:rand(-20,w+20),y:initial?rand(0,h):rand(-65,-20),z,size,terminal,v:initial?terminal:terminal*.45,phase:rand(0,6.28),angle:rand(0,6.28),spin:rand(-.35,.35),opacity:.32+z*.55};}
function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,1.75);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=cfg.snow?Math.max(0,Math.min(w<600?75:180,Math.round(w*h/10500*cfg.density))):0;flakes=Array.from({length:count},()=>flake(true));draw(0);}
function lights(){const spacing=Math.max(18,cfg.lightSpacing),n=Math.ceil(w/spacing)+1;ctx.globalAlpha=1;ctx.strokeStyle='#34473e';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(0,2);for(let i=0;i<n;i++)ctx.quadraticCurveTo(i*spacing+spacing/2,9,(i+1)*spacing,2);ctx.stroke();for(let i=0;i<n;i++){const x=i*spacing+spacing/2,y=10;const power=reduced.matches?.8:.12+.88*Math.pow((1+Math.cos(t*2.4-i*.85))/2,2);const color=colors[i%colors.length];const glow=ctx.createRadialGradient(x,y,0,x,y,19);glow.addColorStop(0,color);glow.addColorStop(.25,color+'99');glow.addColorStop(1,color+'00');ctx.globalAlpha=power*.72;ctx.fillStyle=glow;ctx.fillRect(x-19,y-19,38,38);ctx.globalAlpha=1;ctx.fillStyle='#35433b';ctx.fillRect(x-2,4,4,4);ctx.globalAlpha=.25+power*.75;ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,3.2,5,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=power*.8;ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x-.8,y-1,1,2,0,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}
function draw(dt){ctx.clearRect(0,0,w,h);if(cfg.snow&&!reduced.matches){for(let i=0;i<flakes.length;i++){let f=flakes[i];f.v=Math.min(f.terminal,f.v+Math.max(0,cfg.gravity)*dt);f.y+=f.v*dt;f.x+=(cfg.wind*(.35+f.z*.65)+Math.sin(t*.8+f.phase)*(5+f.z*12)+Math.sin(t*.23)*5)*dt;f.angle+=f.spin*dt;if(f.y>h+25){f=flakes[i]=flake(false);}if(f.x>w+25)f.x=-25;if(f.x< -25)f.x=w+25;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.angle);ctx.globalAlpha=f.opacity;const s=f.size;ctx.drawImage(sprites[f.z<.3?0:f.z<.65?1:2],-s/2,-s/2,s,s);ctx.restore();}}if(cfg.lights)lights();}
function frame(now){const dt=last?Math.min((now-last)/1000,.05):0;last=now;t+=dt;draw(dt);raf=requestAnimationFrame(frame);}
function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
function sync(){stop();if(!document.hidden&&!reduced.matches)raf=requestAnimationFrame(frame);else draw(0);}
window.addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',sync);reduced.addEventListener?.('change',sync);resize();sync();
window.DarkmodeHolidayRemove=()=>{stop();window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',sync);reduced.removeEventListener?.('change',sync);layer.remove();};
};if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});})();
