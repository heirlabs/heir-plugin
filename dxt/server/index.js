#!/usr/bin/env node
'use strict';

/**
 * Fallback launcher. Claude Desktop starts the server from
 * manifest.json mcp_config (`npx -y @morbidcorp/heir@2.0.5 stdio`).
 * This file exists so MCPB packers that require `entry_point` still
 * launch the same pinned stdio client.
 */
const { spawn } = require('node:child_process');

const PINNED = '@morbidcorp/heir@2.0.5';

const child = spawn('npx', ['-y', PINNED, 'stdio'], {
  stdio: 'inherit',
  env: process.env,
  shell: process.platform === 'win32',
});

child.on('error', (err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
