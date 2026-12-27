"use strict";
const $=id=>document.getElementById(id), svgNS="http://www.w3.org/2000/svg";
const names={W:"W · 江南大道西",E:"E · 江阴方向",S:"S · 通江路南 / 主城",T:"T · 七圩长江隧道 / 泰兴",N:"N · 滨江核心支线",GW:"G-W · 西地面街网",GE:"G-E · 东地面街网",GS:"G-S · 南地面街网",GN:"G-N · 滨江核心地面"};
const short={W:"西",E:"东",S:"南",T:"隧道",N:"核心",GW:"西地面",GE:"东地面",GS:"南地面",GN:"核心地面"};
const colors={main:"#1c7169",cd:"#b66e24",mainNS:"#45638f",trench:"#45638f",tunnel:"#355f9a",north:"#45638f",cdNS:"#e3a347",loop:"#ad5063",right:"#528e74",ground:"#7355a4",context:"#6e9a90",surface:"#fcfdf7"};
const widths={main:24,cd:20,mainNS:23,trench:23,tunnel:20,north:20,cdNS:18,loop:16,right:16,ground:14,context:27,surface:23};
const types={main:"江南大道快速主线",cd:"东西向集散",mainNS:"通江路快速主线",trench:"通江—隧道下沉主线",tunnel:"跨江隧道",north:"滨江支线",cdNS:"纵向集散",loop:"环形左转",right:"右转",ground:"地面进出",context:"区域快速方向",surface:"地面街道"};
const map=$("map"),base=$("base"),plan=$("plan"),route=$("route"),labels=$("labels");
const initial={x:-3650,y:-2580,w:5940,h:5180};let vb={...initial},data,selected="";
function node(parent,tag,attrs={},txt=""){const el=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);if(txt)el.textContent=txt;parent.appendChild(el);return el}
function path(p,d,attrs={}){return node(p,"path",{d,...attrs})}
function group(parent,id){return node(parent,"g",{id})}
function bpath(parent,k,style){if(data.base[k])path(parent,data.base[k],{class:"base",...style})}
function setView(v){vb={...v};map.setAttribute("viewBox",[vb.x,vb.y,vb.w,vb.h].join(" "))}
function zoom(f){const n=Math.max(1400,Math.min(9200,vb.w*f)),ratio=n/vb.w,h=vb.h*ratio;setView({x:vb.x+(vb.w-n)/2,y:vb.y+(vb.h-h)/2,w:n,h})}
function label(txt,x,y,cls="",anchor="start"){node(labels,"text",{x,y:-y,class:"maplabel "+cls+" outline","text-anchor":anchor},txt);return node(labels,"text",{x,y:-y,class:"maplabel "+cls,"text-anchor":anchor},txt)}
function dot(x,y,caption,sub,dx=0,dy=0,isGround=false){node(labels,"circle",{cx:x,cy:-y,r:isGround?27:34,fill:isGround?"#7355a4":"#173f40",stroke:"#fff","stroke-width":8});if(dx||dy)node(labels,"path",{d:"M"+x+","+(-y)+"L"+(x+dx)+","+(-y-dy),stroke:isGround?"#7355a4":"#315e58","stroke-width":"5",fill:"none","stroke-dasharray":"12 8"});label(caption,x+dx,y+dy,"","middle");if(sub)label(sub,x+dx,y+dy-78,"small","middle")}
function drawBase(){
 const osm=group(base,"osm-base");
 bpath(osm,"landuse",{fill:"#e0e2d8",stroke:"#d0d5cd","stroke-width":2});
 bpath(osm,"buildings",{fill:"#d1d3cc",stroke:"none"});
 const e=group(base,"E-layer");
 const palette={R:"#e9d49e",M:"#ecc1a8",B:"#c3bed8",P:"#d9cce6",K:"#cbd1d1",W:"#d3b6d9",F:"#b6ddc4",G:"#badcc3",E:"#9cc7ad",C:"#e9ae93",A:"#a9cbd8",X:"#d6c8b0",J:"#e8b8a9",T:"#e7e6dc"};
 for(const [k,col] of Object.entries(palette))bpath(e,"E_"+k,{fill:col,stroke:"#f9faf1","stroke-width":3,opacity:".68"});
 bpath(e,"E_water",{fill:"#b0d7df",stroke:"#c2e3e5","stroke-width":6,opacity:".9"});
 bpath(e,"E_street",{fill:"none",stroke:"#f9fbf5","stroke-width":17});
 const water=group(base,"water");bpath(water,"water",{fill:"#acd3db",stroke:"#e5f2ef","stroke-width":3});bpath(water,"waterway",{fill:"none",stroke:"#8dc6d1","stroke-width":7});
 const existing=group(base,"existing-layer");bpath(existing,"existingMinor",{fill:"none",stroke:"#a6ada5","stroke-width":5,opacity:".54"});bpath(existing,"existingMajor",{fill:"none",stroke:"#818e87","stroke-width":9,opacity:".7"});bpath(existing,"existingKey",{fill:"none",stroke:"#687b75","stroke-width":10,"stroke-dasharray":"16 10",opacity:".9"});
 const old=group(base,"old-layer");old.style.display="none";bpath(old,"E_reserve",{fill:"url(#hatch)",stroke:"#c87763","stroke-width":6});bpath(old,"E_avenue",{fill:"none",stroke:"#9b7c64","stroke-width":13,"stroke-dasharray":"30 14"});bpath(old,"E_old_branch",{fill:"none",stroke:"#9b7c64","stroke-width":15,"stroke-dasharray":"30 14"});
 const risk=group(base,"risk-layer");risk.style.display="none";bpath(risk,"E_risk",{fill:"url(#hatch)",stroke:"#a65139","stroke-width":7});
}
function paintRoad(parent,r,highlight=false){
 let w=widths[r.type]||17;if(r.type==="cd"&&r.lanes===4)w+=10;if(r.type==="cdNS"&&r.lanes===3)w+=5;
 const stroke=highlight?"#0867c9":colors[r.type];const road=group(parent,highlight?"hi-"+r.id:"r-"+r.id);road.dataset.type=r.type;
 if(r.type==="surface"){path(road,r.d,{class:"road",stroke:"#aab9ab","stroke-width":w+5});path(road,r.d,{class:"road",stroke:colors.surface,"stroke-width":w});return}
 path(road,r.d,{class:"road",stroke:highlight?"#fff":"#fdfdf5","stroke-width":w+(highlight?17:8),"stroke-dasharray":r.type==="tunnel"?"36 19":""});
 path(road,r.d,{class:"road",stroke,"stroke-width":w+(highlight?7:0),"stroke-dasharray":r.type==="tunnel"?"36 19":""});
 if(r.arrow){
  let [x,y,angle]=r.arrow;let arrow=node(road,"g",{transform:"translate("+x+" "+y+") rotate("+angle+")",class:"arrow"});
  path(arrow,"M -12,-7 L 11,0 L -12,7 z",{fill:"#fff",stroke:highlight?"#0867c9":stroke,"stroke-width":2});
 }
 if(!highlight){const t=node(road,"title");t.textContent=r.desc+" · "+types[r.type]+" · "+r.lanes+" 车道 · "+r.length+" m";}
}
function drawPlan(){
 // Layer order: at-grade network, lower longitudinal carriages, upper transverse carriages,
 // then connecting ramps. Diagram does not assert every vertical section.
 const order={surface:0,context:1,mainNS:2,north:2,trench:2,tunnel:2,cdNS:3,main:4,cd:5,loop:6,right:7,ground:8};
 for(const r of [...data.segments].sort((a,b)=>order[a.type]-order[b.type]))paintRoad(plan,r);
}
function drawLabels(){
 label("长 江",350,2180,"river","middle");
 label("滨江公共岸线", -1870,1860,"bg","middle");
 label("商务核心 / 城市中轴", -2200,700,"bg","middle");
 label("南部商业商务街区", -1480,-1060,"bg","middle");
 label("东部科创及产业服务",680,-820,"bg","middle");
 label("现状 G346 / 沪安线",-2450,463,"bg","middle");
 label("现状通江北路",610,-2150,"bg","start");
 label("W · S39 / 江南大道西",-3130,-125,"","middle");
 label("龙江路互通（E）",-3388,165,"small","middle");
 node(labels,"circle",{cx:-3389,cy:0,r:25,fill:"#6e9a90",stroke:"#fff","stroke-width":8});
 label("E · 江阴方向",1760,-480,"","middle");
 label("S · 常州主城",540,-2535,"","middle");
 label("T · 七圩 / 泰兴",400,2450,"","middle");
 label("N · 滨江核心", -1390,1730,"","middle");
 dot(-1400,0,"A 滨江互通","西侧三向节点",-470,-510);
 dot(0,0,"B 跨江枢纽","东侧四向节点",680,335);
 dot(-2070,0,"G-W","西地面门户",-50,270,true);
 dot(1110,-183,"G-E","东地面门户",330,240,true);
 dot(364,-1800,"G-S","商务门户大道",-750,-170,true);
 dot(-1390,1470,"G-N","北端落地",-440,75,true);
 // Tunnel transition and waterline markers. Position on actual planned corridor estimated from path.
 const t0=data.segments.find(r=>r.id==="T1:1100-1674");
 node(labels,"circle",{cx:83,cy:-1100,r:24,fill:"#355f9a",stroke:"#fff","stroke-width":7});
 label("洞口控制（假设）",180,1100,"small");
 node(labels,"circle",{cx:188,cy:-1674,r:22,fill:"#355f9a",stroke:"#fff","stroke-width":6});
 label("OSM 岸线交点",260,1695,"small");
 // Draw actual north and scale in local metric units.
 const g=node(labels,"g",{transform:"translate(-3490 -2350)"});path(g,"M0,120 L-28,-30 L30,28 L0,6 Z",{fill:"#183e3d",stroke:"#fff","stroke-width":4});node(g,"text",{x:-38,y:-55,class:"maplabel small"},"真北");
 const sc=node(labels,"g",{transform:"translate(-3500 2350)"});
 path(sc,"M0,0H500M0,-18V18M250,-12V12M500,-18V18",{stroke:"#294d48","stroke-width":11,fill:"none"});
 node(sc,"text",{x:0,y:-30,class:"maplabel small"},"0");node(sc,"text",{x:250,y:-30,class:"maplabel small","text-anchor":"middle"},"250");node(sc,"text",{x:500,y:-30,class:"maplabel small","text-anchor":"end"},"500 m");
}
function setToggle(button,layer){$(button).addEventListener("click",()=>{const el=$(layer),on=el.style.display==="none";el.style.display=on?"":"none";$(button).classList.toggle("active",on)})}
function setRoute(a,b,scroll=false){
 if(!a||!b||a===b)return;const key=a+"-"+b,r=data.routes[key];selected=key;
 $("from").value=a;$("to").value=b;route.replaceChildren();
 for(const el of plan.children)el.classList.toggle("route-dim",true);
 if(!r){$("routeInfo").innerHTML="<strong>未建模</strong><p>本轮只检查快速路互转、及快速路与四处门户之间的连通；地面至地面路线不作承诺。</p>";return}
 const ids=new Set(r.paths);for(const id of ids){const seg=data.segments.find(s=>s.id===id);if(seg)paintRoad(route,seg,true)}
 const nodesText=r.paths.filter(x=>/^[AB]-[NESW]{2}$/.test(x)).map(x=>x[0]+" "+short[x[2]]+"向→"+short[x[3]]+"向");
 let note=r.paths.length?(nodesText.length?nodesText.join(" · "):"主线 / 独立集散或地面匝道直达"):"同一北端门户直接衔接，不是额外快速换向。";
 const box=$("routeInfo");box.replaceChildren();
 const strong=document.createElement("strong");strong.textContent=short[a]+" → "+short[b];box.appendChild(strong);const p=document.createElement("p");p.textContent=note;box.appendChild(p);
 const p2=document.createElement("p");p2.textContent=r.m>0?("概念路径长 "+(r.m/1000).toFixed(2)+" km（图中端点之间，不含真实市区行程）"):"北端终点直落地面；同端连通。";box.appendChild(p2);
 if(["GW","GE","GS","GN"].includes(a)||["GW","GE","GS","GN"].includes(b)){const p3=document.createElement("p");p3.textContent="地面门户可有信号控制，快速换向部分为无平交路径。";box.appendChild(p3)}
 document.querySelectorAll("[data-od]").forEach(el=>el.classList.toggle("chosen",el.dataset.od===key));
 if(scroll)document.querySelector(".hero").scrollIntoView({behavior:"smooth",block:"start"});
}
function matrix(){
 const p=data.ports.slice(0,5),table=document.createElement("table");table.className="matrix";let row=table.insertRow();let th=document.createElement("th");th.textContent="起 / 终";row.appendChild(th);
 for(const b of p){th=document.createElement("th");th.textContent=b+" "+short[b];row.appendChild(th)}
 for(const a of p){row=table.insertRow();th=document.createElement("th");th.textContent=a+" "+short[a];row.appendChild(th);for(const b of p){const td=row.insertCell();if(a===b){td.className="same";td.textContent="—";continue}const btn=document.createElement("button");btn.type="button";btn.className="matrix-od";btn.dataset.od=a+"-"+b;btn.textContent=data.routes[a+"-"+b]?"连通":"缺失";btn.addEventListener("click",()=>setRoute(a,b,true));td.appendChild(btn)}}
 $("matrix").appendChild(table);
}
function metrics(){
 const r=data.metrics,rows=[
 ["主线方向与位置","A 西移 1.40 km，B 沿原通江路互通","原七圩穿江曲线保留（先行接线随隧道纵断面深化），北支线移向核心内部。"],
 ["快速及匝道水平投影",r.area+" ha","由候选路线按 3.5 m/车道及研究边带缓冲求并集（含显示范围内的主线、集散、地面出入口，排除盾构及地面街网）。只是投影，不能与 E 的 101.8 ha 控制红线当作同口径节地量。"],
 ["E 集中纯商业地块",(r.impact.C||0).toFixed(2)+" ha 直接投影重叠","不代表商业区完全无影响；C 分类之外的混合生活街区约 "+(r.impact.M||0).toFixed(2)+" ha、商务办公 B 约 "+(r.impact.B||0).toFixed(2)+" ha；正式红线及环境影响未定。"],
 ["E 环境调查参考边界",r.screening+" ha 投影重叠","为方案 E 调查参考（不等于已污染或征收面积）；需查土壤及施工弃土，不能直接当住宅用地。"],
 ["现状 OSM 水面",r.waterOSM+" ha 投影重叠；A 北主支线 "+r.northWaterOSM+" ha","初稿 A 支线与现状河道平行贴合后，向西再移动 150 m；现在避开该水面。其它投影需桥跨或专项研究。"],
 ["E 规划水系",r.waterFuture+" ha 投影重叠","须协调桥跨、排水与河道改线，投影不代表填河。"],
 ["匝道水平半径 / 过程","内环标称 110 m；外侧候选最小约 89 m","根据平面曲线取样，尚不含缓和曲线、超高或设计速度审查。约 3.1%（B 环匝道平均坡度）只是控制估算。"],
 ["龙江路瓶颈","西主线分流约距原龙江互通中心 0.8 km","既有 E 的龙江节点匝道鼻端还需测量，不能直接宣称两组系统衔接已充分。"]
 ];
 for(const row of rows){const tr=document.createElement("tr");for(const v of row){const td=document.createElement("td");td.textContent=v;tr.appendChild(td)}$("metrics").appendChild(tr)}
}
async function init(){
 try{const r=await fetch("./interchange-data.json",{cache:"no-cache"});if(!r.ok)throw Error("数据读取失败");data=await r.json();drawBase();drawPlan();drawLabels();matrix();metrics();setView(initial);
  for(const id of ["from","to"]){const sel=$(id);sel.append(new Option(id==="from"?"选择起点":"选择终点",""));for(const p of data.ports)sel.append(new Option(names[p],p));sel.addEventListener("change",()=>setRoute($("from").value,$("to").value))}
  $("clear").onclick=()=>{selected="";route.replaceChildren();for(const el of plan.children)el.classList.remove("route-dim");$("from").value="";$("to").value="";$("routeInfo").innerHTML="<strong>选择起终点</strong><p>地图显示完整互通；选取任意不同方向以验算路径。</p>";document.querySelectorAll("[data-od]").forEach(el=>el.classList.remove("chosen"))};
  setToggle("toggle-e","E-layer");setToggle("toggle-osm","existing-layer");setToggle("toggle-old","old-layer");setToggle("toggle-risk","risk-layer");
  $("fit").onclick=$("reset").onclick=()=>{setView(initial);$("fit").classList.add("active");$("core").classList.remove("active");$("shore").classList.remove("active")};
  $("core").onclick=()=>{setView({x:-2450,y:-960,w:3900,h:2400});$("fit").classList.remove("active");$("core").classList.add("active");$("shore").classList.remove("active")};
  $("shore").onclick=()=>{setView({x:-1850,y:-2550,w:3000,h:3450});$("fit").classList.remove("active");$("core").classList.remove("active");$("shore").classList.add("active")};
  $("plus").onclick=()=>zoom(.75);$("minus").onclick=()=>zoom(1.33);
  let drag=null;map.addEventListener("pointerdown",e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,v:{...vb}};map.setPointerCapture(e.pointerId)});map.addEventListener("pointermove",e=>{if(!drag)return;const rect=map.getBoundingClientRect(),s=Math.max(drag.v.w/rect.width,drag.v.h/rect.height);setView({...drag.v,x:drag.v.x-(e.clientX-drag.x)*s,y:drag.v.y-(e.clientY-drag.y)*s})});const done=()=>drag=null;map.addEventListener("pointerup",done);map.addEventListener("pointercancel",done);map.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zoom(e.deltaY>0?1.09:.92)}},{passive:false});
 }catch(e){$("err").textContent="无法读取研究数据："+e.message;$("err").style.display="block";console.error(e)}
}
init();
