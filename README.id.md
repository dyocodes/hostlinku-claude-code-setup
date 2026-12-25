# Setup Claude Code di Hostlinku

[![CI](https://github.com/dyocodes/hostlinku-claude-code-setup/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-claude-code-setup/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | **Bahasa Indonesia** | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Template konfigurasi, helper Bash/PowerShell, dan skrip verifikasi untuk menjalankan **Claude Code** (CLI, VS Code, JetBrains) di [Hostlinku](https://hostlinku.com).

```bash
curl -fsSL https://setup.hostlinku.com/claudecode.sh | bash
```

```powershell
irm https://setup.hostlinku.com/claudecode.ps1 | iex
```

Satu API key dari [Console → API Keys](https://console.hostlinku.cloud/api-keys/) mengakses semua model aktif **Performance** (`claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`, atau seri `5-6`) maupun **Dedicated** (`deepseek-v4-1-flash-hyper`, `deepseek-v4-1-flash`).

```bash
# Cek count_tokens gratis (tanpa potongan saldo)
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-claude-code.mjs --count-only
```

## Lisensi

[MIT](LICENSE)
