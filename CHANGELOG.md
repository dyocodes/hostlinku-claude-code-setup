# Changelog

## 0.2.0 - 2026-12-25

- Removed retired `configs/settings.economy.json` and Economy mode references (one API key now accesses all active Dedicated and Performance models).
- Updated `configs/settings.performance.json`, `configs/vscode-settings.json`, `scripts/export-env.sh`, and `.env.example` to `claude-opus-5-5`, `claude-sonnet-5-5`, and `claude-haiku-5-5`.
- Added `configs/settings.flagship-5-6.json` (`claude-opus-5-6`, `claude-sonnet-5-6`, `claude-haiku-5-5`) and `configs/settings.dedicated-deepseek.json` (Dedicated direct GPU lane: `deepseek-v4-1-flash-*`).
- Added Windows PowerShell helper `scripts/export-env.ps1` and unset conflicting Anthropic/OAuth/Bedrock/Vertex/Foundry env vars in both shell helpers.
- Added `--count-only` free check and `x-request-id` logging to `scripts/verify-claude-code.mjs`.
- Added official `setup.hostlinku.com/claudecode.{sh,ps1}` quick-install commands and updated Console/docs URLs.

## 0.1.0 - 2026-11-18

- Initial release.
- Ready-to-use `settings.json` templates for Economy and Performance Service Modes (`configs/`).
- VS Code extension environment template (`configs/vscode-settings.json`).
- Shell export helper (`scripts/export-env.sh`) and dependency-free Node.js connection verifier (`scripts/verify-claude-code.mjs`) testing both `POST /v1/messages/count_tokens` and `POST /v1/messages`.
- Multilingual README (`en`, `id`, `ja`, `zh-CN`) and CI validation workflow.
