#!/usr/bin/env bash
# Pack the Claude Desktop MCPB. mcpb pack validates the manifest schema.
# Output is gitignored (*.mcpb). This script does not submit to Anthropic.
set -euo pipefail
cd "$(dirname "$0")"
npx -y @anthropic-ai/mcpb pack
if [[ -f dxt.mcpb && ! -f heir.mcpb ]]; then
  mv dxt.mcpb heir.mcpb
elif [[ -f dxt.mcpb ]]; then
  mv -f dxt.mcpb heir.mcpb
fi
if [[ ! -f heir.mcpb ]]; then
  echo "pack.sh: expected heir.mcpb (or dxt.mcpb) after mcpb pack" >&2
  ls -la . >&2
  exit 1
fi
echo "Packed: $(pwd)/heir.mcpb"
