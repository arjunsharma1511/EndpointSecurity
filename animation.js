"use strict";
const palette={navy:"#182840",blue:"#3777e8",sky:"#9fcdf9",mint:"#a4e3c0",gold:"#ffcf65",red:"#f29a82",white:"#f5f5ec",ink:"#20354a"};
const TAU=2*Math.PI;
function studio(canvas,w,h){
 const ratio=Math.min(2,window.devicePixelRatio||1),width=Math.max(1,Math.round(canvas.clientWidth*ratio)),height=Math.round(width*h/w);
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
 const c=canvas.getContext("2d");c.setTransform(width/w,0,0,height/h,0,0);c.clearRect(0,0,w,h);c.lineCap="round";c.lineJoin="round";
 function rect(x,y,W,H,col,r=0){c.fillStyle=col;if(r){c.beginPath();c.roundRect(x,y,W,H,r);c.fill();}else c.fillRect(x,y,W,H);}
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}
 function ring(x,y,r,col,n=1,a=0,b=TAU){c.strokeStyle=col;c.lineWidth=n;c.beginPath();c.arc(x,y,r,a,b);c.stroke();}
 function line(x,y,X,Y,col,n=1){c.strokeStyle=col;c.lineWidth=n;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();}
 function poly(pts,col){c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
 function text(s,x,y,n,col,align="left",max=1000){c.fillStyle=col;c.textAlign=align;c.font="600 "+n+"px 'Segoe UI', sans-serif";c.fillText(s,x,y,max);}
 return {c,rect,dot,ring,line,poly,text,w,h};
}
function monitor(p,x,y,s,col,time){
 const {c,rect,dot,line}=p;c.save();c.translate(x,y);c.scale(s,s);
 rect(-34,-26,68,47,"#526a7f",5);rect(-30,-22,60,38,"#1c334b",3);rect(-6,20,12,6,"#637c88");rect(-18,26,36,4,"#829da5",2);
 for(let k=0;k<3;k++)rect(-23,-13+k*8,18+6*k,3,col);dot(24,10,2,Math.sin(time*2)>-.35?col:"#4e6878");line(-29,16,29,16,"#b9cdd1");c.restore();
}
function page(p,x,y,s,col,mark=""){const {c,rect,poly,text}=p;c.save();c.translate(x,y);c.scale(s,s);poly([[-15,-20],[6,-20],[17,-9],[17,21],[-15,21]],col);poly([[6,-20],[6,-9],[17,-9]],"#aac2c7");for(let i=0;i<3;i++)rect(-9,-4+i*5,19-i*3,2,"#557082");if(mark)text(mark,2,17,11,"#345067","center");c.restore();}
function battery(p,x,y,v,col){p.rect(x,y,52,13,"#405366",3);p.rect(x+51,y+4,3,5,"#627889");p.rect(x+3,y+3,46*v,7,col,2);}
function heart(p,x,y,w,t,col,gap=false){const {c}=p;c.beginPath();for(let dx=0;dx<=w;dx+=1.5){const u=((dx/w*3-t*.52)%1+1)%1;let a=(u>.38&&u<.46?-(u-.38)*155:u>=.46&&u<.54?-13+((u-.46)*220):u>=.54&&u<.65?5-(u-.54)*45:0);if(gap&&dx>w*.34&&dx<w*.72)a=0;let yy=y+a;dx?c.lineTo(x+dx,yy):c.moveTo(x+dx,yy);}c.strokeStyle=col;c.lineWidth=2.4;c.stroke();}
function coverArt(cv,t){
 const P=studio(cv,690,440),{c,rect,dot,ring,line,poly,text}=P;
 const sun=c.createRadialGradient(376,210,20,380,206,233);sun.addColorStop(0,"#a5dbfd");sun.addColorStop(.66,"#7fb4fa");sun.addColorStop(1,"#72a6fb00");dot(392,207,228,sun);
 for(let k=0;k<5;k++){ring(402,216,150+k*19,"#d4e6fb55",1.1,2.9,5.9);}
 c.save();c.translate(365,361);c.scale(1,.11);dot(0,0,249,"#244b8590");c.restore();
 c.save();c.translate(72,35+Math.sin(t*.65)*2.7);c.transform(1,.055,-.055,.99,0,0);
 // Brushed metal screen, webcam and glass.
 rect(70,11,408,266,"#7e96ab",13);rect(73,13,403,260,"#243b50",12);rect(82,23,385,235,"#244e90",5);
 c.save();c.beginPath();c.roundRect(82,23,385,235,5);c.clip();
 const bg=c.createLinearGradient(60,12,445,267);bg.addColorStop(0,"#1c53a9");bg.addColorStop(1,"#81c9f0");rect(82,23,385,235,bg);
 for(let k=0;k<5;k++){c.beginPath();c.moveTo(70,210+k*12);c.bezierCurveTo(157,95+k*10,202+Math.sin(t*.3)*12,300-k*8,315,135+k*8);c.bezierCurveTo(375,52+k*9,449,49+k*12,485,95+k*8);c.lineTo(485,270);c.lineTo(70,270);c.fillStyle=["#a7d5e8","#8fcbd8","#86c5bb","#73bfa2","#61a996"][k];c.fill();}
 rect(93,32,361,14,"#163c6e7d",3);text("Daydesk",99,42,8,"#e8f2ff");battery(P,410,33,.84,"#bfe4d2");
 rect(141,67,229,153,"#223a5350",7);rect(138,63,229,154,"#f7f8f3",7);rect(138,63,229,23,"#d9e9f3",7);
 dot(151,75,3,"#59758a");text("Device health   /   LT-204",162,78,9,"#33546b");text("Alex’s laptop",150,105,15,"#294057");
 rect(148,115,94,72,"#263d55",5);ring(175,148,17,"#435a70",4);ring(175,148,17,"#a5dfc1",4,-1.5,3.3+Math.sin(t)*.22);text("✓",175,155,18,"#b9e8cb","center");text("Active",199,150,10,"#e6eee4");text("Protection",159,179,8,"#c2ced7");
 rect(249,115,107,72,"#e3ece5",5);text("Sensor check-in",257,132,9,"#42634f");heart(P,257,154,90,t,"#50846c");text("Online",257,177,9,"#4e6d59");rect(150,196,199,6,"#dbe2dd",3);rect(150,196,100+Math.sin(t*.8)*30,6,"#7ba4d0",3);
 rect(220,238,108,15,"#f4f5e5b0",6);for(let k=0;k<6;k++)rect(226+k*17,241,10,9,["#4b76d6","#f3bb53","#498f8a","#d88975","#9c83c7","#577592"][k],2);c.restore();dot(275,18,2,"#8b9eb1");
 rect(93,271,356,6,"#243444",3);
 // Keyboard deck shown in perspective.
 poly([[71,277],[477,277],[519,334],[5,334]],"#d0d9df");poly([[5,334],[519,334],[509,341],[17,341]],"#899fae");poly([[82,281],[466,281],[490,315],[45,315]],"#a4b4c3");
 for(let r=0;r<4;r++){let yy=283+r*7;for(let k=0;k<15;k++){let x=85-r*6+k*(24+r*.7);poly([[x,yy],[x+20,yy],[x+21,yy+4],[x-1,yy+4]],"#415469");}}
 poly([[217,316],[309,316],[316,330],[211,330]],"#b9c7d2");dot(483,336,1.5,Math.sin(t*2)>0?"#a8f5d1":"#739592");c.restore();
 // Floating service tag ties the illustration to the real case.
 const by=327+Math.sin(t*.8+1)*3;rect(438,by,161,42,"#24426b30",9);rect(436,by-3,161,41,"#fff5d8",9);dot(452,by+16,5,"#3c816c");text("LT-204   /   Alex",465,by+21,15,"#294456");
}
function sceneArt(cv,chapter,task,beat,t,live,draft={}){
 const mobile=cv.clientWidth<440,W=mobile?480:660,H=216,P=studio(cv,W,H),{c,rect,dot,ring,line,poly,text}=P;
 const u=(t*.58)%1,col=workorders[chapter].color,L=W*.2,M=W*.5,R=W*.8;
 const sky=c.createLinearGradient(0,0,W,H);sky.addColorStop(0,"#172f49");sky.addColorStop(1,"#28465a");rect(0,0,W,H,sky);
 for(let x=9;x<W;x+=16)for(let y=10;y<H;y+=16)dot(x,y,.7,"#7293a14e");
 function caption(x,s){text(s,x,183,14,"#e2eae9","center",W*.32);}
 function moving(x,X,y,colour,rev=false){line(x,y,X,y,"#698290",2);let p=rev?1-u:u;for(let n=2;n>=0;n--)dot(x+(X-x)*p-n*4,y,4-n,colour);}
 function stage(x,n){ring(x,103,33+(n===beat?u*5:0),n===beat?col:"#68808c60",1.4);}
 function box(x,y,s,label,good){rect(x-s/2,y-19,s,37,good?"#325c54":"#45546a",5);text(label,x,y+5,14,good?"#c6f6d5":"#f2e7cd","center",s-8);}
 text(live?"DEVICE SESSION":"GUIDED REPLAY",15,21,11,"#b4d5de");text("LT-204",W-14,21,11,"#b4d5de","right");
 if(chapter===0){
  const labels=[["Asset tag","Inventory","LT-204"],["Assigned user","Owner lookup","Workplace IT"],["Role card","Job profile","Required tools"]][task];
  moving(L+30,M-30,100,col);moving(M+30,R-33,100,col);page(P,L,102,1.05,"#f4d497",task===0?"204":"ID");for(let k=0;k<3;k++)rect(M-32+k*4,77-k*4,54,43,["#798e9e","#91a5ab","#c8ded8"][k],4);line(M-11,94,M+14,94,"#527389",3);rect(M-26,81+u*36,56,2,"#6b91b4");
  monitor(P,R,105,.95,col,t);[L,M,R].forEach((x,n)=>{stage(x,n);caption(x,labels[n]);});
 }else if(chapter===1){
  rect(28,55,W*.59,93,"#112d3d",6);for(let x=36;x<W*.59;x+=18)line(x,63,x,137,"#324f5b");heart(P,40,100,W*.54,t,col,task===2);line(40+u*W*.53,65,40+u*W*.53,138,"#afe4bc75",1.5);
  const value=task===2?["08:50","…","09:02"][beat]:task===1?["Queued","R81","0 days"][beat]:["Running","6 days","Overdue"][beat];ring(W*.82,98,31,"#4b6874",6);ring(W*.82,98,31,col,6,-1.5,2.8+Math.sin(t)*.3);text(value,W*.82,103,15,"#f5f0d9","center");caption(W*.34,task===2?"Sensor check-ins":"Protection console");caption(W*.82,task===2?"Device clock":"Status field");
 }else if(chapter===2){
  const q=task===2?"B08":"A31";rect(L-38,79,75,55,"#88a8bc",4);poly([[L-36,80],[L,107],[L+36,80]],"#d2e3e6");line(L+40,111,R-42,111,"#68848e",2);
  const travel=beat===0?u*.42:beat===1?.42+u*.48:.94;page(P,L+40+(R-L-88)*travel,96+Math.sin(t*2)*2,.65,"#ffdab4",q);
  rect(R-37,66,74,73,"#8e9da7",8);rect(R-29,73,58,58,"#364e64",5);const shift=beat===2?0:7+Math.sin(t*2)*3;rect(R-28-shift,76,55,52,"#6c8498",5);ring(R-shift,101,11,"#dce2da",2);line(R-shift,101,R-shift+8*Math.cos(t*2),101+8*Math.sin(t*2),"#e7e5d5",2);dot(R+24,78,3,beat===2?"#b5f3c4":col);
  if(task===2)box(M,150,136,"08:14:00 · ran",false);caption(L,"Attachment "+q);caption(R,"Restricted vault");
 }else if(chapter===3&&task===0&&live){
 const s=draft.inspected;moving(L+44,M-43,89,col);moving(M+44,R-43,89,col);line(L+35,96,M-44,146,"#88a1b0",2);dot(L+35+(M-L-79)*u,96+50*u,4,"#aae0d0");
 [[L,89,"Desktop · 80"],[M,89,"Viewer · 410"],[R,89,"Helper · 612"],[M,146,"MeetRoom · 520"]].forEach(([x,y,label],k)=>{box(x,y,Math.min(W*.28,134),label,k===s);if(k===s)line(x-36,y+23,x-36+u*72,y+23,col,2);});
 caption(M,"Parent and child process records");
 }else if(chapter===3){
  const xs=[W*.17,W*.5,W*.82];moving(xs[0]+42,xs[1]-43,93,col);moving(xs[1]+42,xs[2]-42,93,col);line(xs[1],111,xs[1],145,"#678095");box(xs[1],150,110,task===0?"parent 410":task===1?"09:32:04":"settings audit",false);
  const labels=task===0?["Desktop · 80","Viewer · 410","Helper · 612"]:task===1?["09:32:01","09:32:04","09:32:07"]:["PID 612","Startup change","relay.example"];
  xs.forEach((x,k)=>{box(x,93,Math.min(129,W*.29),labels[k],k===beat);});caption(xs[0],task===0?"Grandparent":"Source");caption(xs[2],task===0?"Child process":"Observed event");
 }else if(chapter===4){
  monitor(P,L,107,1.13,col,t);
  const start=L+37, tests=draft.actions||[];
  for(let k=0;k<2;k++){
   const y=72+k*63, checked=live?tests.includes(k+1):beat>=k+1;
   const active=task===1?checked:beat===2||beat===k;
   const stop=task===1&&checked&&k===0;
   const ink=active?(k?col:"#efcc80"):"#728692";
   line(start,103,M,y,ink,2);line(M,y,R-52,y,ink,2);
   const end=stop?M:R-52,px=start+(end-start)*u;
   if(active)dot(px,px<M?103+(y-103)*(px-start)/(M-start):y,5,ink);
   else if(task===1)ring(M,y,4+u*4,"#a2b7c6",1);
   if(stop)rect(M-3,y-14,6,28,"#efa28d",2);
   const label=task===0?(k===0?["E-42 records","Incident lead","Decision requested"][beat]:"Call impact"):
    task===1?(checked?(k?"EDR available":"Work blocked"):(k?"EDR test pending":"Work test pending")):
    (k===0?["Recovery checks","Release REL-42","Work restored"][beat]:"EDR channel");
   box(R,y,Math.min(W*.31,159),label,active&&!stop);
   if(active)line(R-43,y+24,R-43+u*86,y+24,ink,2);
  }
  caption(L,"Alex’s laptop");caption(R,task===1?"Separate route tests":"Owner response");
 }else if(chapter===5){
  const controls=task===1?["Remote Desktop","Assist Bridge","Firewall"]:task===2?["Daily account","Install rights","IT approval"]:["Admin rights","Remote Desktop","Firewall"];
  controls.forEach((label,k)=>{const y=66+k*34;text(label,36,y+5,15,"#e5edf0");const bx=W*.55;rect(bx,y-9,W*.29,18,"#465d71",8);const v=task===0?[1,1,1][k]:task===1?(draft.switches||[live?1:beat===0?1:0,1,1])[k]:[beat===0?1:0,0,1][k];const xx=bx+8+(W*.29-16)*v;dot(xx,y,8,v?col:"#9aaaae");if(beat===k)ring(xx,y,11+u*3,"#f4ebc7");});caption(M,task===2?"Access profile":"Device settings");
 }else if(chapter===6){
  if(task===0){
   const status=["DV-12  ·  Advisory received","Installed match  ·  Browser 4.1","Update requested  ·  Target 4.2"][beat];
   box(M,48,Math.min(W*.6,252),status,beat>0);
   [["DayOS","12.6"],["Browser","4.1"],["MeetRoom","7.0"]].forEach(([app,version],k)=>{
    const x=[L,M,R][k];monitor(P,x,109,.78,k===1&&beat>0?col:"#8babb9",t);
    text(version,x,154,16,k===1&&beat>0?col:"#c1d3d9","center");caption(x,app);
   });
   if(beat===0){const x=L-30+u*(R-L+60);line(x,77,x,137,col,2);}
   else if(beat===1){ring(M,106,30+u*7,col,2);line(M+23,128,M+35,140,col,4);}
   else{line(M,66,M,84,col,2);dot(M,66+u*18,4,"#f5e4a1");}
  }else if(task===1){
   rect(32,68,W-64,74,"#233b4b",7);const band=W-96;
   rect(48,85,band*.53,35,"#ac7e70",4);rect(48+band*.68,85,band*.3,35,"#6b9d86",4);
   text("Customer call",48+band*.26,107,14,"#fff0df","center");text("CH-40",48+band*.83,107,14,"#eff9e9","center");
   const x=48+band*(beat===0?.05+u*.42:.71+u*.21);
   line(x,123,x,136,col,2);dot(x,123,3,col);
   if(beat===2)box(M,43,170,"Alex notified",true);
   caption(L,"10:30");caption(R,"11:30–11:50");
  }else{
   moving(L+30,M-35,100,col);moving(M+35,R-30,100,col);
   page(P,L,100,1.1,col,"P2");monitor(P,M,103,1,col,t);page(P,R,100,1.1,"#c6ddca","IT");
   [L,M,R].forEach((x,n)=>stage(x,n));caption(L,"Pilot workflow");caption(M,"Recovery copy");caption(R,"Rollback owner");
  }
 }else if(chapter===7){
  const labs=task===0?["OS profile","Work apps","LAB-04"]:task===1?["Install","Sign in","Save record"]:["C8 bundle","Retest save","Release"];
  [L,M,R].forEach((x,k)=>{if(k<2)moving(x+32,x+(R-L)/2-32,100,col);const fail=task===1&&k===2&&beat>=2;rect(x-28,74,56,52,k<=beat?(fail?"#925a57":"#437666"):"#3b5062",8);if(k<=beat){text(fail?"×":"✓",x,110,31,"#fff4e1","center");if(k===beat)ring(x,100,34+u*4,fail?"#ffc0a9":col);}else{dot(x,99,4,"#90a6ae");}caption(x,labs[k]);});
 }else{
  const cards=task===2?["VR-40","E-42","Service note"]:["Installed","Running","Workflow"];
  [L,M,R].forEach((x,k)=>{const label=task===2?["Verified","Lead owns","Hand back"][k]:k===0?"4.2":k===1?(task===0?"4.1":beat===0?"Starting":"4.2"):(task===1&&beat===2?"Save OK":"Pending");rect(x-W*.124,64,W*.248,76,"#375267",6);rect(x-W*.124,64,W*.248,5,k===beat?col:"#849caa",2);text(label,x,108,mobile?19:22,"#fff2cf","center",W*.22);if(k===beat)rect(x-W*.104,126,W*.208*u,3,col,1);caption(x,cards[k]);});
 }
}
