# Hostlinku Claude Code セットアップ

[![CI](https://github.com/dyocodes/hostlinku-claude-code-setup/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-claude-code-setup/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | [Bahasa Indonesia](README.id.md) | **日本語** | [简体中文](README.zh-CN.md)

[Hostlinku](https://hostlinku.com) 上で **Claude Code**（CLI / VS Code / JetBrains）を実行するための設定テンプレート、Bash / PowerShell ヘルパー、接続検証ツールです。

```bash
curl -fsSL https://setup.hostlinku.com/claudecode.sh | bash
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-claude-code.mjs --count-only
```

API キーは [Console → API Keys](https://console.hostlinku.cloud/api-keys/) で作成できます。`ANTHROPIC_BASE_URL` には `/v1` を付けないでください。

## ライセンス

[MIT](LICENSE)
