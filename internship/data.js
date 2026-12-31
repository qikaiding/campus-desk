// Public-safe, manually maintained study and preparation data.
// No PMS-login-only records, account details, private files or personal identifiers.
window.INTERNSHIP = {
  updated: '2026-12-31',
  privateHub: 'https://cityu-internship-hub.delightfulcord64.chatgpt.site/',
  pms: 'https://pms.cs.cityu.edu.hk/pms/',
  canvas: 'https://canvas.cityu.edu.hk/',
  tasks: [
    ['profile','完善个人资料','PMS','high','todo','pms','按学院通知核对个人资料；在学校系统中处理。'],
    ['resume','制作并上传最新版英文简历','求职准备','high','todo','prep','通用版与目标岗位定制版。'],
    ['nol','确认适用的 NOL','PMS','high','todo','pms','个人文件仅在学校系统中提交。'],
    ['photo','确认个人照片是否适用','PMS','medium','todo','pms','按学院通知处理。'],
    ['jobs','定期核对实习招聘信息','岗位','high','doing','pms','用户要求人工查看、定期刷新，不自动同步。'],
    ['interest','筛选岗位并表达兴趣','岗位','high','todo','pms','核对官方页面和相关通知后处理。'],
    ['preferences','确定工作地点、工作时间及待遇偏好','PMS','medium','todo','pms','根据真实情况选择。'],
    ['shortlist','制定候选岗位清单','岗位','high','todo','pms','先读实际职责，再准备简历及面试。'],
    ['questions','做面试问题专项训练','求职准备','high','todo','interviews','结合项目与通用练习题；往届材料在原私有站。'],
    ['alerts','定期查看招聘与面试通知','岗位','high','todo','pms','关注邮件与学校系统。'],
    ['siemens-guest-20270114','参加 Siemens Mobility 实习介绍讲座','求职准备','high','todo','prep','2027-01-14（周四）12:00–12:30，BOC-R4057；主题 Introduction of Siemens Mobility Internship Works。了解数字化实习职责、技术要求及申请流程；是否参加以课程安排为准。'],
    ['ntt-guest-20270121','参加 NTT Com Asia 实习主题讲座','求职准备','high','todo','prep','2027-01-21（周四）12:00–12:30，BOC-R4057；主题 Introduction of NTT Intelligent AI Solutions。重点了解企业 AI 解决方案、工程岗位职责和实习机会；是否参加以课程安排为准。'],
    ['workshop-a','Workshop A · Working Smart','Workshop','medium','done','workshops','已参加；正式考勤以学院记录为准。'],
    ['workshop-b','Workshop B · Employment Contract','Workshop','medium','done','workshops','已参加；正式考勤以学院记录为准。'],
    ['workshop-c','Workshop C · Transition to Workplace','Workshop','medium','done','workshops','已参加；正式考勤和日期待最后核对。'],
    ['register-d','报名 Workshop D','Workshop','high','todo','workshops','必须参加；根据实际课表选场。'],
    ['attend-d','参加 Workshop D 模拟面试','Workshop','high','todo','workshops','入场、离场各刷卡。'],
    ['register-ef','选择并报名 Workshop E 或 F','Workshop','high','todo','workshops','二选一；结合课表。'],
    ['attend-ef','参加 Workshop E 或 F','Workshop','medium','todo','workshops','入场、离场各刷卡。'],
    ['attendance','核对 A/B/C 正式考勤','Workshop','high','todo','workshops','完成者无需默认补交；缺席者按学院通知处理。'],
    ['cv-evidence','整理真实项目经历与 STAR 成果','求职准备','high','todo','prep','不要编造贡献、指标或经历。'],
    ['english','练英文自我介绍与项目表达','求职准备','high','todo','interviews','录音后复盘清晰度、结构与用词。'],
    ['coding','练数据结构与 Coding 面试题','求职准备','high','todo','skills','独立完成，再口头说明思路和复杂度。'],
    ['backend','制作可复现的后端或数据小项目','求职准备','medium','todo','skills','API、数据库、测试及 README。'],
    ['os-db','补齐 OS 与数据库基础','求职准备','medium','todo','skills','按 Sem B 课程进度推进。'],
    ['route-credit','核对实习课号及学分资格','课程','high','todo','course','不要自行假定可以转换。'],
    ['route-160h','保留 CS3000 160 小时路线','课程','medium','todo','course','实习性质、时数和证明均需核实。'],
    ['offer-review','收到 Offer 后核对合同并回复','实习管理','high','later','offers','按正式通知规定的时限处理。'],
    ['offer-supervisor','入职后确认主管与学院联系人','实习管理','medium','later','offers','先核实职责、项目与汇报方式。'],
    ['offer-mid','准备中期反馈及成果记录','实习管理','medium','later','offers','按具体实习课程要求。'],
    ['offer-final','准备最终考核及实习报告','实习管理','medium','later','offers','按学院现行要求核查。'],
    ['skill-track','选择一个主攻方向并完成交付','求职准备','medium','todo','skills','优先质量和可复现性。'],
    ['mock-review','模拟面试后整理反馈','求职准备','medium','todo','interviews','针对实际反馈形成下一轮训练。'],
    ['work-evidence','整理工作性质、时长及证明','课程','medium','todo','course','由企业与学院按正式要求确认。'],
    ['work-log','核对工作日志与签字要求','实习管理','medium','later','offers','查看实际课程规定。'],
    ['assessment','核对阶段考核及提交安排','实习管理','medium','later','offers','不把未核实的日期当作截止。'],
    ['assessment-final','复核最终报告与考核','实习管理','medium','later','offers','保存获允许的证明。'],
    ['work-weekly','定期记录工作成果与反馈','实习管理','medium','later','offers','不要复制企业内部资料。']
  ].map(([id,title,category,priority,status,route,note])=>({id:'internship-'+id,title,category,priority,status,route:'#/'+route,note})),
  sessionRows: [
    ['D','01-25','12:00','14:00','LI-2411'],['D','01-26','12:00','14:00','BOC-R4009'],['D','01-27','11:00','13:00','BOC-R4009'],['D','01-28','15:00','17:00','BOC-R4009'],['D','01-29','11:00','13:00','LI-2411'],['D','01-29','15:00','17:00','LI-2411'],['D','02-15','11:00','13:00','LI-2411'],['D','02-16','11:00','13:00','LI-2411'],['D','02-18','15:00','17:00','LI-2411'],['D','03-01','11:00','13:00','LI-2411'],['D','03-02','11:00','13:00','LI-2411'],['D','03-04','12:00','14:00','LI-2411'],['D','03-05','15:00','17:00','LI-2411'],['D','03-09','12:00','14:00','LI-2411'],['D','03-11','11:00','13:00','LI-2411'],['D','03-15','15:00','17:00','LI-2411'],['D','03-16','15:00','17:00','BOC-R4009'],['D','03-17','11:00','13:00','LI-2411'],['D','03-18','15:00','17:00','LI-2411'],['D','03-19','15:00','17:00','LI-2411'],
    ['E','02-16','15:00','17:00','LI-2411'],['E','02-18','11:00','13:00','LI-2411'],['E','02-19','15:00','17:00','YEUNG-B5310'],['E','03-01','15:00','17:00','LI-2411'],['E','03-16','11:00','13:00','BOC-R4009'],['E','03-24','11:00','13:00','LI-2411'],['E','03-31','11:00','13:00','LI-2411'],['E','04-01','12:00','14:00','LI-2411'],['E','04-06','11:00','13:00','LI-2411'],['E','04-08','15:00','17:00','LI-2411'],
    ['F','02-15','15:00','17:00','LI-2411'],['F','02-17','11:00','13:00','LI-2411'],['F','02-19','11:00','13:00','LI-2411'],['F','03-02','15:00','17:00','LI-2411'],['F','03-03','12:00','14:00','LI-2411'],['F','03-09','15:00','17:00','LI-2411'],['F','03-15','12:00','14:00','LI-2411'],['F','03-19','11:00','13:00','LI-2411'],['F','03-22','11:00','13:00','LI-2411'],['F','03-31','15:00','17:00','LI-2411']
  ],
  workshop: [
    {code:'A',title:'Working Smart in Internship',status:'已参加',items:[['岗位与成果','区分行业和工作职能。实习不仅为了职位名称，还要关注学习、实际贡献和可说明的成果。'],['优先级','确认要求、影响、负责人和截止时间。遇到依赖阻塞，提前说明尝试、风险与需要的决定。'],['证据','在不涉及保密资料的前提下，记录目标、行动、结果及反馈；结束前询问工作证明和推荐信。'],['职业支持','带目标岗位、CV 草稿和具体问题使用学校的职业辅导资源。']]},
    {code:'B',title:'Employment Contract',status:'已参加',items:[['Offer 比较','核对职责、工作时间、地点、报酬、学习安排和成长机会，不只看工资。'],['合同检查','核对雇佣主体、起止日期、试用期、加班、休假、付款、通知期、提前退出与返还条款。'],['澄清条件','若口头承诺和正式文书不一致，要求书面确认；实际回复期限以正式通知为准。'],['安全与许可','警惕招聘收费、代开账户、密码或验证码索取。工作许可和课程认可须分别确认；具体法律问题咨询官方渠道。']]},
    {code:'C',title:'Transition from University to Workplace',status:'已参加',items:[['任务沟通','汇报应包含已完成、下一步、阻塞风险及所需决定，不要发一次消息后消极等待。'],['职责澄清','遇到职责外任务，先确认工作范围、期限、优先级及支持，不急于答应或拒绝。'],['入职与反馈','明确角色、任务受益对象、汇报关系。主动要求具体反馈，再作小而实际的改进。'],['信息边界','邮件核对收件人和附件；不未经许可披露企业或客户资料。']]},
    {code:'D',title:'Mock Individual Interview for Career Success',status:'必修 · 待确认报名',items:[['提前训练','准备 60–90 秒英文介绍、2–3 个 STAR 项目故事、岗位动机、优势与不足、问题清单。'],['结束后复盘','记录问题、回答、反馈及下一次训练重点；进出均刷学生证。']]},
    {code:'E',title:'Workplace Scenarios & Solutions',status:'E/F 二选一',items:[['准备','先准备工作场景中的任务优先级、沟通和解决问题案例。具体内容待参加后总结。']]},
    {code:'F',title:'Workplace Survival: Working with Your Boss Across Generations',status:'E/F 二选一',items:[['准备','思考如何与不同沟通风格的主管合作，主动确认要求与反馈。具体内容待参加后总结。']]}
  ],
  skills: [
    {name:'软件工程 / 后端',focus:'Java、Python、HTTP、API、测试；先掌握一套技术栈。',artifact:'小型 API + 验证、错误处理、自动化测试和 README。',practice:['描述一次调试过程','解释接口与集合','实现 CRUD 与分页','记录测试及结果']},
    {name:'数据库 / 数据工程',focus:'关系模型、SQL、JOIN、GROUP BY、数据质量，逐步补齐事务和索引。',artifact:'数据库模式与可复现数据管道。',practice:['设计主键外键','写 SQL 查询','验证重复及缺失数据','记录清洗与聚合流程']},
    {name:'AI / ML / Agent',focus:'Python、实验设计、基线、验证；实际完成才写入简历。',artifact:'小规模可复现实验，包含原始输出和质量评估。',practice:['定义任务和输入输出','比较基线','分析失败案例','撰写复现说明']},
    {name:'网络 / Cybersecurity',focus:'TCP/IP、HTTP、DNS、认证、权限、日志与基础威胁模型。',artifact:'授权环境的网络实验与风险排查报告。',practice:['解释网络协议','区分认证与授权','分析日志','说明安全边界']},
    {name:'Web / 全栈',focus:'HTML、CSS、JavaScript、前端状态、接口与服务端数据。',artifact:'可访问的静态界面或小型全栈应用。',practice:['完成页面布局','处理表单输入','连接测试 API','检查加载与错误状态']},
    {name:'测试 / SDLC / 工程协作',focus:'Git、测试场景、需求沟通、SDLC、UAT 与文档。',artifact:'测试方案和问题复现记录，附可核验改进。',practice:['写测试用例','重现缺陷','说明回归测试','整理功能及验收条件']}
  ],
  interview: [
    ['自我介绍','用 60–90 秒说明背景、方向、真实项目、本人贡献和与岗位的关系。'],
    ['岗位动机','公司和岗位有什么实际业务？你的哪项经历能够体现匹配？'],
    ['个人项目','说明问题、技术选型、本人贡献、失败与验证结果；能应对追问。'],
    ['团队协作','用 STAR 讲清一次沟通、冲突、责任划分或延期处理。'],
    ['代码调试','先复现；收集日志；缩小范围；构造测试；修复后回归。'],
    ['系统与数据库','从请求流程开始解释数据模型、SQL、异常及性能。'],
    ['英语澄清','Could you please clarify the expected result? · Let me show how I verified it.'],
    ['反向提问','了解实际任务内容、培训、项目分工、工作安排与考核方式。']
  ]
};
