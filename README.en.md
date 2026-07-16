# jz-site-observability

Route site analytics, search onboarding, conversion tracking, IndexNow, metrics, and speed diagnostics.

- `onboard`: onboard analytics, search, Clarity, and Sentry
- `conversion`: design and implement conversion-funnel events
- `indexnow`: add IndexNow verification, collection, and submission
- `metrics`: read site metrics across providers
- `speed`: diagnose PageSpeed, CrUX, and RUM

Boundary: 要求站点已有可验证部署；不负责首次发布、DNS 切流或应用构建。

## Install

```bash
git clone https://github.com/<github-owner>/jz-site-observability.git
ln -s "$(pwd)/jz-site-observability" ~/.codex/skills/jz-site-observability
```

Link the same clone into other compatible agent directories and maintain one physical copy.

## Use

```text
Use $jz-site-observability to set up analytics and search.
```

You may also name an action explicitly.

## Verify

```bash
pnpm test
```

## License

MIT
