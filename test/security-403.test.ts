import { describe, it, expect } from 'vitest';
import { handleMcpRequest, MCP_TOOLS, FORBIDDEN_MCP_TOOLS } from '../src/index.js';

describe('MCP Security & Spec Verification', () => {
  it('strictly registers the exact 20 tools from REACH_MCP_SPEC.md', () => {
    const expectedTools = [
      'quick_check',
      'audit_site',
      'get_audit',
      'get_findings',
      'get_plan',
      'compare_audits',
      'check_tracking',
      'list_sites',
      'get_reach',
      'get_page_report',
      'get_sources',
      'get_search_queries',
      'set_targets',
      'get_progress',
      'list_actions',
      'draft_action',
      'request_approval',
      'weekly_report',
      'get_alerts',
      'get_usage',
    ];

    const registeredNames = MCP_TOOLS.map((t) => t.name);
    expect(registeredNames).toHaveLength(20);
    expect(registeredNames.sort()).toEqual(expectedTools.sort());
  });

  it('rejects approve_action with HTTP 403 Forbidden', async () => {
    const res = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: 'approve_action',
        arguments: { action_id: 'act_123', site_id: 'site_1' },
      },
    });

    expect(res.error).toBeDefined();
    expect(res.error.code).toBe(403);
    expect(res.error.message).toContain('Forbidden');
    expect(res.error.message).toContain('MCP keys cannot approve or apply actions');
  });

  it('rejects apply_action with HTTP 403 Forbidden', async () => {
    const res = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: {
        name: 'apply_action',
        arguments: { action_id: 'act_123', site_id: 'site_1' },
      },
    });

    expect(res.error).toBeDefined();
    expect(res.error.code).toBe(403);
    expect(res.error.message).toContain('Forbidden');
  });

  it('rejects rollback_action with HTTP 403 Forbidden', async () => {
    const res = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: {
        name: 'rollback_action',
        arguments: { action_id: 'act_123' },
      },
    });

    expect(res.error).toBeDefined();
    expect(res.error.code).toBe(403);
    expect(res.error.message).toContain('Forbidden');
  });

  it('rejects approve_weekly_summary with HTTP 403 Forbidden', async () => {
    const res = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: {
        name: 'approve_weekly_summary',
        arguments: { summary_id: 'sum_123' },
      },
    });

    expect(res.error).toBeDefined();
    expect(res.error.code).toBe(403);
    expect(res.error.message).toContain('Forbidden');
  });

  it('allows lite quick_check to run locally without remote dependency', async () => {
    const res = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: {
        name: 'quick_check',
        arguments: { url: 'https://example.com' },
      },
    });

    expect(res.result).toBeDefined();
    expect(res.result.content[0].type).toBe('text');
    const parsed = JSON.parse(res.result.content[0].text);
    expect(parsed.url).toBe('https://example.com');
    expect(parsed.has_title).toBe(true);
  });
});
