#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_1 = __importDefault(require("readline"));
const index_js_1 = require("./index.js");
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false,
});
rl.on('line', async (line) => {
    const trimmed = line.trim();
    if (!trimmed)
        return;
    try {
        const request = JSON.parse(trimmed);
        const response = await (0, index_js_1.handleMcpRequest)(request);
        console.log(JSON.stringify(response));
    }
    catch (err) {
        console.log(JSON.stringify({
            jsonrpc: '2.0',
            id: null,
            error: { code: -32700, message: 'Parse error: ' + err.message },
        }));
    }
});
