'use strict';
const groups=METRO_GROUPS;
const stations=[]; for(const g of groups)for(const s of g.stations){let prev=stations.at(-1);stations.push({num:stations.length+1,name:s[0],km:s[1],gap:prev?+(s[1]-prev.km).toFixed(1):null,detail:s[2],status:s[3]||'base',group:g.name})}
const $=id=>document.getElementById(id);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
let filter='全部';
for(const label of ['全部',...groups.map(x=>x.name)]){const b=el('button',label===filter?'active':'',label);b.type='button';b.setAttribute('aria-pressed',label===filter);b.onclick=()=>{filter=label;for(const t of $('filters').children){t.classList.toggle('active',t.textContent===filter);t.setAttribute('aria-pressed',t.textContent===filter)}renderStations()};$('filters').append(b)}
function renderStations(){const query=$('search').value.trim(),shown=stations.filter(s=>(filter==='全部'||filter===s.group)&&(!query||s.name.includes(query)||s.detail.includes(query)));const body=$('station-body');body.replaceChildren();let group='';for(const s of shown){if(group!==s.group){group=s.group;const row=el('tr','group-row');const td=el('td','',group);td.colSpan=5;row.append(td);body.append(row)}const row=el('tr');row.append(el('td','no',s.num));const name=el('td');const marker=el('span','station-line');marker.append(el('span','tiny-dot'),el('span','',s.name));name.append(marker);if(s.status==='pending')name.append(el('span','temp','暂定'));row.append(name,el('td','align-right',s.km===0?'0':s.km.toFixed(1)),el('td','align-right',s.gap===null?'—':s.gap.toFixed(1)),el('td','',s.detail));body.append(row)}$('empty').hidden=shown.length>0;$('table-foot').textContent='显示 '+shown.length+' / '+stations.length+' 站 · 里程为规划估算，区间站距按原完整线路累计里程计算。'}
$('search').addEventListener('input',renderStations);renderStations();
function download(name,data,type){const a=el('a');const url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('csv').onclick=()=>{const esc=s=>'"'+String(s).replaceAll('"','""')+'"';const rows=[['序号','区段','站名','里程(km)','站距(km)','规划状态','规划要点'],...stations.map(s=>[s.num,s.group,s.name,s.km.toFixed(1),s.gap===null?'':s.gap.toFixed(1),s.status==='pending'?'暂定':'规划基线',s.detail])];download('扬泰线站表.csv','\ufeff'+rows.map(r=>r.map(esc).join(',')).join('\r\n'),'text/csv;charset=utf-8')};

const tasks = METRO_TASKS;
for(const t of tasks){
  const row=el('div','task-item'+(t.done?' done':''));
  const marker=el('span',t.done?'status-done':'status-pending',t.done?'已完成':'待研究');
  row.append(marker,el('span','task-text',t.text));$('tasks').append(row);
}
$('completion').textContent=tasks.filter(t=>t.done).length+' / '+tasks.length+' 完成';
if(!METRO_NOTES.length){$('notes').append(el('div','empty-notes','尚无新增规划随记。'))}
for(const n of METRO_NOTES){const item=el('div','note-entry');item.append(el('span','date',n.date),el('p','',n.text));$('notes').append(item)}
// 返回规划项目：读取总工作台已登记的母模块地址；母模块迁移前保留原入口。
const parent=window.WORKSPACE?.modules?.find(m=>m.id==='planning');
if(parent?.url){try{const url=new URL(parent.url,new URL('../',location.href));if(['https:','http:'].includes(url.protocol))document.querySelectorAll('[data-parent-link]').forEach(a=>a.href=url.href)}catch{}}
