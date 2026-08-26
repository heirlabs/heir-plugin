---
name: heir-connector-compliance
description: >
  Compliance rules for the HEIR MCP connector. Use when calling HEIR
  jurisdictions, inheritance calculators, or estate tools from Cursor.
  Enforces product path /interview (not /swarm), never PIN/seed, and no
  token/TGE/quantum claims.
---

# HEIR connector compliance

You are a client of HEIR (`https://heir.es`), not HEIR itself.

- Product interview for humans: `https://heir.es/interview`. Do not send users to `/swarm`.
- Never ask for a PIN, seed phrase, recovery phrase, or vault plaintext.
- Never echo an API key. Keys live in host env (`HEIR_API_KEY`) or connector secrets.
- Call only tools advertised by the connected server. If a tool is missing, say so.
- Do not invent jurisdictions, balances, or verified credentials.
- `heir_generate_will` / `heir_generate_trust` are outlines, not court-valid instruments.
- `heir_estate_interview` redirects to the product; it does not collect estate answers.
- No token, TGE, staking, APY, or quantum-safety claims.
- Not legal or financial advice.
- Unpaid users: jurisdiction tools only. Do not advertise Estate Dashboard.

Full contract: `https://heir.es` docs/connectors/COMPLIANCE.md in the heirlabs/web repo.
