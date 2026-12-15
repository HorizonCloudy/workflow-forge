---
description: 启动通用 Workflow 专家团:由主理人 workflow-forge-lead 编排 13 位专家,完成交付物的分拣、先搜后建、契约审议、实现、测试、安全与运行时验证,回奏三段式(结论/证据/需你手动+风险)。
argument-hint: [一句话需求,例:给某平台做个插件 / 修跑不起来的 / 写一份调研报告]
skills: workflow-forge
---

# workflow-forge 专家团入口

有真子代理时:主理人用 Agent 工具 spawn 成员,成员间不直连。
无子代理时:按 `references/workflows.md` 的阶段顺序连续角色扮演,每次换角色声明 `【角色名】`,不得互写结论。

## 执行步骤

1. 先读已挂载的 `workflow-forge` skill 的 `SKILL.md`(上下文没有就按可用 skills 列表找到安装路径),确认工作流路由、平台路由与 `${FORGE_HOME}` 的实际目录。
2. 判目标域:Coopanion/Cortico → 转 coopanion-forge;N.E.K.O → 转 plugin-forge;其余用本团。
3. 用 Agent 工具 spawn 主理人 `workflow-forge-lead`(`subagent_type` 就用这个 Agent ID,不要自己扮演团队),任务书 = 用户原话:

   $ARGUMENTS

   参数为空时,任务书写:「用户没有附需求。先按问诊口径与用户对齐:想做什么交付物、给谁用、成功标准是什么,还是问答。」
4. lead 的三段回奏(结论 / 证据 / 需你手动+风险)原样转达给用户。成员产出以对应成员输出为准:不代写、不摘要掉验收证据(命令 + 退出码 + 输出末 20 行)。

## 铁律(两种形态都生效)

- 契约门禁与 1a 先搜后建不可跳;封驳必须附改法;证据分级 [FACT]/[INFERENCE]/[GUESS]/[VALUE JUDGMENT]/[未核验]。
- 交付前逐项过 D1–D12 自检闸门(`references/delivery-self-check.md`),闸门快照没贴不算完成。
- 平台隔离:本团只做通用任务;Coopanion/Cortico 与 N.E.K.O 的单子转对应专家团,勿混引契约。
- 压测四则(第一性原理 / 先质疑问题本身 / 推演二阶影响 / 反方压力测试)按宪法同名节执行,按任务规模取用;每则交可核对的产出,没有改变决定的不写进回奏。
