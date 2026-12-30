"use strict";
const $=id=>document.getElementById(id);
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const phases=["总体战略","江北港区","区域交通","江南新城","工程节点","成果管理"];
const statuses=["待办","进行中","待决策","已完成"];
const tabs={overview:"项目总览",tasks:"任务与进度",decisions:"方案与决策",engineering:"交通工程研究",maps:"地图与资料",records:"进展记录"};
let data=null,current="overview",preset=null,zoom=0,mapIndex=0;
const cls=x=>({"已完成":"done","已采用":"done","进行中":"working","待决策":"review","待研究":"review","不采用":"retired","待办":"muted"}[x]||"muted");
const badge=x=>`<span class="badge ${cls(x)}">${esc(x)}</span>`;
const priority=x=>`<span class="priority ${x==="高"?"high":""}">${esc(x)}优先</span>`;
const heading=(title,detail)=>`<div class="heading"><div><h1>${esc(title)}</h1><p>${esc(detail)}</p></div></div>`;
const section=(title,description,content,action="")=>`<section class="section"><div class="section-header"><div><h2>${esc(title)}</h2>${description?`<p>${esc(description)}</p>`:""}</div>${action}</div>${content}</section>`;
const empty=()=>'<div class="panel empty">没有符合条件的记录。</div>';
const safeLink=u=>{try{const x=new URL(u,location.href);return ["https:","http:"].includes(x.protocol)?esc(u):"#"}catch{return "#"}};
const options=(values,label)=>`<option value="">${label}</option>`+values.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("");
function filters(kind){
 return `<div class="filters"><label class="search"><span aria-hidden="true">⌕</span><input type="search" id="search" aria-label="搜索内容" placeholder="搜索标题、说明…"></label><select id="phase" aria-label="专题">${options(phases,"全部专题")}</select>${kind==="records"?"":`<select id="status" aria-label="状态">${options(kind==="tasks"?statuses:["已采用","待研究","不采用"],"全部状态")}</select>`}${kind==="tasks"?`<select id="priority" aria-label="优先级">${options(["高","中","低"],"全部优先级")}</select><button class="button secondary" id="expand">展开任务</button>`:""}</div><p class="list-count" id="list-count"></p><div id="list"></div>`;
}
function filterData(arr){
 const q=$("search")?.value.trim().toLowerCase()||"",phase=$("phase")?.value||"",status=$("status")?.value||"",p=$("priority")?.value||"";
 return arr.filter(t=>(!phase||t.phase===phase)&&(!status||t.status===status)&&(!p||t.priority===p)&&(!q||Object.values(t).join(" ").toLowerCase().includes(q)));
}
function installFilters(kind){
 function update(){
  const rows=filterData(data[kind]);$("list-count").textContent=`共 ${rows.length} 项`;
  if(!rows.length){$("list").innerHTML=empty();return}
  if(kind==="tasks")$("list").innerHTML=`<div class="panel task-table">${rows.map(task).join("")}</div>`;
  else if(kind==="decisions")$("list").innerHTML=`<div class="decision-grid">${rows.map(decision).join("")}</div>`;
  else $("list").innerHTML=`<div class="timeline">${[...rows].sort((a,b)=>b.date.localeCompare(a.date)).map(record).join("")}</div>`;
 }
 for(const id of ["search","phase","status","priority"])$(id)?.addEventListener("input",update);
 if(preset){if(preset.phase&&$("phase"))$("phase").value=preset.phase;if(preset.status&&$("status"))$("status").value=preset.status;preset=null}
 $("expand")?.addEventListener("click",()=>{const all=[...$("list").querySelectorAll("details")],expand=all.some(e=>!e.open);all.forEach(e=>e.open=expand);$("expand").textContent=expand?"收起任务":"展开任务"});
 update();
}
function task(t){
 return `<details class="task-entry" id="${esc(t.id)}"><summary><div class="task-name"><strong>${esc(t.title)}</strong><span>${esc(t.phase)} · ${esc(t.output||"交付物待补充")}</span></div>${priority(t.priority)}${badge(t.status)}</summary><div class="task-expanded"><strong>研究内容及约束</strong><p>${esc(t.detail)}</p><strong>预期交付物</strong><p>${esc(t.output||"待补充")}</p><span class="meta">更新：${esc(t.updated)}</span></div></details>`;
}
function decision(d){return `<article class="panel decision"><div class="record-meta">${badge(d.status)}<span>${esc(d.phase)}</span><span>${esc(d.updated)}</span></div><h3>${esc(d.title)}</h3><p>${esc(d.detail)}</p></article>`}
function record(r){return `<article><div class="date">${esc(r.date)}</div><div class="panel record"><span class="meta">${esc(r.phase)}</span><h3>${esc(r.title)}</h3><p>${esc(r.detail)}</p></div></article>`}
function overview(){
 const taskCount=s=>data.tasks.filter(t=>t.status===s).length;
 const active=data.tasks.filter(t=>t.status!=="已完成").sort((a,b)=>["高","中","低"].indexOf(a.priority)-["高","中","低"].indexOf(b.priority));
 const m=data.maps[0];
 const stats=statuses.map(s=>`<a class="stat panel" href="#tasks" data-filter-status="${esc(s)}"><span>${esc(s)}</span><strong>${taskCount(s)}</strong></a>`).join("");
 const recentTasks=`<div class="panel compact-list">${active.slice(0,5).map(t=>`<div><div><strong><a href="#tasks" data-filter-phase="${esc(t.phase)}">${esc(t.title)}</a></strong><p>${esc(t.phase)} · ${esc(t.output)}</p></div>${badge(t.status)}</div>`).join("")}</div>`;
 const progress=`<div class="panel phase-list">${phases.map(p=>{const t=data.tasks.filter(x=>x.phase===p),n=t.filter(x=>x.status==="已完成").length;return `<div class="phase-row"><div><a href="#tasks" data-filter-phase="${esc(p)}">${esc(p)}</a><strong>${n}/${t.length}</strong></div><div class="progress"><span style="width:${t.length?100*n/t.length:0}%"></span></div></div>`}).join("")}</div>`;
 const baseline='<div class="panel baseline-list"><div><strong>江北港区 · 基线</strong><p>七圩主港、滨江过船港分工，疏港道路及七圩快速路江北段。</p></div><div><strong>江南新城 · 方案 E</strong><p>已落图用于对照；商业、路网和复合互通待重新调整。</p></div><div><strong>F-2 系列 · 工程比选</strong><p>F-2.3 西部核心直达为基准；F-2.12V 双幅错层是条件候选。后续联合核对核心互通南侧纵断面。</p></div></div>';
 const recent=`<div class="panel compact-list">${[...data.records].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4).map(r=>`<div><div><strong>${esc(r.title)}</strong><p>${esc(r.phase)} · ${esc(r.date)}</p></div></div>`).join("")}</div>`;
 return heading("常州港与长江新城","两岸港城分工、快速交通体系与江南滨水新城的规划研究。")+`<div class="panel hero"><div class="hero-copy"><span class="hero-label">当前工作重点</span><h2>江南新城与西部核心城区</h2><p><a class="button primary" href="./jiangnan-g1.html">G1 · 全城交通与西岸接驳</a></p><p>F-2.3 为西部直达基准；F-2.12V 已完成北部双幅错层、未来水域与非对称隧道口条件试算。南侧核心接口仍待核对，不能视为定稿。</p><a href="./f2-archive.html" class="button primary">F-2 成果与完整 ZIP</a> <a href="./f212v.html" class="button secondary">最新交互图</a> <a href="#engineering" class="button secondary">工程研究</a></div><button class="hero-map" data-map="0" aria-label="放大方案 E 核心规划图"><img src="${esc(m.file)}" alt="${esc(m.title)}"><span>方案 E · 既有规划底图（点击放大）</span></button></div><div class="stats">${stats}</div><div class="columns">${section("近期行动","优先处理工程节点，再推进用地与成果更新。",recentTasks,'<a href="#tasks" class="text-link">全部任务</a>')}${section("各专题进度","按任务完成情况统计。",progress)}</div><div class="columns">${section("规划基线","当前归档与决策的区分。",baseline)}${section("最近记录","",recent,'<a href="#records" class="text-link">全部记录</a>')}</div>`;
}
function engineering(){
 const review='<div class="panel"><div class="record-meta"><span class="badge retired">不采用</span><span>F-1 · 2026-12-27</span></div><h3>F-1 双节点互通：历史对照</h3><p>已生成完整 GIS 平面候选并核对 20 个不同快速路方向的有向路径及 40 个快速路—地面有向路径。拓扑连通不代表容量、疏解或工程几何合格。</p><p>此外：隧道、通江路南及江阴来车前往北部核心时依赖江南大道 B—A 集散段；G-E 位于东部外侧，无法代替 B 附近城市直达出入口；A 的滨江连接只向北，不能直接组织南部核心交通。</p><a href="./interchange.html" class="button primary">打开 F-1 完整交互图与流线核对</a></div>';
 const targets='<div class="panel"><div class="matrix-scroll"><table class="matrix"><thead><tr><th>来车</th><th>F-1 瓶颈</th><th>下一版必须研究的城市分流</th></tr></thead><tbody><tr><th>七圩隧道</th><td>经 B 转 B—A 集散段</td><td>隧道口前分流，纵向长匝道深入西部核心；与隧道洞口、互通匝道间距联动</td></tr><tr><th>通江路南</th><td>经 B 转 B—A 集散段</td><td>B 南侧快速与地面接驳，优先抵达西部滨江核心</td></tr><tr><th>江阴方向</th><td>经 B—A 或东侧外缘 G-E 后走地面</td><td>江阴方向提前分流，便捷抵达西部核心，同时保留东翼合理接驳</td></tr><tr><th>江南大道西</th><td>A 滨江支线仅北向</td><td>A 同时接北部及南部城市集散道路；研究双向地面出入口</td></tr></tbody></table></div><p class="caption">这是 F-2 系列的设计约束，不是已经通过工程核验的定稿。保留原四方向快速路互通能力，另校核各方向地面出入、出入口间距、交织及城市道路接收能力。</p></div>';
 return heading("通江路复合互通","F-1 已归档；继续解决快速路间交通与核心城区到发交通的结构性分离。")+section("F-2 累计工程与版本归档","F-2.3 基准；F-2.12V 条件候选。",`<div class="panel"><p>完整 QGIS 工程 190 个图层，提供 macOS 苹方字体修正版及历史增量文件目录。</p><a href="./f2-archive.html" class="button primary">成果与 ZIP 下载入口</a> <a href="./f212v.html" class="button secondary">最新交互图</a></div>`)+section("完整候选与审阅结论","",review)+section("F-2 · 交通组织的修正目标","优先把进入核心城区的交通与过境互通交通分开，再落真实线位。",targets)+section("候选拓扑","历史方案与待比选方案。",`<div class="option-grid">${data.decisions.filter(d=>d.phase==="工程节点").map(decision).join("")}</div>`)+section("研究行动项","先完成交通组织再校核车道、纵断面与用地。",`<div class="panel task-table">${data.tasks.filter(t=>t.phase==="工程节点").map(task).join("")}</div>`);
}
function calc(){
 const val=id=>Math.round(Math.max(0,Math.min(8,Number($(id).value)||0)));
 const m=val("main-lanes"),w=val("west-lanes"),e=val("east-lanes"),t=val("tunnel-lanes"),g=val("ground-lanes"),pre=m+w+e;
 $("lane-result").innerHTML=`<div><small>上游汇入</small><strong>${m} + ${w} + ${e} = ${pre}</strong></div><span>→</span><div><small>隧道入口目标</small><strong>${t} 车道</strong></div>`;
 $("lane-note").textContent=(pre>t?`汇入 ${pre} 车道，需专门安排 ${pre-t} 车道收缩或集散；不能默认无冲突。`:pre===t?"数量相等，仍需验证各流向及汇入间距。":"上游车道数低于隧道目标，检查供给与冗余。")+` 地面入口若在其后汇入，合计 ${t+g} 车道，需另行处理。`;
}
function maps(){
 const cards=`<div class="map-grid">${data.maps.map((m,i)=>`<button class="panel map-tile" data-map="${i}"><img src="${esc(m.file)}" alt="${esc(m.title)}" loading="lazy"><div><h3>${esc(m.title)}</h3><p class="meta">${esc(m.tag)}</p><p>${esc(m.detail)}</p></div></button>`).join("")}</div>`;
 const source=`<div class="panel">${data.resources.map(r=>`<div class="resource"><div><strong>${esc(r.title)}</strong><div class="meta">${esc(r.type)} · ${esc(r.version)}</div><p>${esc(r.detail)}</p></div>${r.url?`<a href="${safeLink(r.url)}" target="_blank" rel="noopener" class="button secondary">打开资料</a>`:`<span class="meta">个人 Library</span>`}</div>`).join("")}<div class="resource"><div><strong>规划工作台数据</strong><p>完整任务、决策、记录与资料索引（JSON）。</p></div><a class="button secondary" href="./planning.json" download>下载 JSON</a></div></div>`;
 return heading("地图与资料","F-2 系列完整工程、交互研究与历史对照。")+
 section("规划地图","四幅原比例图件已本地托管；点击放大、缩小或打开图件。",cards)+section("成果与归档","F-1 与最新 F-2.12V 交互图已公开；QGIS 完整工程及历史增量保存在个人文件库。",source);
}
function mapOpen(idx){
 const m=data.maps[idx];if(!m)return;mapIndex=idx;zoom=0;$("map-title").textContent=m.title;$("map-detail").textContent=m.detail;$("map-image").src=m.file;$("map-image").alt=m.title;$("open-map").href=m.file;$("map-view").classList.remove("zoomed");$("map-image").style.width="";$("zoom-level").textContent="适应窗口";$("map-dialog").showModal();
}
function resizeMap(step){
 const img=$("map-image");if(!img.naturalWidth)return;
 if(step===0){zoom=0;img.style.width="";$("map-view").classList.remove("zoomed");$("zoom-level").textContent="适应窗口";return}
 const v=$("map-view");if(!zoom)zoom=Math.min(v.clientWidth/img.naturalWidth,v.clientHeight/img.naturalHeight,1);
 zoom=Math.max(.15,Math.min(3,zoom*step));v.classList.add("zoomed");img.style.width=Math.round(img.naturalWidth*zoom)+"px";$("zoom-level").textContent=Math.round(zoom*100)+"%";
}
function render(){
 if(!data)return;current=location.hash.replace(/^#/,"")||"overview";if(!tabs[current])current="overview";
 document.querySelectorAll("[data-page]").forEach(a=>{a.classList.toggle("active",a.dataset.page===current);if(a.dataset.page===current)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 $("section-title").textContent="常州港 · "+tabs[current];
 const taskDone=data.tasks.filter(t=>t.status==="已完成").length;$("progress-text").textContent=taskDone+"/"+data.tasks.length;$("progress-bar").style.width=(data.tasks.length?100*taskDone/data.tasks.length:0)+"%";
 switch(current){
  case "overview":$("view").innerHTML=overview();break;
  case "tasks":$("view").innerHTML=heading("任务与进度","按专题、状态和优先级筛选；点击任务展开研究内容与预期交付物。")+filters("tasks");installFilters("tasks");break;
  case "decisions":$("view").innerHTML=heading("方案与决策","保留关键取舍、未决问题与历史方案，明确候选与定稿的区别。")+filters("decisions");installFilters("decisions");break;
  case "engineering":$("view").innerHTML=engineering();break;
  case "maps":$("view").innerHTML=maps();break;
  case "records":$("view").innerHTML=heading("进展记录","持续整理规划研讨、阶段成果及后续行动。")+filters("records");installFilters("records");break;
 }
 $("sidebar").classList.remove("open");$("toggle-nav").setAttribute("aria-expanded","false");window.scrollTo(0,0);
}
document.addEventListener("click",e=>{
 const filter=e.target.closest("[data-filter-phase],[data-filter-status]");if(filter){preset={phase:filter.dataset.filterPhase,status:filter.dataset.filterStatus};if(location.hash==="#tasks"){e.preventDefault();render()}}
 const tile=e.target.closest("[data-map]");if(tile)mapOpen(Number(tile.dataset.map));
 if($("sidebar").classList.contains("open")&&!e.target.closest("#sidebar,#toggle-nav")){$("sidebar").classList.remove("open");$("toggle-nav").setAttribute("aria-expanded","false")}
});
$("toggle-nav").addEventListener("click",()=>{const open=$("sidebar").classList.toggle("open");$("toggle-nav").setAttribute("aria-expanded",String(open))});
$("close-map").addEventListener("click",()=>$("map-dialog").close());$("zoom-in").addEventListener("click",()=>resizeMap(1.35));$("zoom-out").addEventListener("click",()=>resizeMap(1/1.35));$("fit-map").addEventListener("click",()=>resizeMap(0));$("map-dialog").addEventListener("click",e=>{if(e.target===$("map-dialog"))$("map-dialog").close()});
window.addEventListener("hashchange",render);
(async()=>{try{const r=await fetch("./planning.json",{cache:"no-cache"});if(!r.ok)throw Error();data=await r.json();$("updated").textContent="更新："+data.updated;render()}catch(e){$("notice").hidden=false;$("notice").textContent="规划数据读取失败，请刷新页面。";$("view").innerHTML=""}})();
