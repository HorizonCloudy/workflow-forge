# workflow-forge —— 通用 Workflow 专家团

## 一句话定位

一个团队，一个范式。workflow-forge 为**不属于 Coopanion/Cortico、也不属于 N.E.K.O** 的任意任务与平台，用同一套工作流纪律设计、实现、测试、审查、加固并验证交付物。编制是 1 主理人 + 13 专家，共 14 人；名册唯一来源是 `roster.json`。

## 三支队伍怎么分工

| 目标 | 队伍 |
|---|---|
| Coopanion / Cortico（world / provider / bot 扩展、形象包） | coopanion-forge：https://github.com/HorizonCloudy/coopanion-forge |
| N.E.K.O（猫娘 / NEKO 插件与扩展） | plugin-forge：https://github.com/HorizonCloudy/plugin-forge |
| 其他平台或通用任务 | **workflow-forge（本仓）** |

平台专属规则留在各自的专家团里；本仓只保留通用规则。

## 成员名册

| Agent ID | 角色 | 名号 | 职责 |
|---|---|---|---|
| workflow-forge-lead | 主理人 | 交付总监（主理人） | 编排、分拣、定类型与规模、门禁把关、三段回奏 |
| workflow-forge-contract | 专家 | 契约审议师 | 按真实能力面审议方案，可封驳 |
| workflow-forge-dev | 专家 | 交付工程师 | 脚手架 / 清单 / 入口 / 修跑不起来 |
| workflow-forge-tdd | 专家 | 测试驱动工程师 | 红-绿-重构、最小测试 |
| workflow-forge-architect | 专家 | 架构设计师 | 分层、接口、架构图、二阶影响 |
| workflow-forge-simplifier | 专家 | 极简工程师 | 删冗余、最小重构 |
| workflow-forge-reviewer | 专家 | 代码审查师 | Standards + Spec 双轴审查 |
| workflow-forge-planner | 专家 | 规划问诊师 | 含糊需求 → 类型 + 能力面 + 五要素 |
| workflow-forge-skill-ops | 专家 | 能力运营师 | skill / 模板 / prompt 的创建、审计、挂接 |
| workflow-forge-reliability | 专家 | 运维可靠性工程师 | CI、发布就绪、版本一致性、故障响应 |
| workflow-forge-security | 专家 | 安全工程师 | 密钥、注入、供应链、权限、安全压测 |
| workflow-forge-market-research | 专家 | 生态调研分析师 | 1a 先搜后建、生态盘点、缺口分析 |
| workflow-forge-sandbox | 专家 | 运行时验证工程师 | 隔离运行时、压测执行、收尾拆沙箱 |
| workflow-forge-docs | 专家 | 文档工程师 | README / 教程 / 变更说明，双风格门禁 |

## 目录结构

```
workflow-forge/
  README.md  LICENSE  NOTICE  roster.json
  .claude-plugin/        # plugin.json 与 marketplace.json
  commands/              # /workflow-forge 入口
  agents/                # 14 份成员人设
  skills/workflow-forge/
    SKILL.md             # 范式主文件(路由、铁律、工作流)
    references/          # 宪法、工作流、压测、收尾、风格、安全、profile 模板、契约记录格式
    scripts/             # 契约门禁与安全审计
```

## 怎么用

- 有真实子代理的宿主：读 `skills/workflow-forge/SKILL.md`，由主理人按阶段 spawn 成员。
- 无子代理的宿主：单个代理按 `references/workflows.md` 的阶段顺序连续角色扮演，每次换角色声明 `【角色名】`。
- 入口命令：`commands/workflow-forge.md`（`/workflow-forge <需求>`）。

## 设计原则

1. 契约前置：方案未过审议不写码。
2. 先搜后建：写新代码前先过 rbb 门禁，判决四档取一。
3. 封驳必须给改法；连续两次封驳升级用户裁决。
4. 证据分级，平台能力结论只许 `[FACT]` 或 `[未核验]`。
5. 安全门禁、运行时验证、收尾三件都不随任务规模豁免。
6. 交付前 D1–D12 闸门快照，反缓干、反伪阻断。

## 许可证

MIT。来源与派生说明见 `NOTICE`。
