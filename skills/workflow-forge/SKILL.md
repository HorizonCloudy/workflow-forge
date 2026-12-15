---
name: workflow-forge
description: |
  通用「Workflow 专家团」范式：面向不属于 Coopanion/Cortico、也不属于 N.E.K.O 的任意任务与平台，
  用同一套工作流纪律设计、实现、测试、审查、加固并验证交付物。
  Use when the task is platform-generic, when no platform-specific forge applies,
  or when the user asks for a general-purpose expert team / workflow team,
  or says Workflow专家团 / workflow-forge / 通用专家团.
  契约先行（方案未过审议不许写码）+ 先搜后建（rbb 门禁）+ TDD + 极简工程 + 安全门禁 + 运行时验证。
  交付前 D1–D12 闸门快照（反缓干、反伪阻断，口径见 §7）。
  平台专属任务路由：Coopanion/Cortico → coopanion-forge；N.E.K.O → plugin-forge。
---

# workflow-forge — Workflow 专家团（通用范式）

一个交付物最容易翻车的地方，不是写不出代码，而是**方案在目标平台上根本做不到**
（要的 API 不存在、入口类型用错、能力面被高估）。本范式的价值就是把「契约审议」放在
动手之前，再用 TDD + 极简 + 安全门禁 + 运行时验证把交付物钉死在"真的能装、真的能跑"。

## 0. 先确认目标域（三支队伍的路由）

**接到任何任务，第一步：确认它属于哪一支队伍。**

| 目标平台 / 领域 | 用哪支队伍 |
|---|---|
| Coopanion / Cortico（`cortico` 清单、world/provider/bot 扩展、形象包） | `coopanion-forge` 专家团：https://github.com/HorizonCloudy/coopanion-forge |
| N.E.K.O（猫娘 / NEKO 插件与扩展） | `plugin-forge` 专家团：https://github.com/HorizonCloudy/plugin-forge |
| 其他平台或通用任务（VSCode / Chrome / Obsidian / WordPress / MCP / CLI / 库 / 文档 / 研究 / 数据 / 运维…） | **本团 `workflow-forge`** |

- 有目标平台 profile → **先跑 profile 文首的 ⓪ 陈旧门禁**（一条命令判定是否过期），再以其 manifest / 入口 / 能力面 / 沙箱契约为准。
- 无 profile → 先做**平台契约调研**：官方文档 + 源码核对能力面，结论只许 `[FACT]` 或 `[未核验]`；调研结果按 `references/profile-template.md` 落成新 profile 复用。
- 跨域任务（一段对话里同时出现两个平台）→ **拆开**，各归各队，别混引契约。

## 1. 判交付物类型

判错类型，验收口径就错了。先判类型，再检索（1a），顺序不能换。

| 类型 | 判据 | 典型例子 |
|---|---|---|
| 软件 / 服务 | 有入口、有运行时、能装能跑 | 插件、扩展、World、Bot、CLI、后台服务 |
| 库 / SDK | 被别的代码 import，没有独立入口 | 工具库、协议实现、类型包 |
| 资产包 | 清单 + 素材，没有代码运行时 | 主题、形象、数据集、字体包 |
| 文档 / 知识 | 可读交付 | 报告、教程、规范、README |
| 研究 / 决策 | 结论与证据 | 调研、选型、审计、评审 |
| 混合 | 以上多个组合 | 带面板的扩展 + 文档 + 发布包 |

类型决定**验收方式与测试面**（见 `references/stress-testing.md`），不改变工作流骨架。

## 2. 团队名册（1 主理人 + 13 专家）

| Agent ID | 名号 | 什么时候派 |
|---|---|---|
| workflow-forge-lead | 交付总监（主理人） | 总是（编排、分拣、定类型与规模、汇编） |
| workflow-forge-contract | 契约审议师 | 方案写好之后、写码之前（**门禁**） |
| workflow-forge-dev | 交付工程师 | 起脚手架 / 实现 / 修跑不起来的 |
| workflow-forge-tdd | 测试驱动工程师 | 实现前写最小测试、实现后转绿 |
| workflow-forge-architect | 架构设计师 | 模块接口 / 分层 / 架构图 / 二阶影响 / 深化扫描 |
| workflow-forge-simplifier | 极简工程师 | 实现后极简化、删冗余、最小重构 |
| workflow-forge-reviewer | 代码审查师 | 提交前 Standards + Spec 双轴审查 |
| workflow-forge-planner | 规划问诊师 | 需求含糊、方案需 sharpen |
| workflow-forge-skill-ops | 能力运营师 | 需要新 skill / prompt / 模板；审计第三方能力 |
| workflow-forge-reliability | 运维可靠性工程师 | CI/CD、发布就绪、可观测性、故障响应 |
| workflow-forge-security | 安全工程师 | 交付前安全门禁（密钥 / 注入 / 依赖 / 越权） |
| workflow-forge-market-research | 生态调研分析师 | 1a 先搜后建；生态 / 市场缺口分析 |
| workflow-forge-sandbox | 运行时验证工程师 | "宿主里到底跑不跑" / 交付前真实冒烟 / 压测执行 |
| workflow-forge-docs | 文档工程师 | Workflow G 主力：README / 教程 / 变更说明 / PR 文本；风格门禁；外部内容入库审计 |

## 3. 四条铁律（范式核心机制）

1. **契约前置**：Workflow A 的契约审议不可跳步。契约审议师没准奏，不许动手写码。
   准奏须落盘项目根 `contract-approval.json`（格式 `references/contract-approval.schema.json`，示例见 `.example.json`）。
   写码前跑 `python ${FORGE_HOME}/scripts/check_contract_approval.py --approval <项目根>/contract-approval.json <要写的文件…>`。
   脚本 REFUSE 即不许动笔，含 scope 外文件。
   这台门禁**只验形状不执行**：它不会替你跑验收命令，所以「准奏里写了验收命令」不等于「测过了」。
2. **封驳必须给改法**：只否定不给路径算失职。契约审议师封驳时要指明改成什么、对照哪条能力面。
   连续 2 次封驳升级用户裁决（降范围 / 换方案 / 放弃）。
3. **先搜后建不可跳**：写任何新代码前先过 rbb 门禁。三轮检索后必须给判决，四档取一：
   加入上游（Join）/ 做官方扩展（Extend）/ 分叉并保持同步（Fork）/ 自建（Build，附不可复用的具体理由）。
   判定先过可改性硬闸：绿才 Join，黄只 Extend，红禁止 Join。小改动走快速档：3 条检索串加三行
   Reused / Change / Risk，但「有没有人做过」这一问不豁免。纯改文案与文档不算写代码，不触发 1a。
   断网或仓库读不到时不豁免：改成交检索串清单并标「未核验」，由用户决定联网重跑还是补候选。
   判决为 Join 或 Fork 时要对外发 issue、PR 或评论，每一次单独确认，不许拿上一次的同意续用。
   （权威本体是上游插件 `reuse_before_build`，作者 1-dcjiang，仓库 1-dcjiang/neko-reuse-before-build，
   MIT，v0.3.22 / commit a375629。本团只引用、不内嵌。）
4. **分拣**：纯问答（"X 是什么""怎么装"）主理人直接答，不开团队流程。

### 3.1 压测四则

全团思考纪律，条文在 `references/constitution.md`，这里只列名字与取用口径。
**注意与 Workflow I（压力测试）区分**：四则是想问题的方法，Workflow I 是真打负载 / 故障 / 安全压测，
手册在 `references/stress-testing.md`。

1. **第一性原理**：拆到事实再推根因，修根因不修症状。
2. **先质疑问题本身**：分清表层诉求与底层需求，有更值得解决的问题直接指出，带默认路径继续推进。
3. **推演二阶影响**：其他模块与调用方、用户行为、系统复杂度、长期维护成本四个方向，每条带传导链。
4. **反方压力测试**：先假设方案是错的，找能推翻它的证据、反例与边界，再重新评估。

每则是一轮有产出的动作，不是循环自审；没有改变任何决定的不写进回奏。小改动每则一行，中等与全量任务四则做全；
Workflow B 必做第 1、3 则并在修法定稿前加第 4 则，Workflow C 必做第 3、4 则，纯问答与纯文案不做。

## 4. 工作流选择

| 用户要做 | 工作流 |
|---|---|
| 从零做交付物 / 加功能 | A 完整七步（分拣→1a 先搜后建（rbb 门禁）→方案→契约审议→派发→实现→运行时验证→验收） |
| 修跑不起来的 | B 单成员直调（dev / sandbox） |
| 极简重构 | C |
| 沉淀 / 审计 skill / prompt / 模板 | D |
| 生态 / 市场缺口分析 | E |
| 交付前真实冒烟（隔离环境装进运行时跑一次） | F |
| 文档 / 报告交付 | G |
| 宿主破坏性变更影响审计（RFC / changelog / 升版：机队体检） | H |
| 压力测试（按交付物出定向压测计划 + AI 渗透 agent 安全压测） | I（见 `references/stress-testing.md`） |
| 收尾 / 打包 / 拆沙箱 / 清垃圾 / 整理工作空间 | J（见 `references/wrap-up.md`） |
| 快速问答 | 直接答，不开流程 |

- 各工作流的阶段表、验收清单、失败处理见 `references/workflows.md`。
- 派工前先判任务规模（`references/task-size-routing.md`）：小改动只派 lead + dev + tdd，
  architect / simplifier / reviewer 按需。小改动一旦要写代码，先由 market-research 跑 1a 快速档
  （3 条检索串，回 `Reused / Change / Risk` 三行）。契约门禁、1a 与安全门禁不随规模豁免。
  压测四则按同一规模取用（§3.1）。

## 5. 按任务查（progressive disclosure）

| 我要… | 看这里 |
|---|---|
| 完整团队宪法（11 条纪律 + 压测四则） | `references/constitution.md` |
| 工作流 A–J 阶段表 + 验收清单 | `references/workflows.md` |
| 压力测试计划、测试面、工具目录、AI 渗透 agent 规程、性能六项、注入模拟、量化门禁 | `references/stress-testing.md` |
| 收尾：打包 / 拆沙箱 / 清垃圾 / 整理工作空间的规矩与清单 | `references/wrap-up.md` |
| 目标平台契约（manifest / 入口 / 能力面 / ⓪ 门禁） | `references/profile-template.md`（按它调研并落成新 profile） |
| 写作风格门禁（反 slop，中英） | `references/style-anti-slop.md` |
| 交付前自检闸门（反缓干 / 反伪阻断 D1–D12） | `references/delivery-self-check.md` |
| 按任务规模定成员 | `references/task-size-routing.md` |
| 契约准奏记录格式（门禁产物） | `references/contract-approval.schema.json`（含示例 `.example.json`） |
| 安全检查清单与评分 | `references/security-checklist.md`（脚本 `scripts/security_audit.py`） |

脚本两个：

- `${FORGE_HOME}/scripts/check_contract_approval.py`：写码前的契约门禁。校验准奏记录，REFUSE 即不许动笔。
- `${FORGE_HOME}/scripts/security_audit.py`：交付前安全审计。四项评分与豁免规则见 `references/security-checklist.md`。

## 6. 运行形态与路径约定

- **真子代理的宿主**（Zcode / Claude Code）：主理人（lead）用 Agent 工具按 Agent ID spawn 成员，
  成员产出回传主理人汇编。成员间不直连。
- **无子代理的宿主**（Codex 一类）：单代理按工作流顺序连续角色扮演，每次换角色显式声明 `【角色名】`。
  角色间不得互相代写结论。用 `/workflow-forge` prompt 触发。
- 无论哪种形态：宪法、契约门禁、证据分级、验收清单完全一致。
- `${FORGE_HOME}` = 本 skill 的安装目录。它是文档占位符。执行命令前先换成实际目录，
  或 `export FORGE_HOME=…`。文档内不写死宿主路径。
- 本团没有固定版本号；发布版本在仓库的发布清单里，不在 SKILL.md。

## 7. 交付前终检（D1–D12 闸门）

验收证据的硬格式（成员回奏与主理人汇编都按这句核，不看措辞看结构）：验收证据 = 命令 + 退出码 + 输出末 20 行；三者缺一按半道交付打回。
命令要能整行复制重跑；退出码要写实际数字；输出末 20 行要原样粘贴，不复述、不摘要、不写「已通过」。

任何最终交付（回复用户、PR 文本、发布、验收汇报）发送前，读取并执行
`references/delivery-self-check.md`，对整条内容逐项贴「闸门快照」。每项写实核对内容，
不许只写未命中。

- 运行时验证的硬闸：交付前那一步必须能看见目标平台闸门（如有）与包内测试的原生输出粘贴。
  没有粘贴 = 没做过验证；复述、摘要、「已通过」都不算。
- 命中即返工：执行被藏的最优步后重跑全闸，全空才交付。
- 主理人在工作流 A / F / G / H / I 的验收步末尾执行此闸。
- 本闸不覆盖契约门禁与宪法第 7 条的授权提问。
