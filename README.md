# HEIR

Honest MCP for jurisdictions and inheritance calculators.

This repository is the Cursor plugin (repo root) and the Claude Desktop extension source (`dxt/`). Runtime is the pinned npm package `@morbidcorp/heir@2.0.5` (stdio) or the hosted server `https://mcp.heir.es/mcp` (Streamable HTTP). Those surfaces expose different tools: npm stdio is the read-only capability projection; hosted MCP is jurisdictions and calculators.

Not legal or financial advice. Humans start at https://heir.es/interview

## Cursor

1. Install from Cursor Marketplace (HEIR) when listed, or add this folder as a local plugin (Settings → Plugins).
2. Plugins → Configure → set `HEIR_API_KEY` from https://heir.es/developers. Never paste the key into chat.

Cursor substitutes `${HEIR_API_KEY}` from plugin variables. Do not hardcode keys in `mcp.json`.

Requires Node.js ≥ 18 for the npx stdio client.

## Claude Desktop

From `dxt/`:

```bash
bash pack.sh
```

Sideload `heir.mcpb` (Settings → Extensions → Advanced → Install Extension). Sideload only; no Desktop directory listing yet. Paste the same developer key into `HEIR_API_KEY`. Never paste it into chat.

## Auth

Hosted MCP requires a developer API key (`Authorization: Bearer`). OAuth is not live on `mcp.heir.es`.

Unpaid / waitlist users: public jurisdiction tools only. This connector does not collect estate-interview answers. PIN `/load` is not an MCP tool. Vault plaintext is not exposed over MCP.

## Privacy

https://heir.es/privacy

## License

MIT + NO CLAUDE License (MITNC-1.0), a source-available license. See [LICENSE](LICENSE).
