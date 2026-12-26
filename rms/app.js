"use strict";
const d = window.RMS_DATA;
const articles = window.RMS_ARTICLES;
const app = document.getElementById("app");
const labels={overview:"推进总览",research:"认识科研",mentor:"了解导师",topics:"候选课题",logs:"沟通记录",actions:"行动清单",prep:"面谈准备"};
const statusClass={"待讨论":"discuss","待验证":"verify","可执行":"ready","暂缓":"hold"};
const fields=[["question","研究问题"],["feasibility","可行性"],["tools","数据与工具"],["experiment","预期实验"],["course","CS6480 关联"],["risk","风险与限制"],["criteria","验证 / 验收标准"],["evidence","验证进展 / 证据"],["next","下一步"]];
const e=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const badge=(s)=>'<span class="badge '+(statusClass[s]||"hold")+'"><i></i>'+e(s)+'</span>';
const name=(id)=>d.topics.find(t=>t.id===id)?.title||"通用 / 未关联";
const count=(side)=>d.learningTasks[side].filter(([id])=>d.learning.checked.includes(id)).length;
const pending=d.actions.filter(a=>!a.done);
let view="overview",filter="全部",query="",topicMode="table",actionFilter="未完成";
const heading=(title,subtitle,action="")=>'<div class="heading"><div><h1>'+e(title)+'</h1><p>'+e(subtitle)+'</p></div>'+action+'</div>';
const panel=(title,html,sub="")=>'<section class="panel"><div class="panel-head"><div><h2>'+e(title)+'</h2>'+(sub?'<p>'+e(sub)+'</p>':"")+'</div></div>'+html+'</section>';
const anchor=(href,label,primary=false)=>'<a class="'+(primary?"primary":"secondary")+' button-link" href="'+href+'">'+e(label)+'</a>';
const progress=(v,n)=>'<div class="progress"><span style="width:'+(n?100*v/n:0)+'%"></span></div>';
const footer=()=>'<footer>CityU RMS · 内容由 ChatGPT 更新 GitHub 源码 · 最近整理：'+e(d.updated)+'</footer>';
const topicLink=t=>'<a class="topic-list-item" href="#topics"><div><strong>'+e(t.title)+'</strong><small>下一步：'+e(t.next)+'</small></div>'+badge(t.status)+'</a>';
function actionRows(list){
 if(!list.length)return '<p class="empty">当前分类没有行动项。</p>';
 return '<div class="action-list">'+list.map(a=>'<div class="action-row '+(a.done?"complete":"")+'"><span class="task-symbol" aria-label="'+(a.done?"已完成":"待办")+'">'+(a.done?"✓":"○")+'</span><div class="action-title"><strong>'+e(a.title)+'</strong><small>'+e(name(a.topicId))+(a.person?" · "+e(a.person):"")+(a.note?" · "+e(a.note):"")+'</small></div><span class="due">'+e(a.due||"未定日期")+'</span>'+badge(a.done?"已完成":"待办")+'</div>').join("")+'</div>';
}
function overview(){
 const stages=[["research","认识科研",count("research")+"/5 · 学习、练习与验收"],["mentor","了解导师",count("mentor")+"/5 · 导师研究版图与论文精读"],["topics","寻找切入口","探索候选方案，暂未定题"],["prep","验证与选题","准备导师讨论，不强行定题"]];
 return heading("推进总览",d.context.phase,anchor("#research","进入阶段一",true))+
 panel("科研探索路线",'<div class="roadmap-grid">'+stages.map(([v,t,s],i)=>'<a class="road-link" href="#'+v+'"><strong>'+t+'</strong><small>'+e(s)+'</small>'+(i<2?progress(count(v),5):'<span class="badge hold">后续阶段</span>')+'</a>').join("")+'</div>',"先建立判断标准，不要求立即确定三个题目。")+
 '<div class="stats">'+[[d.topics.length,"候选草案","尚未正式选题"],[d.topics.filter(t=>t.status==="待验证").length,"待验证","需取得实验依据"],[count("research")+count("mentor")+"/10","学习进度","阶段一与二的验收"],[pending.length,"既有待办",d.actions.filter(x=>x.done).length+" 项完成"]].map(([n,t,s])=>'<div class="stat"><small>'+e(t)+'</small><strong>'+e(n)+'</strong><span>'+e(s)+'</span></div>').join("")+'</div>'+
 '<div class="overview-grid">'+panel("当前优先事项",'<ol class="priority-list">'+d.context.next.map(x=>'<li>'+e(x)+'</li>').join("")+'</ol>'+anchor("#actions","全部行动"))+
 panel("候选课题概况",'<div class="topic-list">'+d.topics.map(topicLink).join("")+'</div>'+anchor("#topics","查看比较表"))+'</div>'+
 panel("关键里程碑",'<div class="timeline">'+d.context.milestones.map(m=>'<article><time>'+e(m.date)+'</time><div><strong>'+e(m.label)+'</strong> '+badge(m.status)+'<p>'+e(m.note)+'</p></div></article>').join("")+'</div>')+
 panel("近期沟通",'<p class="reading-note">'+e(d.context.discussion)+'</p><p class="muted">尚无正式沟通纪要。</p>'+anchor("#logs","查看沟通准备"));
}
function learning(side){
 const stage=side==="research"?"认识科研":"了解导师", desc=side==="research"?"先学会把问题变成有证据的研究，再谈选题。":"从真实论文与研究方向判断本科生能够切入的位置。";
 const checks=d.learningTasks[side].map(([id,title])=>'<li><span class="task-symbol">'+(d.learning.checked.includes(id)?"✓":"○")+'</span><span>'+e(title)+'</span><span class="badge '+(d.learning.checked.includes(id)?"ready":"hold")+'">'+(d.learning.checked.includes(id)?"已完成":"待学习")+'</span></li>').join("");
 const note=d.learning[side==="research"?"researchNote":"mentorNote"];
 const end=side==="research"?"能够独立解释科研与课程作业的差别，制定最小验证方案，并列出需要确认的问题。":"能讲清一篇导师论文的研究问题、方法、核心贡献和限制，再开始正式筛选候选题。";
 return heading(stage,desc,anchor(side==="research"?"#mentor":"#topics",side==="research"?"进入阶段二":"进入候选课题"))+
 '<div class="study-grid"><div class="study-main">'+articles[side]+'</div><aside class="study-side">'+panel("学习验收清单",progress(count(side),5)+'<p class="progress-caption">'+count(side)+' / 5 项完成</p><ul class="static-checklist">'+checks+'</ul><p class="reading-note"><b>阅读笔记</b></p><p class="muted">'+e(note||"暂无学习笔记。后续由 ChatGPT 根据实际学习记录更新。")+'</p>')+panel("阶段退出条件",'<p class="study-exit">'+e(end)+'</p>')+'</aside></div>';
}
function topics(){
 return heading("候选课题","全部为探索草案；待验证表示工作方向，而非实验已经完成。")+
 '<div class="notice">先完成认识科研和导师论文学习。三个候选草案并未取得导师认可，不必立即选定或硬凑三题。</div>'+
 '<div class="toolbar"><div class="chips" id="status-filter">'+["全部",...d.statuses].map(s=>'<button type="button" data-status="'+e(s)+'" class="'+(filter===s?"selected":"")+'">'+e(s)+'<span>'+d.topics.filter(t=>s==="全部"||t.status===s).length+'</span></button>').join("")+'</div><div class="toolbar-right"><input type="search" id="topic-query" class="search" aria-label="搜索课题" placeholder="搜索课题或关键词" value="'+e(query)+'"><div class="segments"><button data-mode="table" class="'+(topicMode==="table"?"selected":"")+'">比较表</button><button data-mode="cards" class="'+(topicMode==="cards"?"selected":"")+'">详细卡片</button></div></div></div><div id="topic-results"></div>'+
 panel("尚未立项的探索线索",'<div class="interest-grid">'+d.context.interests.map(t=>'<article><h3>'+e(t.name)+'</h3>'+badge(t.status)+'<p>'+e(t.note)+'</p></article>').join("")+'</div>','来自此前讨论，需和导师进一步判断研究价值及可行性。');
}
function renderTopics(){
 const visible=d.topics.filter(t=>(filter==="全部"||t.status===filter)&&Object.values(t).join(" ").toLowerCase().includes(query.toLowerCase().trim()));
 const el=document.getElementById("topic-results");
 if(!visible.length){el.innerHTML='<div class="panel"><p class="empty">没有符合筛选条件的课题。</p></div>';return;}
 if(topicMode==="table")el.innerHTML='<div class="panel table-wrap"><table class="compare" style="min-width:'+Math.max(620,148+visible.length*230)+'px"><thead><tr><th>比较维度</th>'+visible.map(t=>'<th>'+e(t.title)+'<br>'+badge(t.status)+'</th>').join("")+'</tr></thead><tbody><tr><th>可行性评分</th>'+visible.map(t=>'<td>'+e(t.score?t.score+"/5":"尚未评估")+'</td>').join("")+'</tr>'+fields.map(([k,label])=>'<tr><th>'+label+'</th>'+visible.map(t=>'<td>'+e(t[k]||"尚未填写")+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
 else el.innerHTML='<div class="topic-cards">'+visible.map(t=>'<details class="panel" open><summary><strong>'+e(t.title)+'</strong>'+badge(t.status)+'</summary><dl class="topic-details">'+fields.map(([k,l])=>'<dt>'+l+'</dt><dd>'+e(t[k]||"尚未填写")+'</dd>').join("")+'</dl></details>').join("")+'</div>';
}
function logs(){
 return heading("沟通记录","区分已有讨论、待问问题和正式会议纪要。")+
 panel("已有讨论线索",'<p class="reading-note">'+e(d.context.discussion)+'</p>')+
 panel("导师与 RT：待确认的问题",'<div class="study-table"><table><thead><tr><th>对象</th><th>待请教内容</th></tr></thead><tbody><tr><td>邓小铁</td><td>最小 RMS 成果、研究周期、汇报频率、当前组内任务、复现/扩展是否可行。</td></tr><tr><td>RT</td><td>如何从论文切入到可验证小课题？我的基础缺哪些技能？什么样的题目工程量可控？</td></tr></tbody></table></div>')+
 panel("正式交流记录",d.logs.length?d.logs.map(l=>'<article class="log-field"><h3>'+e(l.person)+' · '+e(l.date||"未注明日期")+'</h3><p><b>关联课题：</b>'+e(name(l.topicId))+'</p><p>'+e(l.summary)+'</p><p><b>待问：</b>'+e(l.questions||"暂无")+'</p><p><b>会后进展：</b>'+e(l.progress||"暂无")+'</p></article>').join(""):'<p class="empty">尚未录入正式沟通记录。不会将计划或推测当成导师的结论。</p>');
}
function actions(){
 const list=d.actions.filter(a=>actionFilter==="全部"||(actionFilter==="已完成"?a.done:!a.done));
 return heading("行动清单","当前先完成两阶段学习，既有选题待办作为后续验证与沟通任务。")+
 panel("当前学习行动",'<div class="learning-action-grid">'+["research","mentor"].map(side=>'<div><h3>'+labels[side]+' · '+count(side)+'/5</h3><ul class="static-checklist">'+d.learningTasks[side].map(([id,t])=>'<li><span class="task-symbol">'+(d.learning.checked.includes(id)?"✓":"○")+'</span><span>'+e(t)+'</span></li>').join("")+'</ul>'+anchor("#"+side,"阅读学习资料")+'</div>').join("")+'</div>')+
 panel("后续科研待办",'<div class="chips" id="action-filter">'+["未完成","已完成","全部"].map(s=>'<button class="'+(actionFilter===s?"selected":"")+'" data-action="'+s+'">'+s+'</button>').join("")+'</div>'+actionRows(list),'源自旧站的既有科研行动。')+
 '<p class="muted update-hint">任务状态由 ChatGPT 根据真实进展更新 data.js；此页面不写入数据库，也不把浏览状态误记为完成。</p>';
}
function prepText(){
 const topics=d.prep.selected.map(id=>d.topics.find(t=>t.id===id)).filter(Boolean);
 return ["CityU RMS｜导师面谈提纲","拟面谈日期："+(d.prep.date||"待预约"),"导师：邓小铁","当前：认识科研与了解导师，以下仅为待讨论草案。","本次目标："+d.prep.goal,"","候选课题",...topics.map((t,i)=>[i+1+". "+t.title+"（"+t.status+"）","研究问题："+t.question,"最小实验："+t.experiment,"可行性："+t.feasibility,"课程关联："+t.course,"风险："+t.risk,"已有验证："+t.evidence,"下一步："+t.next].join("\n")),"","需请教的问题",...d.prep.questions.split("\n").map(q=>"• "+q),"","待跟进事项",...pending.map(a=>"• "+a.title)].join("\n");
}
function prep(){
 const selected=d.prep.selected.map(id=>d.topics.find(t=>t.id===id)).filter(Boolean);
 return heading("导师面谈准备","待进一步学习和筛选后再使用这份提纲，无需现在承诺三个课题。")+
 '<div class="prep-grid">'+panel("面谈设置",'<dl class="topic-details"><dt>拟面谈日期</dt><dd>'+e(d.prep.date||"待预约")+'</dd><dt>面谈目标</dt><dd>'+e(d.prep.goal)+'</dd><dt>候选草案</dt><dd>'+selected.map(t=>'<p>'+e(t.title)+' '+badge(t.status)+'</p>').join("")+'</dd><dt>需要请教的问题</dt><dd><ul class="priority-list">'+d.prep.questions.split("\n").map(x=>'<li>'+e(x)+'</li>').join("")+'</ul></dd></dl>')+
 panel("可复制面谈提纲",'<p class="notice">这是基于待验证方案整理的草稿，不代表导师同意；第一阶段及第二阶段仍待学习。</p><pre class="brief">'+e(prepText())+'</pre><div class="summary-actions"><button class="primary" id="copy-brief" type="button">复制提纲</button><button class="secondary" id="download-brief" type="button">下载文本</button><span id="copy-status" aria-live="polite"></span></div>')+'</div>';
}
function render(){
 const renderers={overview,research:()=>learning("research"),mentor:()=>learning("mentor"),topics,logs,actions,prep};
 app.innerHTML=renderers[view]()+footer();
 document.getElementById("crumb").textContent=labels[view];
 document.title=labels[view]+" · RMS 研究工作台";
 document.querySelectorAll("[data-view]").forEach(a=>{const yes=a.dataset.view===view;a.classList.toggle("active",yes);if(yes)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 if(view==="topics"){
  renderTopics();
  app.querySelectorAll("[data-status]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.status;app.querySelectorAll("[data-status]").forEach(x=>x.classList.toggle("selected",x===b));renderTopics()}));
  app.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{topicMode=b.dataset.mode;app.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("selected",x===b));renderTopics()}));
  app.querySelector("#topic-query").addEventListener("input",ev=>{query=ev.target.value;renderTopics()});
 }
 if(view==="actions")app.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{actionFilter=b.dataset.action;render()}));
 if(view==="prep"){
  app.querySelector("#copy-brief").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(prepText());app.querySelector("#copy-status").textContent="已复制"}catch{app.querySelector("#copy-status").textContent="无法复制，请使用下载文本。"}});
  app.querySelector("#download-brief").addEventListener("click",()=>{const url=URL.createObjectURL(new Blob([prepText()],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="RMS-导师面谈提纲.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 }
}
function route(){
 const v=location.hash.slice(1);view=Object.hasOwn(labels,v)?v:"overview";
 render();
 document.getElementById("sidebar").classList.remove("mobile-open");
 document.getElementById("mobile-toggle").setAttribute("aria-expanded","false");
 window.scrollTo(0,0);
}
document.getElementById("updated").textContent="内容更新："+d.updated;
document.getElementById("action-count").textContent=pending.length;
document.getElementById("mobile-toggle").addEventListener("click",()=>{const yes=document.getElementById("sidebar").classList.toggle("mobile-open");document.getElementById("mobile-toggle").setAttribute("aria-expanded",String(yes))});
window.addEventListener("hashchange",route);
route();
