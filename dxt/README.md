# HEIR Claude Desktop Extension (sideload)

Source in this folder. Manifest spec is MCPB 0.3 (Anthropic renamed DXT → MCPB; `.dxt` still sideloads).

This is **sideload only** until a Claude Desktop directory listing is live.

## Pack

```bash
cd dxt
bash pack.sh
```

(`mcpb pack` is the current CLI; `dxt pack` is the old name.) The `.mcpb` archive is gitignored — do not commit it.

Do not put `HEIR_API_KEY` in the zip.

## Install

1. Create a key at https://heir.es/developers
2. Double-click `heir.mcpb` / `heir.dxt`, drag it onto Claude Desktop, or Settings → Extensions → Advanced → Install Extension
3. Paste the key into the `HEIR_API_KEY` field (secret). Never paste it into chat.

Requires Node.js ≥ 18 (`npx -y @morbidcorp/heir@2.0.5 stdio`). Vault plaintext never leaves the device. Not legal advice. Humans: https://heir.es/interview

## Privacy Policy

Canonical policy: https://heir.es/privacy. Contact: privacy@heir.es or logan@h3ir.com.

This Desktop extension is a local MCP launcher. It does not collect Claude chat history. Tool calls go to HEIR's first-party API (`https://api.heir.es`) using the `HEIR_API_KEY` you paste into extension settings (never into chat).

**Collection.** When you invoke a tool we receive the API key, the tool name, arguments needed to fulfill that call, and technical request metadata (IP, timestamps) for metering, abuse prevention, and reliability. We do not collect vault PIN, seed phrases, or vault plaintext — PIN `/load` is not an MCP tool. Vault plaintext never leaves the device.

**Storage.** API keys stay in Claude Desktop's secret store on your machine. HEIR stores key identity, usage metering, and server logs on first-party infrastructure used to run `api.heir.es`. Estate interview answers are not collected by this connector; humans start at https://heir.es/interview.

**Third-party sharing.** We do not sell personal information. Processors that help run the API (hosting, database, abuse/CDN) receive only what is needed to operate the service, as described at https://heir.es/privacy. This connector does not send tool payloads to other model vendors.

**Retention.** Metering and security logs are kept while the developer key is active and for security/abuse windows described in the canonical policy. Delete the key at https://heir.es/developers and/or uninstall the extension to stop further collection. Account deletion: privacy@heir.es.

**Contact.** privacy@heir.es, support@heir.es, logan@h3ir.com. Policy URL: https://heir.es/privacy.
