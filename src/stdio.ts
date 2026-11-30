#!/usr/bin/env node
import readline from 'readline';
import { handleMcpRequest } from './index.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  try {
    const request = JSON.parse(trimmed);
    const response = await handleMcpRequest(request);
    console.log(JSON.stringify(response));
  } catch (err: any) {
    console.log(JSON.stringify({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: ' + err.message },
    }));
  }
});
