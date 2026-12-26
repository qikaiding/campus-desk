"use strict";
const $=id=>document.getElementById(id);
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const statusClass=x=>({"推进中":"working","已完成":"done","待研究":"review","待接入":"pending","暂缓":"muted"}[x]||"muted");
let items=[];
function render(){
 const q=$("query").value.toLowerCase().trim(),category=$("category").value,status=$("status").value;
 const filtered=items.filter(p=>(!category||p.category===category)&&(!status||p.status===status)&&(!q||[p.name,p.region,p.summary,p.next,p.category].join(" ").toLowerCase().includes(q)));
 $("projects").innerHTML=filtered.length?filtered.map(p=>`<article class="project panel">
  <div class="project-top"><span class="project-icon ${p.category==="轨道交通"?"rail":""}">${p.category==="轨道交通"?"轨":"港"}</span><span class="badge ${statusClass(p.status)}">${esc(p.status)}</span></div>
  <h3>${esc(p.name)}</h3><p class="meta">${esc(p.category)} · ${esc(p.region)}</p>
  <p class="project-summary">${esc(p.summary)}</p><div class="next"><strong>下一步</strong><p>${esc(p.next)}</p></div>
  <div class="project-footer"><span>${esc(p.hosting||"")}</span>${p.url?`<a class="button primary" href="${esc(p.url)}">进入项目</a>`:'<span class="badge pending">待接入</span>'}</div>
 </article>`).join(""):'<div class="empty panel">没有符合条件的项目。</div>';
}
async function load(){
 try{
  const res=await fetch("./projects.json",{cache:"no-cache"});if(!res.ok)throw Error("项目索引读取失败");
  const data=await res.json();items=data.projects;$("updated").textContent="更新："+data.updated;
  for(const [id,field] of [["category","category"],["status","status"]])for(const v of [...new Set(items.map(p=>p[field]))]){$(id).add(new Option(v,v))}
  $("stats").innerHTML=[["全部项目",items.length],["推进中",items.filter(p=>p.status==="推进中").length],["子站已接入",items.filter(p=>p.url).length],["已迁移",items.filter(p=>p.hosting==="GitHub Pages").length]].map(([title,count])=>`<div class="stat panel"><span>${title}</span><strong>${count}</strong></div>`).join("");
  for(const id of ["query","category","status"])$(id).addEventListener("input",render);
  render();
 }catch(e){$("notice").hidden=false;$("notice").textContent="读取项目索引失败，请刷新。";$("projects").innerHTML=""}
}
load();
