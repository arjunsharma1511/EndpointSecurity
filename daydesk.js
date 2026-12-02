"use strict";
const $=id=>document.getElementById(id),esc=s=>String(s??"").replace(/[<>&"']/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"}[c]));
const key="daydesk-endpoint-shift-v1",prefs=matchMedia("(prefers-reduced-motion: reduce)");
const steps=workorders.flatMap((o,i)=>o.tasks.map((task,j)=>({o,i,j,task}))),limit=steps.length;
function fresh(){return {done:0,drafts:{},motion:!prefs.matches};}
function read(){try{const v=JSON.parse(localStorage.getItem(key));if(v&&Number.isInteger(v.done)&&v.done>=0&&v.done<=limit&&v.drafts&&typeof v.drafts==="object")return {...fresh(),...v};}catch{}return fresh();}
const state=read(),entry=()=>steps[pos],draft=()=>state.drafts[pos] ||= {},signed=()=>pos<state.done;
let view="home",pos=0,beat=0,age=0,time=0,moving=true,raf=0,previous=0;
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{$("storage").textContent="Progress is available in this tab. Browser storage is unavailable.";}}
const orders=workorders.map((_,i)=>steps.findIndex(x=>x.i===i));
function dashboard(){
 view="home";$("landing").hidden=false;$("workspace").hidden=$("finish").hidden=true;
 $("progress").textContent=Math.floor(state.done/3)+" of "+workorders.length+" work orders filed";$("start").textContent=state.done===limit?"Open completed shift":state.done||Object.keys(state.drafts).length?"Resume my shift":"Open the first work order";
 $("queue").innerHTML=workorders.map((o,i)=>{let start=orders[i],open=state.done>=start,done=state.done>=start+o.tasks.length;return '<button class="queuecard" data-order="'+i+'" '+(open?"":"disabled")+'><span class="appmark icon-'+o.icon+'" style="--tint:'+o.color+'">'+icon(o.icon)+'</span><small>'+esc(o.app)+'</small><strong>'+esc(o.name)+'</strong><span>'+esc(o.summary)+'</span><b>'+(done?"Filed":open?"Ready":"Locked")+'</b></button>';}).join("");
 window.scrollTo(0,0);refresh();
}
function icon(type){return {devices:"▣",pulse:"∿",vault:"▦",tree:"⑂",network:"⇄",sliders:"≡",calendar:"▤",pilot:"◇",verify:"✓"}[type];}
function finish(){view="finish";$("landing").hidden=$("workspace").hidden=true;$("finish").hidden=false;refresh();$("name").focus();}
function navigate(n){
 pos=Math.max(0,Math.min(n,state.done,limit-1));view="desk";$("landing").hidden=$("finish").hidden=true;$("workspace").hidden=false;
 const {o,i,j,task:q}=entry(),d=draft();$("chapter").textContent="Work order "+(i+1)+" · "+o.name;$("title").textContent=q.title;$("position").textContent="Task "+(j+1)+" of "+o.tasks.length;
 $("back").hidden=pos===0;$("lesson").textContent=q.lesson;$("example").textContent=q.example;$("goal").textContent=q.job;
 $("marks").innerHTML=o.tasks.map((_,k)=>'<span class="'+(k<j||signed()?"filed":k===j?"current":"")+'"></span>').join("");
 $("app").textContent=o.app;$("appicon").textContent=icon(o.icon);$("appicon").style.background=o.color;
 $("source").textContent=q.source;$("lines").innerHTML=q.lines.map(s=>'<li>'+esc(s)+'</li>').join("");
 $("hint").textContent=q.hint;$("hint-box").open=false;$("message").textContent="";$("message").className="";
 beat=0;time=0;age=0;moving=state.motion;paintShell();
 if(d.open&&q.control.kind==="bench"&&d.actions?.length){beat=benchBeat(d.actions.at(-1));moving=false;}
 updateFilm();refresh();$("title").focus({preventScroll:true});window.scrollTo(0,0);
}
function benchBeat(k){return Math.round(k*2/(entry().task.control.settings.length-1));}
function paintShell(){
 const d=draft(),open=!!d.open||signed();$("open").hidden=open;$("intro").hidden=open;$("job").hidden=!open;
 $("mode").textContent=open?(signed()?"Filed receipt":"Device session"):"Worked example";
 $("check").hidden=signed();$("check").textContent=entry().task.control.kind==="policy"?"Apply CH-26 and file":"File result";$("next").hidden=!signed();
 $("next").textContent=pos===limit-1?"Finish shift":entry().j===2?"Next work order":"Next task";
 if(open)controls();if(signed())feedback(entry().task.receipt,true);
}
function formFields(c,d,lock){return c.fields.map(([label,choices],i)=>'<label class="field">'+esc(label)+'<select data-field="'+i+'" '+(lock?"disabled":"")+'><option value="">Choose a value…</option>'+choices.map((v,k)=>'<option value="'+k+'" '+(d.fields?.[i]===k?"selected":"")+'>'+esc(v)+'</option>').join("")+'</select></label>').join("");}
function policyPreview(d){
 const [remote,bridge,wall]=d.switches||[true,true,true];
 return (remote?"Remote Desktop still available":"Remote Desktop unavailable")+" · "+(bridge?"attended support passes":"attended support fails")+" · firewall "+(wall?"on":"off");
}
function controls(){
 const {task:q}=entry(),c=q.control,d=draft(),lock=signed();let html="";
 if(c.kind==="form")html=formFields(c,d,lock);
 if(c.kind==="number")html='<label class="field">'+esc(c.label)+' ('+esc(c.unit)+')<input id="number" type="number" inputmode="numeric" min="0" step="1" value="'+esc(d.value)+'" '+(lock?'readonly':'')+'></label>';
 if(["row","pair","sequence"].includes(c.kind)){
 const selected=d.selection||[];html='<div class="controltitle">'+({row:"Select one record",pair:"Pin two records",sequence:"Build the event timeline"}[c.kind])+'</div><div class="options">'+c.items.map((s,k)=>{const idx=selected.indexOf(k);return '<button data-pick="'+k+'" aria-pressed="'+(idx>=0)+'" '+(lock?'disabled':'')+'><i>'+(idx<0?(c.kind==="row"?"○":"·"):c.kind==="sequence"?idx+1:"✓")+'</i><span>'+esc(s)+'</span></button>';}).join("")+'</div>';
 if(c.kind==="sequence")html+='<small class="muted">Select a numbered event again to remove it from the timeline.</small>';
 }
 if(c.kind==="bench"){
 const acts=d.actions||[];html='<div class="controltitle">Device actions</div><div class="benchkeys">'+c.settings.map((s,i)=>'<button data-run="'+i+'" '+(lock?"disabled":"")+'><i>'+(acts.includes(i)?"✓":i+1)+'</i>'+esc(s)+'</button>').join("")+'</div><div class="ledger"><b>Action receipts</b>'+(acts.length?acts.map(i=>'<p><span>✓</span>'+esc(c.results[i])+'</p>').join(""):'<p>Waiting for your first device action.</p>')+'</div>';
 }
 if(c.kind==="inspect"){
 const selected=d.inspected;
 html='<div class="controltitle">Record inspector</div><div class="inspect-list">'+c.items.map(([name,id],i)=>'<button data-inspect="'+i+'" aria-pressed="'+(selected===i)+'" '+(lock?"disabled":"")+'><b>'+esc(name)+'</b><small>'+esc(id)+'</small></button>').join("")+'</div><div class="inspector"><small>Selected record</small><p>'+esc(selected===undefined?"Choose a record to inspect.":c.items[selected][2])+'</p><button id="attach" '+(lock||selected===undefined?"disabled":"")+'>'+esc(c.label)+'</button></div><p class="pin-status">'+(d.attached===undefined?"No record attached.":"Attached · "+esc(c.items[d.attached][0])+" · "+esc(c.items[d.attached][1]))+'</p>';
 }
 if(c.kind==="policy"){
 const values=d.switches||[true,true,true];
 html='<div class="controltitle">Configuration preview</div><button id="dependency">Read dependency card</button>'+(d.dependency?'<p class="dep-card">'+esc(c.source)+'</p>':'')+
 '<div class="switches">'+c.labels.map((label,i)=>'<button role="switch" data-switch="'+i+'" aria-checked="'+values[i]+'" '+(lock?"disabled":"")+'><span>'+esc(label)+'</span><i></i><b>'+(values[i]?"On":"Off")+'</b></button>').join("")+'</div><button id="test-config" '+(lock?"disabled":"")+'>Test proposed settings</button><div class="ledger"><b>Policy test</b><p>'+esc(d.testResult||"Waiting for a test of the proposed settings.")+'</p></div>';
 }
 if(pos===limit-1)html+='<label class="field">Your handover to the next technician<textarea id="note" rows="3" maxlength="1200" '+(lock?"readonly":"")+'>'+esc(d.note)+'</textarea><small>Write at least eight words. Include the device and the result you verified. Your instructor reviews the meaning.</small></label>';
 $("controls").innerHTML=html;
}
function feedback(txt,good=false){$("message").className=good?"success":"retry";$("message").textContent=txt;}
function answer(k){
 const c=entry().task.control,d=draft(),sel=d.selection||[];
 if(c.kind==="row")d.selection=[k];else if(sel.includes(k))d.selection=sel.filter(v=>v!==k);
 else if(c.kind==="pair"&&sel.length>=2){feedback("Two records are pinned. Select one again to release it before adding another.");return;}else d.selection=[...sel,k];
 save();$("message").textContent="";controls();$("controls").querySelector('[data-pick="'+k+'"]').focus({preventScroll:true});
}
function simulate(k){
 const c=entry().task.control,d=draft(),actions=d.actions||[];const depends=entry().i===4?(k===0?[]:[0]):Array.from({length:k},(_,i)=>i);
 const missing=depends.find(i=>!actions.includes(i));
 if(missing!==undefined){feedback("The console needs an earlier step. Choose “"+c.settings[missing]+"” first. "+entry().task.hint);return;}
 if(!actions.includes(k))d.actions=[...actions,k];save();beat=benchBeat(k);moving=false;time=0;age=0;controls();updateFilm();refresh();
 feedback(c.results[k],true);$("controls").querySelector('[data-run="'+k+'"]').focus({preventScroll:true});
}
function validate(){
 const q=entry().task,c=q.control,d=draft(),sel=d.selection||[];
 switch(c.kind){
 case "inspect":if(c.inspect.some(v=>!(d.seen||[]).includes(v)))return "Inspect Preview Helper and read its parent PID before attaching a parent.";if(d.attached!==c.key)return "Open the supporting record and attach it. "+q.hint;break;
 case "policy":if(!d.dependency)return "Open the dependency card before approving a change.";if(!d.testResult)return "Run the test on your current settings first.";if((d.switches||[true,true,true]).some((v,i)=>v!==c.expected[i]))return "The preview is outside CH-26. Restore required support and firewall settings, disable Remote Desktop and test again.";break;
 case "row":if(sel.length!==1||sel[0]!==c.key)return q.hint;break;
 case "pair":if(sel.length!==2||!c.key.every(v=>sel.includes(v)))return q.hint;break;
 case "sequence":if(sel.join()!==c.key.join())return q.hint;break;
 case "form":{const bad=c.fields.findIndex((f,i)=>d.fields?.[i]!==f[2]);if(bad>=0)return "Recheck “"+c.fields[bad][0]+"”. "+q.hint;break;}
 case "number":if(String(d.value??"").trim()===""||Number(d.value)!==Number(c.key))return q.hint;break;
 case "bench":{const pending=c.required.find(v=>!(d.actions||[]).includes(v));if(pending!==undefined)return "One device result is still missing. "+q.hint;break;}
 }
 if(pos===limit-1&&(d.note||"").trim().split(/\s+/).length<8)return "Add a handover sentence of at least eight words naming the device and a verified result.";
 return "";
}
function check(){if(signed()||!draft().open)return;const problem=validate();if(problem){feedback(problem);return;}
 state.done++;save();beat=2;moving=false;time=0;age=0;paintShell();updateFilm();refresh();$("next").focus({preventScroll:true});}
function updateFilm(){
 if(view!=="desk")return;const q=entry().task,live=liveBench();$("frame").textContent=live?"Device view":"Frame "+(beat+1)+" / 3";
 const d=draft(),acted=d.actions||[];let line=q.frames[beat];
 if(live){if(q.control.kind==="bench")line=acted.length?q.control.results[acted.at(-1)]:"Ready. Run a device action below to see its result.";
 else if(q.control.kind==="policy")line=d.testResult||"Proposed settings · use the switches and test before applying.";
 else line=d.inspected===undefined?"Open a record to inspect it.":q.control.items[d.inspected].slice(0,2).join(" · ");}$("caption").textContent=line;
 $("screen").setAttribute("aria-label",q.title+" · "+line);$("dots").textContent=live?"":("● ".repeat(beat+1)+"○ ".repeat(2-beat)).trim();$("play").textContent=live?"Watch example":!state.motion?"Step example":moving?"Pause example":"Play example";
 $("return-live").hidden=!(d.open&&watching&&["bench","policy","inspect"].includes(q.control.kind));
 $("prevframe").disabled=live||beat===0;$("nextframe").disabled=live||beat===2;
}
let watching=false;
function liveBench(){return view==="desk"&&["bench","policy","inspect"].includes(entry().task.control.kind)&&draft().open&&!watching;}
function draw(){if(view==="home")coverArt($("hero"),time);if(view==="desk"){
 if(liveBench()&&entry().task.control.kind==="bench"&&!(draft().actions||[]).length){
  const p=studio($("screen"),560,216);p.rect(0,0,560,216,"#19354a");for(let x=12;x<560;x+=16)for(let y=10;y<216;y+=16)p.dot(x,y,.75,"#66849664");
  monitor(p,280,92,1.4,entry().o.color,time);p.text("LT-204 · Device actions ready",280,166,18,"#e8f5e8","center");
 }else sceneArt($("screen"),entry().i,entry().j,beat,time,liveBench(),liveBench()?draft():{});}}
function tick(now){const dt=previous?Math.min(.1,(now-previous)/1000):0;previous=now;time+=dt;
 if(view==="desk"&&moving&&!liveBench()){age+=dt;if(age>=4.2){age=0;beat=(beat+1)%3;updateFilm();}}
 draw();if(view==="home"||moving||liveBench())raf=requestAnimationFrame(tick);}
function refresh(){cancelAnimationFrame(raf);previous=0;document.documentElement.classList.toggle("still",!state.motion);$("motion").textContent=state.motion?"Pause motion":"Enable motion";$("motion").setAttribute("aria-pressed",String(!state.motion));draw();if(state.motion&&!document.hidden&&(view==="home"||(view==="desk"&&(moving||liveBench()))))raf=requestAnimationFrame(tick);}
function jump(f){beat=Math.max(0,Math.min(2,f));moving=false;time=.65;age=0;updateFilm();refresh();}
$("open").onclick=()=>{draft().open=true;watching=false;save();paintShell();beat=0;age=0;updateFilm();refresh();$("source").focus({preventScroll:true});$("job").scrollIntoView({block:"nearest"});};
function directAction(b){
 const d=draft(),c=entry().task.control;
 if(b.dataset.inspect!==undefined){watching=false;const k=+b.dataset.inspect;d.inspected=k;d.seen=[...new Set([...(d.seen||[]),k])];beat=entry().i===2?k:[0,1,2,0][k];moving=false;age=0;}
 else if(b.id==="attach"){d.attached=d.inspected;}
 else if(b.id==="dependency"){watching=false;d.dependency=true;}
 else if(b.dataset.switch!==undefined){watching=false;const v=d.switches||=[true,true,true];v[+b.dataset.switch]=!v[+b.dataset.switch];d.testResult="";beat=1;moving=false;}
 else if(b.id==="test-config"){watching=false;d.testResult=policyPreview(d);beat=2;moving=false;}
 else return false;
 const focus=b.id?"#"+b.id:b.dataset.inspect!==undefined?'[data-inspect="'+b.dataset.inspect+'"]':'[data-switch="'+b.dataset.switch+'"]';
 save();controls();$("controls").querySelector(focus)?.focus({preventScroll:true});$("message").textContent="";updateFilm();refresh();return true;
}
$("controls").onclick=e=>{const b=e.target.closest("button");if(!b||signed())return;if(directAction(b))return;if(b.dataset.pick!==undefined)answer(Number(b.dataset.pick));else if(b.dataset.run!==undefined){watching=false;simulate(Number(b.dataset.run));}};
$("controls").onchange=e=>{if(signed()||e.target.dataset.field===undefined)return;const d=draft();(d.fields||=[])[Number(e.target.dataset.field)]=e.target.value===""?null:Number(e.target.value);save();$("message").textContent="";};
$("controls").oninput=e=>{if(signed())return;if(e.target.id==="number")draft().value=e.target.value;if(e.target.id==="note")draft().note=e.target.value;save();};
$("prevframe").onclick=()=>jump(beat-1);$("nextframe").onclick=()=>jump(beat+1);$("play").onclick=()=>{if(liveBench()){watching=true;beat=0;moving=state.motion;age=0;}else if(!state.motion){jump((beat+1)%3);return;}else{moving=!moving;age=0;}updateFilm();refresh();};
$("return-live").onclick=()=>{
 const d=draft(),kind=entry().task.control.kind;
 watching=false;moving=false;age=0;time=0;
 if(kind==="bench")beat=d.actions?.length?benchBeat(d.actions.at(-1)):0;
 else if(kind==="inspect")beat=d.inspected===undefined?0:entry().i===2?d.inspected:[0,1,2,0][d.inspected];
 else beat=d.testResult?2:0;
 updateFilm();refresh();$("play").focus();
};
function motion(v){state.motion=v;moving=v;save();updateFilm();refresh();}
$("motion").onclick=()=>motion(!state.motion);prefs.addEventListener("change",e=>motion(e.matches===false));document.addEventListener("visibilitychange",refresh);window.addEventListener("resize",refresh);
$("expand").onclick=()=>{const on=document.querySelector(".worklayout").classList.toggle("expanded");$("expand").textContent=on?"Compact":"Expand";$("expand").setAttribute("aria-pressed",String(on));refresh();};
function go(n){watching=false;navigate(n);}
$("start").onclick=()=>state.done===limit?finish():go(state.done);$("home").onclick=$("map").onclick=dashboard;$("back").onclick=()=>go(pos-1);$("check").onclick=check;
$("next").onclick=()=>pos===limit-1?finish():go(pos+1);$("queue").onclick=e=>{const b=e.target.closest("button[data-order]");if(b&&!b.disabled){let n=orders[Number(b.dataset.order)];go(state.done>=n+3?n:state.done);}};
$("glossary").onclick=()=>$("guide").showModal();$("close").onclick=()=>$("guide").close();
function exportReport(){
 let lines=["DAYDESK · WORKPLACE IT","Service handover for Alex · company laptop LT-204"];steps.forEach(({i,j,o,task:q},n)=>{if(j===0)lines.push("\nWORK ORDER "+(i+1)+" · "+o.name);lines.push(q.source,q.receipt);
 if(q.control.kind==="inspect")lines.push("  Attached: "+q.control.items[state.drafts[n].attached].slice(0,2).join(" · "));if(q.control.kind==="policy")lines.push("  Configuration test: "+state.drafts[n].testResult);
 if(q.control.kind==="bench")for(const k of state.drafts[n].actions)lines.push("  "+q.control.results[k]);});lines.push("\nTechnician note: "+state.drafts[limit-1].note);return lines.join("\n");
}
function download(blob,name){const a=document.createElement("a"),u=URL.createObjectURL(blob);a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1200);}
$("report").onclick=()=>{if(state.done===limit)download(new Blob([exportReport()],{type:"text/plain;charset=utf-8"}),"Daydesk-Service-Report.txt");};
$("cert").onclick=()=>{if(state.done!==limit)return;const name=$("name").value.trim();if(!name){$("issued").textContent="Enter the name you want on your certificate.";$("name").focus();return;}
 const cv=document.createElement("canvas");cv.width=1500;cv.height=975;const c=cv.getContext("2d");c.fillStyle="#f7f7ed";c.fillRect(0,0,1500,975);c.fillStyle="#2262a8";c.fillRect(34,34,1432,290);c.drawImage($("hero"),710,43,590,275);c.fillStyle="#ffe98e";c.font="bold 58px Georgia";c.fillText("Daydesk",115,195);
 const print=(txt,y,font,col)=>{c.textAlign="center";c.fillStyle=col;c.font=font;c.fillText(txt,750,y,1300);};print("CERTIFICATE OF COMPLETION",405,"bold 28px monospace","#45657a");print("Endpoint Security Lab",511,"bold 70px Georgia","#1f3d53");print(name,645,"italic 77px Georgia","#235ca0");print("Device inventory, protection, investigation, hardening and verified patching",754,"30px sans-serif","#344c57");print("Nine work orders filed   ·   "+new Date().toLocaleDateString(),865,"24px monospace","#527080");
 cv.toBlob(b=>{if(b){download(b,"Daydesk-Endpoint-Certificate.png");$("issued").textContent="Certificate download started.";}},"image/png");};
dashboard();
