# Hostlinku Claude Code Setup

[![CI](https://github.com/dyocodes/hostlinku-claude-code-setup/actions/workflows/ci.yml/badge.svg)](https://github.com/dyocodes/hostlinku-claude-code-setup/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**English** | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Configuration templates, Bash/PowerShell helpers, and a connection verifier for running **Claude Code** (CLI, VS Code, and JetBrains) on [Hostlinku](https://hostlinku.com) via `POST /v1/messages` and free `POST /v1/messages/count_tokens`.

## One-line launcher (`setup.hostlinku.com`)

```bash
# macOS / Linux / WSL
curl -fsSL https://setup.hostlinku.com/claudecode.sh | bash
# Then export HOSTLINKU_API_KEY and launch: ~/.hostlinku/claude
```

```powershell
# Windows PowerShell
irm https://setup.hostlinku.com/claudecode.ps1 | iex
```

## Manual templates (`configs/`)

One active API key from [Console → API Keys](https://console.hostlinku.cloud/api-keys/) accesses both **Performance** and **Dedicated** models. Copy one template into `~/.claude/settings.json` (global) or `.claude/settings.local.json` (project-local, gitignored):

- [`configs/settings.performance.json`](configs/settings.performance.json) — `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`
- [`configs/settings.flagship-5-6.json`](configs/settings.flagship-5-6.json) — `claude-opus-5-6`, `claude-sonnet-5-6`, `claude-haiku-5-5`
- [`configs/settings.dedicated-deepseek.json`](configs/settings.dedicated-deepseek.json) — Dedicated direct GPU lane (`deepseek-v4-1-flash-hyper`, `deepseek-v4-1-flash-fast`, `deepseek-v4-1-flash`)
- [`configs/vscode-settings.json`](configs/vscode-settings.json) — VS Code extension (`claudeCode.environmentVariables`)

Or source the shell helpers (they clear conflicting `ANTHROPIC_API_KEY` / OAuth / Bedrock / Vertex / Foundry env vars automatically):

```bash
HOSTLINKU_API_KEY=sk-your-api-key source scripts/export-env.sh
claude
```

```powershell
$env:HOSTLINKU_API_KEY = "sk-your-api-key"
. .\scripts\export-env.ps1
claude
```

**Important:** `ANTHROPIC_BASE_URL` has **no `/v1` suffix**. If you previously logged into Anthropic OAuth, run `/logout` inside `claude` first.

## Verify your connection

```bash
# Free token-count check (no USD charge; verifies 1M context auto-compact)
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-claude-code.mjs --count-only

# Full check (count_tokens + minimal /v1/messages call)
HOSTLINKU_API_KEY=sk-your-api-key node scripts/verify-claude-code.mjs
```

Inside `claude`, run `/status` and verify the API Base URL displays `https://api.hostlinku.com`.

## Troubleshooting

| Symptom | Cause & Fix |
|---|---|
| `401 authentication_error` | Saved Claude OAuth session overrides `ANTHROPIC_AUTH_TOKEN`. Run `/logout` and restart. |
| `404` on every call | Remove `/v1` from `ANTHROPIC_BASE_URL`. |
| `404 MODEL_NOT_FOUND` | Alias uses a retired or misspelled slug. Verify via `GET /v1/models`. |
| Output limit error | Set `CLAUDE_CODE_MAX_OUTPUT_TOKENS` within the model's `maxOutputTokens`. |

## Links

- Claude Code docs: <https://docs.hostlinku.com/integrations/claude-code>
- Multi-IDE & CLI setup hub: <https://github.com/dyocodes/hostlinku-ide-setup>
- Live Status: <https://status.hostlinku.com>

## License

[MIT](LICENSE)
