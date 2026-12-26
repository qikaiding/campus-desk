window.CS3402_DATA = {
  "updated": "2026-12-27",
  "semester": {
    "teachers": "Qian ZHOU / Xiaoyue MA",
    "schedule": "周三 09:00–11:50（此前课表记录，开学后核实）",
    "assessment": "待确认：Sem B 正式 Course Outline、考核比例、各项作业与截止日期。",
    "scope": "待确认：实际讲义顺序、考试形式和范围。",
    "reference": "Sem A（Liao Jing）：Coursework 40%（Midterm 25%，3 次 Homework 15%）；Final 60%。仅作参考。"
  },
  "stages": [
    {
      "name": "数据库设计",
      "subtitle": "从需求到关系数据库",
      "color": "#355db0"
    },
    {
      "name": "查询与操作",
      "subtitle": "SQL 与 Relational Algebra",
      "color": "#147f81"
    },
    {
      "name": "存储与索引",
      "subtitle": "理解数据的磁盘存取机制",
      "color": "#ad6b35"
    },
    {
      "name": "事务与并发",
      "subtitle": "正确性、一致性与恢复",
      "color": "#7864a9"
    }
  ],
  "topics": [
    {
      "id": "intro",
      "stage": 0,
      "name": "数据库与 DBMS 基础",
      "en": "Database & DBMS",
      "pages": "Lecture PDF 1–47",
      "practice": "Practice 1（第 1–2 页）",
      "goal": "理解 DBMS、Schema / Instance、数据独立性、三层架构。",
      "action": "阅读讲义；自己解释 DBMS 相对文件系统的优势。",
      "test": "能区分 schema 与 instance，并说明三层架构。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "er",
      "stage": 0,
      "name": "ER Model 与关系映射",
      "en": "Entity–Relationship & Relational Model",
      "pages": "Lecture PDF 48–101",
      "practice": "Practice 1–2（第 1–9 页）；HW1 Q A",
      "goal": "掌握 Entity、Relationship、Cardinality、Participation、Weak Entity、ER-to-Relational Mapping。",
      "action": "徒手为课程选修系统画 ER Diagram，再转为关系表，标记 PK / FK。",
      "test": "独立处理 1:1、1:N、M:N 和弱实体；完成 HW1 Q A。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "integrity",
      "stage": 0,
      "name": "完整性约束",
      "en": "Integrity Constraints",
      "pages": "Lecture PDF 102–143",
      "practice": "Practice 3（第 10–12 页）",
      "goal": "理解 Domain、Key、Entity Integrity、Referential Integrity 和更新冲突。",
      "action": "分析 Insert / Delete / Update 是否违反约束，说明处理策略。",
      "test": "给定关系和数据，准确判断约束是否违反。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "normal",
      "stage": 0,
      "name": "函数依赖与规范化",
      "en": "Functional Dependency & Normalization",
      "pages": "Lecture PDF 144–177",
      "practice": "Practice 4（第 13–16 页）；HW1 Q B",
      "goal": "掌握 Attribute Closure、Candidate Key、1NF、2NF、3NF、BCNF 与分解。",
      "action": "手算属性闭包，找最小候选键；逐级检查范式与分解理由。",
      "test": "独立完成候选键、最高范式判断和分解。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "sql1",
      "stage": 1,
      "name": "SQL 基础",
      "en": "DDL / DML / DQL",
      "pages": "Lecture PDF 178–218",
      "practice": "Lab 1；Lab 2（基础查询部分）",
      "goal": "掌握 CREATE TABLE、约束定义、INSERT、UPDATE、DELETE、SELECT、WHERE。",
      "action": "在练习数据库中建 Student / Course 表，插入测试数据，编写简单查询。",
      "test": "不看讲义写出建表、数据修改和查询语句并解释结果。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "sql2",
      "stage": 1,
      "name": "SQL 进阶查询",
      "en": "Joins, Subqueries & Aggregation",
      "pages": "Lecture PDF 219–251",
      "practice": "Practice 5（第 17–18 页）；Lab 2；excercise05.pdf",
      "goal": "掌握 JOIN、嵌套查询、聚合、GROUP BY、HAVING、NULL 等。",
      "action": "按 Practice 5 的 Student / Course / Teacher / Sc 模型逐个写查询并核对结果。",
      "test": "能独立决定 JOIN、子查询、分组及 HAVING 的适用场景，注意 NULL 语义。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "algebra",
      "stage": 1,
      "name": "关系代数",
      "en": "Relational Algebra",
      "pages": "Lecture PDF 252–306",
      "practice": "Practice 7（第 19–21 页，解答页标题有编号差异）",
      "goal": "掌握 Select σ、Project π、Rename ρ、集合运算、Cartesian Product、Join 和 Division。",
      "action": "把 SQL 查询转换成关系代数，写出中间关系。",
      "test": "能从文字需求独立写出关系代数表达式并解释中间结果。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "files",
      "stage": 2,
      "name": "文件组织与 Hashing",
      "en": "File Organization & Hashed Files",
      "pages": "Lecture PDF 307–345",
      "practice": "Practice 8（第 22–24 页）",
      "goal": "理解存储介质、Block、Blocking Factor、Heap / Sorted Files、Extendible Hashing。",
      "action": "计算记录与 Block 数；手推 Bucket Split、Global Depth 和 Local Depth。",
      "test": "能求文件占用与访问代价，并画出 Extendible Hashing 目录。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "index",
      "stage": 2,
      "name": "索引与 B+ Tree",
      "en": "Indexing Techniques",
      "pages": "Lecture PDF 346–397",
      "practice": "Practice 9（第 25–27 页）",
      "goal": "理解 Primary / Secondary / Clustering Index、多级索引和 B+ Tree。",
      "action": "计算索引层数和访问次数，手推 B+ Tree 插入、分裂、删除、借位与合并。",
      "test": "能区分索引与文件组织，并完整画出更新结果。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    },
    {
      "id": "trans",
      "stage": 3,
      "name": "事务、并发与恢复",
      "en": "Transaction Management, Concurrency Control & Recovery",
      "pages": "Lecture PDF 398–435",
      "practice": "Practice 10（第 28 页）；Final 回忆",
      "goal": "理解 ACID、Schedule、Conflict Serializability、Precedence Graph、Wait-for Graph、Recoverable / Cascadeless / Strict 与 Recovery。",
      "action": "分析读写冲突和优先图；区分死锁检测与串行化判断，分类 Schedule。",
      "test": "根据 Schedule 独立判定输出、冲突可串行性、可恢复性及严格性。",
      "checks": [
        false,
        false,
        false
      ],
      "notes": ""
    }
  ],
  "tasks": [
    {
      "id": "t1",
      "title": "开始预习：DBMS 基础与 ER Model",
      "detail": "Lecture 1–101；先理解概念再做 Practice 1。",
      "topic": "intro",
      "priority": "高",
      "status": "待办",
      "due": ""
    },
    {
      "id": "t2",
      "title": "练习 ER-to-Relational Mapping",
      "detail": "完成 Practice 2，HW1 Q A 留作自测。",
      "topic": "er",
      "priority": "高",
      "status": "待办",
      "due": ""
    },
    {
      "id": "t3",
      "title": "搭建 SQL 练习环境",
      "detail": "参考 Lab 1 / OJ User Manual；开学后核实 Oracle 与 OJ 登录安排。",
      "topic": "sql1",
      "priority": "中",
      "status": "待办",
      "due": ""
    },
    {
      "id": "t4",
      "title": "开学后核对 Sem B 教学安排",
      "detail": "确认 Zhou Qian / Ma Xiaoyue 正式讲义、考核比例、课表、作业与考试范围。",
      "topic": "",
      "priority": "高",
      "status": "待办",
      "due": ""
    },
    {
      "id": "t5",
      "title": "整理纸质 Studocu 往年卷",
      "detail": "先建立清单，学完核心知识后再限时训练，无需现在刷卷。",
      "topic": "",
      "priority": "低",
      "status": "待办",
      "due": ""
    }
  ],
  "logs": [],
  "resources": [
    {
      "category": "核心讲义",
      "file": "3402semA LiaoJing's Lec.pdf",
      "detail": "435 页，Ch1–10。学习路线页码为合并 PDF 实际页码。",
      "use": "逐章预习"
    },
    {
      "category": "习题",
      "file": "3402semA LiaoJing's Practice.pdf",
      "detail": "28 页，Practice 1–5、7–10，部分附解答。",
      "use": "学完后独立练习"
    },
    {
      "category": "习题",
      "file": "excercise05.pdf",
      "detail": "2 页，Student / Course / Teacher / Sc，SQL 查询。",
      "use": "SQL 进阶"
    },
    {
      "category": "实验",
      "file": "Lab1.pdf",
      "detail": "9 页，Oracle / SQL*Plus；建表、修改、简单查询。",
      "use": "实际操作"
    },
    {
      "category": "实验",
      "file": "Lab2.pdf",
      "detail": "8 页，查询、算术表达式、函数及 SQL*Plus。",
      "use": "实际操作"
    },
    {
      "category": "工具",
      "file": "OJ User Manual.pdf",
      "detail": "6 页，OJ 登录与 Practice Mode；开学后确认可用性。",
      "use": "环境准备",
      "url": "https://oj.cs.cityu.edu.hk/d/cs3402/"
    },
    {
      "category": "工具",
      "file": "Instruction+for+Installing+rlwrap.pdf",
      "detail": "1 页，School gateway 上配置 rlwrap，改善 SQL*Plus 编辑体验。",
      "use": "按需配置"
    },
    {
      "category": "作业",
      "file": "HW1.png / Liao's homework1_sol.pdf",
      "detail": "ER Diagram、Relational Schema、Functional Dependencies；作业解答 4 页。",
      "use": "阶段自测"
    },
    {
      "category": "考试",
      "file": "Liao's midterm_sol.pdf",
      "detail": "15 页，2026/27 Sem A Midterm，2 小时、5 题，开卷纸笔。",
      "use": "基础阶段后"
    },
    {
      "category": "考试",
      "file": "CS3402期末考试经验（语音转写）.pdf",
      "detail": "室友口述 6 类题；操作题为主，题量大，强调熟练度。",
      "use": "方向参考"
    },
    {
      "category": "考试",
      "file": "Studocu 往年试卷（纸质）",
      "detail": "室友提供，尚未数字化，年份及具体内容待登记。",
      "use": "后期训练"
    }
  ],
  "exam": [
    [
      "ER Diagram",
      "与期中接近；练习建模及约束表达。"
    ],
    [
      "Relational Model & Integrity Constraints",
      "ER-to-Relational Mapping 与数据约束判断。"
    ],
    [
      "Normalization",
      "Candidate Key、1NF、2NF、3NF、BCNF。"
    ],
    [
      "SQL & Relational Algebra",
      "按提示步骤写代数表达式；SQL 查询需要熟练。"
    ],
    [
      "File Organization & Indexing",
      "Extendible Hashing、B+ Tree 插入删除、文件占用 Block 数计算（类似 Homework 3 Q1）。"
    ],
    [
      "Transactions & Concurrency",
      "Schedule 输出、Serializability、Wait-for Graph、Recoverable / Strict；注意区分优先图与死锁图。"
    ]
  ]
};
