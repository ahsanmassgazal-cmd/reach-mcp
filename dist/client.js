"use strict";
/**
 * Remote Hosted API Client for Reach MCP Thin Client
 * Forwards requests to the hosted Reach API endpoint.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReachHostedClient = void 0;
class ReachHostedClient {
    baseUrl;
    apiKey;
    constructor(config) {
        this.baseUrl = config?.baseUrl ||
            process.env.REACH_API_URL ||
            'https://reach-ai-pilot.sigmamaxaisolutions.com';
        this.apiKey = config?.apiKey || process.env.REACH_API_KEY;
    }
    async callTool(name, args = {}) {
        const url = `${this.baseUrl.replace(/\/$/, '')}/mcp`;
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'User-Agent': '@sigmamax/reach-mcp/1.0.0',
        };
        if (this.apiKey) {
            headers['Authorization'] = `Bearer ${this.apiKey}`;
            headers['x-api-key'] = this.apiKey;
        }
        const payload = {
            jsonrpc: '2.0',
            id: Date.now(),
            method: 'tools/call',
            params: {
                name,
                arguments: args,
            },
        };
        const res = await fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload),
        });
        if (!res.ok) {
            const errText = await res.text();
            let parsed;
            try {
                parsed = JSON.parse(errText);
            }
            catch {
                parsed = null;
            }
            throw new Error(parsed?.error?.message || `HTTP ${res.status}: ${errText}`);
        }
        const data = await res.json();
        if (data.error) {
            throw new Error(data.error.message || JSON.stringify(data.error));
        }
        return data.result;
    }
}
exports.ReachHostedClient = ReachHostedClient;
