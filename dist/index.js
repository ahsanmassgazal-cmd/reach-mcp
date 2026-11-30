"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FORBIDDEN_MCP_TOOLS = exports.MCP_TOOLS = void 0;
exports.handleMcpRequest = handleMcpRequest;
const lite_check_js_1 = require("./lite-check.js");
const client_js_1 = require("./client.js");
exports.MCP_TOOLS = [
    // 1. quick_check
    {
        name: 'quick_check',
        description: 'Instant local single-page inspection (50ms). Checks meta tags, H1, mobile WhatsApp/call links, and JSON-LD schema presence.',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Single web page URL to inspect' },
            },
            required: ['url'],
        },
    },
    // 2. audit_site
    {
        name: 'audit_site',
        description: 'Comprehensive outside website crawl, 80+ check evaluations, Reach Readiness scores, findings, and 3-phase action plan.',
        inputSchema: {
            type: 'object',
            properties: {
                url: { type: 'string', description: 'Target website URL (e.g. https://example.com)' },
                country: { type: 'string', description: 'Target country code (e.g. AE, SA, US, GB)' },
                max_pages: { type: 'number', description: 'Maximum pages to crawl (default 25)' },
            },
            required: ['url'],
        },
    },
    // 3. get_audit
    {
        name: 'get_audit',
        description: 'Retrieve full audit report details, category scores, and summary for an audit ID.',
        inputSchema: {
            type: 'object',
            properties: {
                audit_id: { type: 'string', description: 'Audit ID' },
            },
            required: ['audit_id'],
        },
    },
    // 4. get_findings
    {
        name: 'get_findings',
        description: 'List findings for an audit, filtered by category and severity.',
        inputSchema: {
            type: 'object',
            properties: {
                audit_id: { type: 'string' },
                category: { type: 'string', enum: ['findability', 'clarity', 'trust', 'speed', 'action', 'measurement'] },
                severity: { type: 'string', enum: ['critical', 'high', 'medium', 'low'] },
            },
            required: ['audit_id'],
        },
    },
    // 5. get_plan
    {
        name: 'get_plan',
        description: 'Retrieve 3-phase growth roadmap, top 3 priorities, and budget options for an audit.',
        inputSchema: {
            type: 'object',
            properties: {
                audit_id: { type: 'string' },
            },
            required: ['audit_id'],
        },
    },
    // 6. compare_audits
    {
        name: 'compare_audits',
        description: 'Compare two audits to calculate score progression, resolved issues, and regression alerts.',
        inputSchema: {
            type: 'object',
            properties: {
                audit_id_1: { type: 'string', description: 'Initial baseline audit ID' },
                audit_id_2: { type: 'string', description: 'Subsequent or current audit ID' },
            },
            required: ['audit_id_1', 'audit_id_2'],
        },
    },
    // 7. check_tracking
    {
        name: 'check_tracking',
        description: 'Verify status of Reach Tag, GA4, Search Console, Bing, and Clarity integrations.',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
            },
            required: ['site_id'],
        },
    },
    // 8. list_sites
    {
        name: 'list_sites',
        description: 'List all managed client sites accessible to the current API key.',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
    // 9. get_reach
    {
        name: 'get_reach',
        description: 'Retrieve full 7-step customer funnel metrics: Seen → Clicked → Visited → Engaged → Took Action → Lead → Customer.',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
                period_days: { type: 'number', description: 'Analysis window (7, 28, 90, 180 days)' },
            },
            required: ['site_id'],
        },
    },
    // 10. get_page_report
    {
        name: 'get_page_report',
        description: 'Retrieve performance, engagement, action counts, and top conversion triggers for a specific page path.',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
                page_path: { type: 'string', description: 'Page path, e.g. / or /services' },
            },
            required: ['site_id', 'page_path'],
        },
    },
    // 11. get_sources
    {
        name: 'get_sources',
        description: 'Get traffic and conversion attribution breakdown by source (Search, Direct, Social, Referral).',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
            },
            required: ['site_id'],
        },
    },
    // 12. get_search_queries
    {
        name: 'get_search_queries',
        description: 'Get top organic search queries, impressions, clicks, CTR, and landing page associations.',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
            },
            required: ['site_id'],
        },
    },
    // 13. set_targets
    {
        name: 'set_targets',
        description: 'Calculate and set 4-stage achievement targets (Days 1–7, 8–30, 31–90, 91–180) based on 28-day baseline.',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
                baseline_sessions: { type: 'number', description: 'Override baseline sessions count' },
            },
            required: ['site_id'],
        },
    },
    // 14. get_progress
    {
        name: 'get_progress',
        description: 'Get current target progress status: Ahead (≥110%), On track (90–110%), Building (<90%).',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
            },
            required: ['site_id'],
        },
    },
    // 15. list_actions
    {
        name: 'list_actions',
        description: 'List AI recommended action queue items, priority scores, and human approval status.',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
                status: { type: 'string', enum: ['pending', 'approved', 'applied', 'rejected'] },
            },
            required: ['site_id'],
        },
    },
    // 16. draft_action
    {
        name: 'draft_action',
        description: 'Generate copy-paste ready fix code (meta tags, JSON-LD schema, FAQ blocks) for a finding.',
        inputSchema: {
            type: 'object',
            properties: {
                finding_id: { type: 'string' },
                action_type: { type: 'string' },
                url: { type: 'string' },
            },
            required: ['finding_id'],
        },
    },
    // 17. request_approval
    {
        name: 'request_approval',
        description: 'Submit an action fix to the human approval inbox for web app review. MCP clients cannot self-approve.',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
                action_id: { type: 'string' },
                notes: { type: 'string' },
            },
            required: ['site_id', 'action_id'],
        },
    },
    // 18. weekly_report
    {
        name: 'weekly_report',
        description: 'Retrieve executive weekly summary, top 3 wins, funnel delta, and pending human approvals.',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
                locale: { type: 'string', enum: ['en', 'ar'], default: 'en' },
            },
            required: ['site_id'],
        },
    },
    // 19. get_alerts
    {
        name: 'get_alerts',
        description: 'Fetch active anomaly alerts (e.g. actions drop >30%, sessions drop >40%).',
        inputSchema: {
            type: 'object',
            properties: {
                site_id: { type: 'string' },
            },
            required: ['site_id'],
        },
    },
    // 20. get_usage
    {
        name: 'get_usage',
        description: 'Get current API key rate limit usage, assigned tier quota, and reset timestamp.',
        inputSchema: {
            type: 'object',
            properties: {},
        },
    },
];
exports.FORBIDDEN_MCP_TOOLS = [
    'approve_action',
    'apply_action',
    'rollback_action',
    'approve_weekly_summary',
];
async function handleMcpRequest(request, context) {
    const { jsonrpc, id, method, params } = request;
    if (method === 'tools/list') {
        return {
            jsonrpc: '2.0',
            id,
            result: { tools: exports.MCP_TOOLS },
        };
    }
    if (method === 'resources/list') {
        return {
            jsonrpc: '2.0',
            id,
            result: {
                resources: [
                    { uri: 'reach://sites', name: 'Managed Sites', mimeType: 'application/json' },
                    { uri: 'reach://audits/{id}', name: 'Audit Report', mimeType: 'application/json' },
                    { uri: 'reach://funnel/{site_id}', name: 'Live Funnel Telemetry', mimeType: 'application/json' },
                    { uri: 'reach://weekly/{site_id}/latest', name: 'Weekly Executive Summary', mimeType: 'application/json' },
                ],
            },
        };
    }
    if (method === 'prompts/list') {
        return {
            jsonrpc: '2.0',
            id,
            result: {
                prompts: [
                    {
                        name: 'audit_and_plan',
                        description: 'Run outside audit and output 1-page executive growth roadmap.',
                        arguments: [{ name: 'url', required: true }],
                    },
                    {
                        name: 'weekly_review',
                        description: 'Evaluate target progress, highlight biggest funnel drop-offs, and queue 3 corrective actions.',
                        arguments: [{ name: 'site_id', required: true }],
                    },
                    {
                        name: 'fix_action',
                        description: 'Generate code or schema fix for a finding and prepare it for human approval.',
                        arguments: [{ name: 'finding_id', required: true }],
                    },
                ],
            },
        };
    }
    if (method === 'tools/call') {
        const { name, arguments: args } = params;
        // Hard Security Rule: MCP clients cannot approve or apply actions/summaries
        if (exports.FORBIDDEN_MCP_TOOLS.includes(name)) {
            return {
                jsonrpc: '2.0',
                id,
                error: {
                    code: 403,
                    message: 'Forbidden: MCP keys cannot approve or apply actions. Approvals must be performed in the web app by a logged-in human.',
                },
            };
        }
        // 1. quick_check: runs locally via lightweight standalone inspector
        if (name === 'quick_check') {
            try {
                const result = await (0, lite_check_js_1.runLiteQuickCheck)(args.url);
                return {
                    jsonrpc: '2.0',
                    id,
                    result: {
                        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
                    },
                };
            }
            catch (err) {
                return {
                    jsonrpc: '2.0',
                    id,
                    error: { code: -32603, message: 'quick_check failed: ' + err.message },
                };
            }
        }
        // 20. get_usage
        if (name === 'get_usage') {
            return {
                jsonrpc: '2.0',
                id,
                result: {
                    content: [{
                            type: 'text',
                            text: JSON.stringify({
                                tier: context?.tier || 'free',
                                limit_per_hour: context?.tier === 'agency' ? 10000 : context?.tier === 'scale' ? 5000 : context?.tier === 'growth' ? 1000 : context?.tier === 'starter' ? 250 : 25,
                                authenticated: !!context?.authenticated,
                                timestamp: new Date().toISOString(),
                            }, null, 2),
                        }],
                },
            };
        }
        // Tools 2-19: Forward to hosted Reach API
        try {
            const client = new client_js_1.ReachHostedClient();
            const result = await client.callTool(name, args);
            return {
                jsonrpc: '2.0',
                id,
                result,
            };
        }
        catch (err) {
            return {
                jsonrpc: '2.0',
                id,
                error: { code: -32603, message: err.message },
            };
        }
    }
    return {
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Method not found: ${method}` },
    };
}
