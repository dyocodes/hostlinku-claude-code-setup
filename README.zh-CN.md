# Hostlinku Claude Code 配置指南

[![CI](https://github.com/dyocodes/hostlinku-claude-code-setup/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-claude-code-setup/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | **简体中文**

在 [Hostlinku](https://hostlinku.com) 上运行 **Claude Code**（CLI、VS Code、JetBrains）的配置模板、Bash / PowerShell 脚本与连接校验工具。

```bash
curl -fsSL https://setup.hostlinku.com/claudecode.sh | bash
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-claude-code.mjs --count-only
```

前往 [Console → API Keys](https://console.hostlinku.cloud/api-keys/) 创建 API Key。`ANTHROPIC_BASE_URL` 请勿添加 `/v1` 后缀。

## 许可证

[MIT](LICENSE)
