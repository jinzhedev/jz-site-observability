# jz-site-observability

统一处理站点统计、搜索收录、转化埋点、IndexNow、指标查询和性能诊断。

- `onboard`：接入统计、搜索、Clarity 和 Sentry
- `conversion`：设计并实现转化漏斗事件
- `indexnow`：添加 IndexNow key、URL 收集和提交
- `metrics`：读取多 provider 站点指标
- `speed`：诊断 PageSpeed、CrUX 和 RUM

边界：要求站点已有可验证部署；不负责首次发布、DNS 切流或应用构建。

## 安装

```bash
git clone https://github.com/<github-owner>/jz-site-observability.git
ln -s "$(pwd)/jz-site-observability" ~/.codex/skills/jz-site-observability
```

其它兼容 Agent 链接到同一个 clone，只维护这一份源码。

## 使用

```text
使用 $jz-site-observability 接入站点统计和搜索。
```

也可以明确 action：`使用 $jz-site-observability 的 speed action ...`。

## 结构

- `SKILL.md`：路由和公共约束
- `references/`：action 流程
- `scripts/`：按 action 分组的确定性脚本
- `assets/`：按 action 分组的模板和资源
- `evals/source-map.json`：旧文件迁移记录

## 验证

```bash
pnpm test
```

## License

MIT
