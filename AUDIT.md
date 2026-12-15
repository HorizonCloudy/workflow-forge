# AUDIT · workflow-forge

本文件记录第三方内容入库审计与自扫描点位声明。结论只写可核对的事实。

## sec-declared · 自扫描点位声明登记

本仓 `skills/workflow-forge/scripts/security_audit.py` 是安全分诊器本体。它的规则表（`RULES` 一类）里有检测用的正则字面量（`Invoke-Expression`、`urllib.request`、`fetch(`、`download` 等），自检夹具里也有故意拼出的网络与 shell 片段。这些字符串不是可执行的外联、下载或动态执行代码，而是「用来找这些东西的规则与测试数据」。

- 对象：`security_audit.py` 自身的规则表与自检夹具
- 日期：2026-12-15
- 方法：`grep` 定位 + 逐条阅读上下文
- 判定：误报；SEC-3 与 SEC-4 无真实风险
- 处置：按该脚本自己的行尾声明机制（`forge-declared:`）登记，复审期 2027-12-15
- 残留风险：无。规则表新增字面量或夹具改动后，需重新登记并复审

## 外部内容入库

暂无。引入外部 skill / 文档 / 代码时在此登记：对象、日期、方法、结论、残留风险。
