# Dot-source before running `claude` in PowerShell:
#   $env:HOSTLINKU_API_KEY = "sk-your-api-key"
#   . .\scripts\export-env.ps1
#
# Note: ANTHROPIC_BASE_URL must NOT include a trailing /v1 suffix.

if (-not $env:HOSTLINKU_API_KEY -and -not $env:ANTHROPIC_AUTH_TOKEN) {
  throw "Set `$env:HOSTLINKU_API_KEY (or `$env:ANTHROPIC_AUTH_TOKEN) first."
}

Remove-Item Env:ANTHROPIC_API_KEY,Env:CLAUDE_CODE_OAUTH_TOKEN,Env:CLAUDE_CODE_USE_BEDROCK,Env:CLAUDE_CODE_USE_VERTEX,Env:CLAUDE_CODE_USE_FOUNDRY -ErrorAction SilentlyContinue
if (-not $env:ANTHROPIC_BASE_URL) { $env:ANTHROPIC_BASE_URL = "https://api.hostlinku.com" }
if (-not $env:ANTHROPIC_AUTH_TOKEN) { $env:ANTHROPIC_AUTH_TOKEN = $env:HOSTLINKU_API_KEY }
if (-not $env:ANTHROPIC_DEFAULT_OPUS_MODEL) { $env:ANTHROPIC_DEFAULT_OPUS_MODEL = "claude-opus-5-5" }
if (-not $env:ANTHROPIC_DEFAULT_SONNET_MODEL) { $env:ANTHROPIC_DEFAULT_SONNET_MODEL = "claude-sonnet-5-5" }
if (-not $env:ANTHROPIC_DEFAULT_HAIKU_MODEL) { $env:ANTHROPIC_DEFAULT_HAIKU_MODEL = "claude-haiku-5-5" }

Write-Host "Configured Claude Code -> $env:ANTHROPIC_BASE_URL (opus=$env:ANTHROPIC_DEFAULT_OPUS_MODEL, sonnet=$env:ANTHROPIC_DEFAULT_SONNET_MODEL, haiku=$env:ANTHROPIC_DEFAULT_HAIKU_MODEL)"
