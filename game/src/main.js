'use strict';
(() => {
const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d');
const $=s=>document.querySelector(s);
const differences=[{x:88,y:83,r:35,name:'The moon changed shape'},{x:420,y:90,r:24,name:'An extra bright star'},{x:272,y:195,r:28,name:'The tower window changed color'},{x:368,y:292,r:28,name:'The telescope has a different lens'},{x:101,y:365,r:30,name:'A missing garden flower'},{x:439,y:400,r:30,name:'The cat has a different tail'},{x:255,y:432,r:25,name:'An extra stepping stone'}];
let found,score,start,ended,hint=-1,hintUntil=0,miss=null,cursor={x:272,y:260},keys=false;
function circle(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
function line(x,y,a,b,c,w=3){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();}
function star(x,y,r){ctx.fillStyle='#ffe8a0';ctx.beginPath();for(let i=0;i<8;i++){let a=i*Math.PI/4;let q=i%2?r/3:r;let px=x+Math.sin(a)*q,py=y+Math.cos(a)*q;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.fill();}
function scene(right){
const sky=ctx.createLinearGradient(0,0,0,520);sky.addColorStop(0,'#111936');sky.addColorStop(1,'#455d79');rect(0,0,530,520,sky);
[[38,153],[148,52],[197,112],[336,54],[466,170],[385,151],[155,230],[54,255],[476,48],[315,120]].forEach(([x,y])=>star(x,y,3));
circle(88,83,25,'#ffebae');if(!right)circle(100,74,23,'#141d3b');if(right)star(420,90,14);
ctx.fillStyle='#293b57';ctx.beginPath();ctx.moveTo(0,330);ctx.lineTo(105,256);ctx.lineTo(183,315);ctx.lineTo(318,231);ctx.lineTo(530,326);ctx.lineTo(530,520);ctx.lineTo(0,520);ctx.fill();
ctx.fillStyle='#304e50';ctx.beginPath();ctx.ellipse(255,490,360,155,0,0,Math.PI*2);ctx.fill();
rect(207,198,130,171,'#c39e84');rect(218,212,108,156,'#d9b899');
ctx.fillStyle='#6c8d9e';ctx.beginPath();ctx.arc(272,198,76,Math.PI,0);ctx.fill();rect(196,195,152,13,'#9ab8be');line(272,124,272,189,'#b9d1d1',3);
circle(272,195,20,'#4a6079');circle(272,195,13,right?'#e494ab':'#f9df9a');line(258,195,286,195,'#3f536c');line(272,181,272,209,'#3f536c');
rect(250,302,43,67,'#35465c');circle(282,337,3,'#f9df9a');rect(225,249,20,28,'#657e91');rect(299,249,16,28,'#657e91');
line(371,311,351,364,'#b8c7cf',5);line(371,311,397,364,'#b8c7cf',5);line(371,311,374,366,'#b8c7cf',4);
ctx.save();ctx.translate(366,290);ctx.rotate(-.35);rect(-34,-10,70,21,'#bdadce');rect(28,-14,12,28,right?'#edb973':'#79cfcd');rect(-40,-6,10,13,'#667995');ctx.restore();
for(let i=0;i<4;i++){let x=68+i*23,y=380+(i%2)*8;line(x,y,x,y-28,'#8fb98e');if(i!==1||!right){for(let k=0;k<5;k++)circle(x+Math.cos(k*1.256)*7,y-28+Math.sin(k*1.256)*7,5,'#f3a8bd');circle(x,y-28,4,'#ffe3a0');}}
[[241,382],[232,406],[271,461],[285,492]].forEach(([x,y])=>{ctx.fillStyle='#a0aaa1';ctx.beginPath();ctx.ellipse(x,y,21,8,-.15,0,Math.PI*2);ctx.fill();});if(right){ctx.fillStyle='#a0aaa1';ctx.beginPath();ctx.ellipse(255,432,18,8,0,0,Math.PI*2);ctx.fill();}
circle(432,400,15,'#1b263f');circle(431,381,12,'#1b263f');ctx.fillStyle='#1b263f';ctx.beginPath();ctx.moveTo(419,378);ctx.lineTo(420,362);ctx.lineTo(429,374);ctx.lineTo(438,363);ctx.lineTo(443,381);ctx.fill();circle(427,381,2,'#f9df9a');circle(436,381,2,'#f9df9a');ctx.strokeStyle='#1b263f';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(441,408);ctx.quadraticCurveTo(right?475:455,right?420:374,right?474:464,right?393:380);ctx.stroke();
for(let i=0;i<16;i++){let x=(i*71+19)%530,y=440+(i*19)%70;line(x,y,x+4,y-10,'#608573',2);}
ctx.fillStyle='#c0d2e4';ctx.font='bold 13px system-ui';ctx.fillText(right?'SCENE B · THE ECHO':'SCENE A · THE ORIGINAL',20,26);
}
function draw(){ctx.clearRect(0,0,1080,520);for(let side=0;side<2;side++){ctx.save();ctx.translate(side*550,0);scene(side===1);differences.forEach((d,i)=>{if(found.has(i)||i===hint&&Date.now()<hintUntil){ctx.strokeStyle=found.has(i)?'#94f5c1':'#ffe6a1';ctx.lineWidth=3;ctx.setLineDash(found.has(i)?[]:[7,5]);ctx.beginPath();ctx.arc(d.x,d.y,d.r+5,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);if(found.has(i)){ctx.fillStyle='#94f5c1';ctx.font='bold 19px system-ui';ctx.fillText('✓',d.x+d.r-5,d.y-d.r+5);}}});ctx.restore();}if(miss&&Date.now()<miss.until){ctx.strokeStyle='#ff8a9d';ctx.lineWidth=3;ctx.beginPath();ctx.arc(miss.x,miss.y,18,0,Math.PI*2);ctx.stroke();}if(keys){ctx.strokeStyle='#9fd2ff';ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(cursor.x,cursor.y,12,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}}
function elapsed(){return Math.floor((Date.now()-start)/1000);}function clock(t){return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;}
function update(){ $('#found').textContent=`${found.size} / 7 found · ${7-found.size} remain`;$('#score').textContent=`Score ${score}`;if(!ended)$('#time').textContent=`Time ${clock(elapsed())}`;draw();}
function reset(){found=new Set();score=0;start=Date.now();ended=false;hint=-1;miss=null;$('#win').hidden=true;$('#hint').disabled=false;$('#message').textContent='Find seven differences. Click either scene to mark a discovery.';update();}
function markAt(x,y){if(ended)return;const i=differences.findIndex(d=>Math.hypot(x-d.x,y-d.y)<=d.r);if(i>=0){if(found.has(i)){$('#message').textContent='Already found — keep exploring!';return;}found.add(i);score+=100;$('#message').textContent=differences[i].name+'!';if(found.size===7){ended=true;$('#hint').disabled=true;$('#time').textContent=`Time ${clock(elapsed())}`;const bonus=Math.max(0,180-elapsed());score+=bonus;$('#win').hidden=false;$('#summary').textContent=`All seven secrets found in ${clock(elapsed())}. Final score: ${score} (including ${bonus} speed bonus).`;$('#message').textContent='Beautiful observation! Every difference is marked.';}}else{score=Math.max(0,score-15);miss={x,y,until:Date.now()+500};$('#message').textContent='Not quite! −15 points. Compare shapes and colors.';}update();}
canvas.addEventListener('click',e=>{if(ended)return;const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*1080/b.width,y=(e.clientY-b.top)*520/b.height;if(x>530&&x<550)return;markAt(x>=550?x-550:x,y);});
canvas.addEventListener('focus',()=>{keys=true;$('#message').textContent='Keyboard sight on: arrow keys move it, Enter or Space marks a spot, Tab reaches the buttons.';draw();});
canvas.addEventListener('blur',()=>{keys=false;draw();});
canvas.addEventListener('keydown',e=>{if(e.key==='Tab')return;const step=e.shiftKey?8:24;if(e.key==='ArrowLeft')cursor.x=Math.max(12,cursor.x-step);else if(e.key==='ArrowRight')cursor.x=Math.min(518,cursor.x+step);else if(e.key==='ArrowUp')cursor.y=Math.max(12,cursor.y-step);else if(e.key==='ArrowDown')cursor.y=Math.min(508,cursor.y+step);else if(e.key==='Enter'||e.key===' ')markAt(cursor.x,cursor.y);else return;e.preventDefault();update();});
$('#hint').onclick=()=>{if(ended)return;hint=differences.findIndex((_,i)=>!found.has(i));hintUntil=Date.now()+3000;score-=50;$('#message').textContent='Hint: check the glowing dashed circles. −50 points.';update();};$('#restart').onclick=reset;$('#again').onclick=reset;reset();setInterval(update,150);
})();
