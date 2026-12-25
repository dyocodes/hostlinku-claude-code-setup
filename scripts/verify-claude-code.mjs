#!/usr/bin/env node
// Verifies Hostlinku Anthropic Messages compatibility for Claude Code (zero dependencies, Node >= 18):
//   1. POST /v1/messages/count_tokens (free; required for 1M context auto-compact)
//   2. POST /v1/messages (skipped when --count-only is passed)
//
// Usage:
//   HOSTLINKU_API_KEY=sk-... node scripts/verify-claude-code.mjs --count-only   (free check)
//   HOSTLINKU_API_KEY=sk-... node scripts/verify-claude-code.mjs                (count_tokens + live message)

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(`Usage: HOSTLINKU_API_KEY=sk-... node scripts/verify-claude-code.mjs [options]
  --count-only   Test free POST /v1/messages/count_tokens only (no token charge)
  --help, -h     Show this help`);
  process.exit(0);
}

const token = process.env.ANTHROPIC_AUTH_TOKEN || process.env.HOSTLINKU_API_KEY;
if (!token) {
  console.error("Set ANTHROPIC_AUTH_TOKEN or HOSTLINKU_API_KEY before running.");
  process.exit(1);
}

const countOnly = args.includes("--count-only");
const base = (process.env.ANTHROPIC_BASE_URL ?? "https://api.hostlinku.com")
  .replace(/\/+$/, "")
  .replace(/\/v1$/, "");
const model = process.env.ANTHROPIC_DEFAULT_HAIKU_MODEL || process.env.HOSTLINKU_MODEL || "claude-haiku-5-5";

const headers = {
  "Content-Type": "application/json",
  "x-api-key": token,
  Authorization: `Bearer ${token}`,
  "anthropic-version": "2023-06-01",
  "User-Agent": "hostlinku-claude-code-setup/0.2.0",
};

const sampleMessages = [
  { role: "user", content: "Reply with exactly two words: connection ok." },
];

// 1. Free token counter check (no USD deduction)
const countRes = await fetch(`${base}/v1/messages/count_tokens`, {
  method: "POST",
  headers,
  body: JSON.stringify({ model, messages: sampleMessages }),
});

if (!countRes.ok) {
  console.error(`count_tokens failed HTTP ${countRes.status} (x-request-id=${countRes.headers.get("x-request-id") ?? "-"}): ${await countRes.text()}`);
  process.exit(1);
}
const countData = await countRes.json();
console.log(`count_tokens OK (x-request-id=${countRes.headers.get("x-request-id") ?? "-"}):`, countData);

if (countOnly) process.exit(0);

// 2. Live /v1/messages check
const msgRes = await fetch(`${base}/v1/messages`, {
  method: "POST",
  headers,
  body: JSON.stringify({
    model,
    max_tokens: 64,
    messages: sampleMessages,
  }),
});

if (!msgRes.ok) {
  console.error(`/v1/messages failed HTTP ${msgRes.status} (x-request-id=${msgRes.headers.get("x-request-id") ?? "-"}): ${await msgRes.text()}`);
  process.exit(1);
}

const msgData = await msgRes.json();
const text = msgData.content?.find((block) => block.type === "text")?.text ?? "";
console.log(`messages OK (x-request-id=${msgRes.headers.get("x-request-id") ?? "-"}):`, text.trim());
console.log("usage:", msgData.usage, "| hostlinku:", msgData.hostlinku);
