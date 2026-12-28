'use strict';
const d=window.INTERNSHIP,$=id=>document.getElementById(id);
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav=[['overview','▦','总览'],['tasks','☷','待办事项'],['pms','▤','PMS 操作中心'],['jobs','▥','岗位数据库'],['companies','▧','公司与历史工作'],['choices','≡','志愿规划'],['workshops','◈','Workshop'],['prep','✓','求职准备'],['skills','▥','专项技术训练'],['interviews','◎','面试训练'],['course','▧','课程路线'],['offers','◷','Offer 与入职'],['timeline','◴','时间安排'],['sources','◫','资料与维护'],['archive','▦','完整资料索引'],['vault','◈','本机私有资料']];
const statusNames={todo:'待处理',doing:'进行中',done:'已完成',later:'后续阶段',blocked:'待确认'};
const priorities={high:'高优先级',medium:'中优先级',low:'低优先级'};
const c={todo:'amber',doing:'blue',done:'green',later:'',blocked:'amber'};
const anchor=(url,label,external=false)=>'<a class="btn" href="'+e(url)+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+e(label)+'</a>';
const privateLink=(route,label)=>anchor(d.privateHub+'#/'+route,label,true);
const heading=(title,sub,actions='')=>'<header class="page-head"><div><h1>'+e(title)+'</h1><p>'+e(sub)+'</p></div><div class="row">'+actions+'</div></header>';
const card=(title,body)=>'<article class="card"><h3>'+e(title)+'</h3>'+body+'</article>';
const section=(title,body)=>'<section class="section"><h2>'+e(title)+'</h2>'+body+'</section>';
const grid=(items,two=false)=>'<div class="grid'+(two?' two':'')+'">'+items.join('')+'</div>';
const tag=(value,color='')=>'<span class="tag '+color+'">'+e(value)+'</span>';
const notice=(title,body)=>'<div class="notice"><strong>'+e(title)+'</strong>'+e(body)+'</div>';
const list=arr=>'<ul>'+arr.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>';
const stat=(v,label,note)=>'<div class="card"><span class="meta">'+e(label)+'</span><div class="metric">'+e(v)+'</div><div class="meta">'+e(note)+'</div></div>';
const task=t=>'<div class="task '+(t.status==='done'?'done':'')+'"><div><b>'+e(t.title)+'</b><p>'+e(t.category||'')+' · '+e(t.note||t.notes||'')+'</p></div><div class="right">'+tag(statusNames[t.status]||'待核对',c[t.status]||'')+tag(priorities[t.priority]||'普通')+(t.route?anchor(t.route,'详情'):'')+'</div></div>';
let taskFilter='active',taskType='all',taskQuery='',workshopFilter='all';
const sessionCount={};const sessions=d.sessionRows.map(([type,day,start,end,room])=>({id:type+'-S'+(sessionCount[type]=(sessionCount[type]||0)+1),type,date:'2027-'+day,start,end,room}));
function overview(){const active=d.tasks.filter(t=>!['done','later'].includes(t.status));return heading('实习工作台','CityU · Pre-internship · 2027/28',anchor('../','返回总工作台'))+
 '<section class="hero"><h2>先完成实习申请准备，再有针对性地训练。</h2><p>近期重点：核对 PMS、完善英文简历、选择 Workshop D 和 E/F，结合目标岗位补齐技术与英语表达。</p><div class="row">'+anchor('#/tasks','查看待办')+anchor('#/vault','本机私有资料')+'</div></section>'+
 grid([stat(active.length,'当前待处理','按源码持续维护'),stat(d.tasks.filter(x=>x.status==='done').length,'已完成','考勤以官方记录为准'),stat(sessions.length,'D/E/F 场次','用户给出的日期快照')])+
 section('近期优先事项','<div class="card">'+active.filter(t=>t.priority==='high').slice(0,7).map(task).join('')+'</div>')+
 section('常用入口',grid([card('PMS 与候选岗位','<p>通过官方 PMS 查看招聘信息。载入自己的资料包后，直接在本工作台查看详细记录。</p>'+anchor('#/pms','岗位与入口')),card('Workshop','<p>D 必修；E、F 二选一。查看场次和已整理的准备要点。</p>'+anchor('#/workshops','Workshop 管理')),card('专项技术训练','<p>选择一个主攻方向；开发技能、项目证据及英文表达并行。</p>'+anchor('#/skills','技术训练'))]))}
function tasksPage(){const categories=[...new Set(d.tasks.map(t=>t.category))];return heading('待办事项','共享任务状态由 ChatGPT 更新 data.js；按类别查看。')+
 '<div class="toolbar"><input id="task-query" aria-label="搜索待办" placeholder="搜索任务…" value="'+e(taskQuery)+'"><select id="task-filter" aria-label="筛选状态">'+[['active','当前待处理'],['all','全部'],['done','已完成'],['later','后续阶段']].map(([v,t])=>'<option value="'+v+'"'+(taskFilter===v?' selected':'')+'>'+t+'</option>').join('')+'</select><select id="task-type" aria-label="类别"><option value="all">所有类别</option>'+categories.map(t=>'<option'+(taskType===t?' selected':'')+'>'+e(t)+'</option>').join('')+'</select></div><div class="card" id="task-list">'+taskResults()+'</div>'}
function taskResults(){const q=taskQuery.toLowerCase();const ts=d.tasks.filter(t=>(taskFilter==='all'||(taskFilter==='active'?!['done','later'].includes(t.status):t.status===taskFilter))&&(taskType==='all'||t.category===taskType)&&(t.title+' '+t.note+' '+t.category).toLowerCase().includes(q));return ts.length?ts.map(task).join(''):'<div class="empty">没有匹配记录。</div>'}
function pmsPage(){return heading('PMS 与岗位','人工查看、按需更新；不自动登录或同步。',anchor(d.pms,'打开官方 PMS',true))+
 notice('公开工作台与私有资料分开','公开源码不含校内私有数据。导入或解锁本机资料后，所有详细栏目在本工作台内打开。')+
 section('正式系统与资料',grid([
 card('学校官方 PMS','<p>以学校通知为准，完善资料、上传适用支持文件、浏览岗位和表达兴趣。正式操作在官方系统进行。</p>'+anchor(d.pms,'PMS 登录',true)),
 card('完整私有岗位资料','<p>导入本机资料包即可查看逐岗信息、历史记录及面试资料。原站仍作备份。</p><div class="row">'+anchor('#/jobs','岗位详情')+anchor('#/companies','公司历史')+anchor('#/choices','志愿规划')+anchor('#/interviews','往届面试')+'</div>'),
 card('后续更新','<p>需要查看时由 ChatGPT 人工核对。公开工作台只保存一般准备与状态，登录后得到的私有资料留在有访问权限的地方。</p>'+anchor('#/sources','维护说明'))
 ]))+
 section('本机资料管理',card('导入与解锁','<p>选择本机资料包一次后，可加密保存到浏览器。'+e(Vault.status())+'。</p>'+anchor('#/vault','导入、保存或解锁')))}
function workshopsPage(){return heading('Workshop 管理','D 必修；E 或 F 二选一。场次为用户此前提供的 Canvas 清单。',anchor(d.canvas,'打开 Canvas',true))+
 notice('考勤与报名','入场和离场均刷学生证。若不能参加所选场次，及时取消报名。A/B/C 缺席者每个未完成主题需按邮件要求在 2026-12-31 前提交 5,000-word essay；本人已参加但仍应核对正式记录。')+
 section('已整理的实用要点',d.workshop.map(w=>'<details><summary>Workshop '+e(w.code)+' · '+e(w.title)+' '+tag(w.status,w.status==='已参加'?'green':'amber')+'</summary>'+w.items.map(([h,b])=>'<h3>'+e(h)+'</h3><p>'+e(b)+'</p>').join('')+'</details>').join(''))+
 section('2027 场次列表','<div class="toolbar"><select id="workshop-filter" aria-label="筛选 Workshop">'+[['all','全部 40 场'],['D','Workshop D'],['E','Workshop E'],['F','Workshop F']].map(([v,t])=>'<option value="'+v+'"'+(workshopFilter===v?' selected':'')+'>'+t+'</option>').join('')+'</select></div><div id="workshop-table">'+sessionTable()+'</div><div class="notice">实际时间、名额及报名情况以 Canvas 为准。课表冲突和旧场次记录可从本机资料包核对。 '+anchor('#/vault','导入课表比较')+'</div>')}
function sessionTable(){let rows=sessions.filter(x=>workshopFilter==='all'||x.type===workshopFilter);return '<div class="scroll"><table><thead><tr><th>场次</th><th>日期</th><th>时间</th><th>地点</th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+e(x.id)+'</td><td>'+e(x.date)+'</td><td>'+e(x.start)+'–'+e(x.end)+'</td><td>'+e(x.room)+'</td></tr>').join('')+'</tbody></table></div>'}
function prep(){return heading('求职准备','优先把现有经历变成真正可以展示的证据。')+grid([card('英文 Resume',list(['一份基础版、按实际职位调整的定制版。','真实成果和本人贡献应比软件名称堆砌更重要。','不要公开上传带个人信息的简历。'])),card('项目证据',list(['选两三个能被追问的课程项目或实验。','描述目标、做法、本人贡献、结果与限制。','准备可运行的最小示例及 README。'])),card('英文沟通',list(['60–90 秒自我介绍。','将项目描述成易于理解的简短故事。','录音复听，改进结构而非死背长句。']))])+section('执行顺序',grid([card('第 1 阶段','<p>核对资料、修订 Resume、阅读目标 JD，列出核心要求与实际缺口。</p>'),card('第 2 阶段','<p>选择一个后端/数据/AI 小项目，完成可复现交付；同步训练基础 Coding。</p>'),card('第 3 阶段','<p>模拟面试、按实际反馈调整，及时处理新招聘信息。</p>')]))}
function skills(){return heading('专项技术训练','六个方向；不追求同时掌握所有热门工具。',anchor('#/vault','导入匹配资料'))+grid(d.skills.map(s=>card(s.name,'<p>'+e(s.focus)+'</p><p><b>交付：</b>'+e(s.artifact)+'</p>'+list(s.practice))),true)}
function interviews(){return heading('面试训练','通用训练与本机往届面试记录。',anchor('#/vault','导入往届资料'))+grid(d.interview.map(([h,b])=>card(h,'<p>'+e(b)+'</p>')),true)+section('模拟复盘',card('每次模拟结束后',list(['记录实际问题和自己给出的回答。','记录表达、技术理解和时间掌控的问题。','挑两项最明显的不足进行下一轮练习。'])))}
function course(){return heading('课程与实习路线','根据学院通知与未来实际 Offer 作决定。')+grid([card('CS3000 · 默认预备路线','<p>按照用户转发的学院通知，完成 160-hour IT-related internship 后通过 online system 提交所需资料，进一步审批；具体适用资格以学院为准。</p>'+list(['核对工作性质、时数及证明要求','保留主管确认和正式工作证明','不要假定研究项目自动计入实习'])),card('CS3504 / CS3505 · 长实习备选','<p>在取得合资格长期 Offer 后，再核对课号、资格、学分、课表及学院审批。不能自行假定完成工作就算课程通过。</p>'+list(['需确认资格和合约','核对工作与返校安排','向学院确认审批及转换流程']))],true)}
function offers(){return heading('Offer 与实习期间','以下为个人准备与核对清单，不替代合同或校方规定。')+grid([card('收到 Offer',list(['核对工作内容、地点、起止日期和待遇','阅读试用期、加班、假期、通知期及退出条款','取得必要的书面确认，按正式期限回应'])),card('入职准备',list(['确认主管、工作方式和权限','说明所需学习及课程安排','建立任务沟通节奏和成果记录方式'])),card('实习过程',list(['定期记录任务、时数、成果、反馈及下一步','按课程要求完成考核、签字及报告','不得把客户数据及企业内部代码公开']))])+notice('重要','具体日期、考核形式及学校要求请使用原私有资料或最新官方通知。')}
function timeline(){return heading('时间安排','个人行动计划；不把预计窗口当作学校正式截止。')+'<div class="card timeline">'+[
 ['2026 年 12 月下旬','优先确认招聘通知、更新 Resume 和材料；结合 Sem B 课表选 Workshop。'],
 ['2027 年 1–2 月','参加 D 或准备模拟面试；持续筛选职位和完善技术项目。'],
 ['2027 年 2–4 月','根据 Canvas 参加 E 或 F；随着 Sem B 推进补齐数据库与操作系统基础。'],
 ['招聘推进阶段','核对实际面试安排、Offer 与课程资格。未明确的日期保持待确认。'],
 ['取得合适实习后','按具体实习路线完成正式审批、入职手续、日志和考核。']
 ].map(([h,b])=>'<article><h3>'+e(h)+'</h3><p>'+e(b)+'</p></article>').join('')+'</div>'+notice('实际时间线','学校 Timeline 和 PMS 的实时通知仍在私有原站及官方系统查看。')}
function sources(){return heading('资料与维护','静态前端 · GitHub Pages · 人工维护')+
 section('链接',grid([card('官方入口','<p>招聘、课程及报名正式信息以学校系统为准。</p><div class="row">'+anchor(d.pms,'PMS',true)+anchor(d.canvas,'Canvas',true)+'</div>'),card('原私有实习中心','<p>登录后资料、岗位细节、历史工作、志愿、旧备份和课程报告仍保留于原站。</p>'+privateLink('sources','原站资料页')),card('GitHub 源码','<p>公开工作台的任务、场次及训练内容集中维护在 data.js。</p>'+anchor('https://github.com/qikaiding/campus-desk/tree/main/internship','查看源码',true))]))+
 section('数据维护原则',card('定期人工核查',list(['需要更新时由 ChatGPT 按用户要求核对最新 PMS；不自动登录或提交。','仅公开一般准备、用户提供的场次与待办；登录后取得的明细不写入公开仓库。','导入后可加密保存到当前浏览器，刷新后需输入密码解锁；明文只在当前页面内存。','原 Sites 暂时保留。总工作台链接由对应维护者统一更新。'])))}
const pages={overview,tasks:tasksPage,pms:pmsPage,workshops:workshopsPage,prep,skills,interviews,course,offers,timeline,sources};
function render(){let route=(location.hash.match(/^#\/([a-z]+)/)||[])[1]||'overview';if(route==='job')route='jobs';if(!pages[route]&&!Vault.available(route))route='overview';$('nav').innerHTML=nav.map(([id,icon,title])=>'<a class="nav-link '+(id===route?'active':'')+'" href="#/'+id+'"><span aria-hidden="true">'+icon+'</span>'+title+'</a>').join('');$('updated').textContent='更新于 '+d.updated;$('page').innerHTML=Vault.available(route)?Vault.page(route):pages[route]()+Vault.supplemental(route);document.querySelector('.sidebar').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='task-query'){taskQuery=t.value;$('task-list').innerHTML=taskResults()}});
document.addEventListener('change',ev=>{const t=ev.target;if(t.id==='task-filter'){taskFilter=t.value;$('task-list').innerHTML=taskResults()}else if(t.id==='task-type'){taskType=t.value;$('task-list').innerHTML=taskResults()}else if(t.id==='workshop-filter'){workshopFilter=t.value;$('workshop-table').innerHTML=sessionTable()}});
document.addEventListener('click',ev=>{if(ev.target.id==='menu'){const open=document.querySelector('.sidebar').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))}});
window.addEventListener('hashchange',()=>{Vault.resetFilters();render();window.scrollTo(0,0)});render();
