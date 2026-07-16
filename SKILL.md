---
name: jz-site-observability
description: "统一处理站点统计、搜索收录、转化埋点、IndexNow、指标查询和性能诊断。 适用于接入站点统计和搜索、添加转化埋点、配置 IndexNow、查看站点指标、检查站点速度等请求。要求站点已有可验证部署；不负责首次发布、DNS 切流或应用构建。"
---

# jz-site-observability

根据用户目标只加载一条 action 流程。

## 启动规则

1. 把当前 `SKILL.md` 所在目录解析为 `<skill-dir>`；references、scripts 和 assets 都相对此目录定位。
2. 读取目标项目适用的 `AGENTS.md`、`CLAUDE.md` 或 `CODEX.md`。
3. 先区分只读检查、本地写入和外部写入；只有用户目标授权且 action 的门槛满足时才执行外部变更。
4. 不输出 token、secret、cookie、密码、私有账号或未脱敏 API 响应。
5. 要求站点已有可验证部署；不负责首次发布、DNS 切流或应用构建。

## Action 路由

| action | 用途 | 首先读取 |
| --- | --- | --- |
| `onboard` | 接入统计、搜索、Clarity 和 Sentry | `references/onboard.md` |
| `conversion` | 设计并实现转化漏斗事件 | `references/conversion.md` |
| `indexnow` | 添加 IndexNow key、URL 收集和提交 | `references/indexnow.md` |
| `metrics` | 读取多 provider 站点指标 | `references/metrics.md` |
| `speed` | 诊断 PageSpeed、CrUX 和 RUM | `references/speed.md` |

优先使用用户明确指定的 action。否则根据平台、输入对象和期望产物选择最小 action；只有选择会改变工作范围时才询问。

## Action 入口

### `onboard`

读取 `references/onboard.md`。只加载该 reference 明确要求的补充资料；如有确定性资源，按 reference 给出的路径调用。

### `conversion`

读取 `references/conversion.md`。只加载该 reference 明确要求的补充资料；如有确定性资源，按 reference 给出的路径调用。

### `indexnow`

读取 `references/indexnow.md`。只加载该 reference 明确要求的补充资料；如有确定性资源，按 reference 给出的路径调用。

### `metrics`

读取 `references/metrics.md`。只加载该 reference 明确要求的补充资料；如有确定性资源，按 reference 给出的路径调用。

### `speed`

读取 `references/speed.md`。只加载该 reference 明确要求的补充资料；如有确定性资源，按 reference 给出的路径调用。

## 完成汇报

说明所选 action、实际变更、验证证据、跳过项、阻塞项和需要人工处理的下一步。没有 live 验证的结果不要写成完成。
