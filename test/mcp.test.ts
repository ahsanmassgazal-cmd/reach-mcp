import { describe, it, expect } from 'vitest';
import { handleMcpRequest, MCP_TOOLS } from '../src/index.js';

describe('Reach MCP Server Protocol Suite', () => {
  it('lists all 20 registered tools with schemas', async () => {
    const res = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/list',
    });

    expect(res.result).toBeDefined();
    expect(res.result.tools.length).toBe(20);
    const names = res.result.tools.map((t: any) => t.name);
    expect(names).toContain('quick_check');
    expect(names).toContain('audit_site');
    expect(names).toContain('get_reach');
    expect(names).toContain('set_targets');
    expect(names).toContain('request_approval');
    expect(names).toContain('get_usage');
  });

  it('provides resources and prompts lists', async () => {
    const resResources = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 2,
      method: 'resources/list',
    });
    expect(resResources.result.resources.length).toBe(4);

    const resPrompts = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 3,
      method: 'prompts/list',
    });
    expect(resPrompts.result.prompts.length).toBe(3);
  });

  it('rejects forbidden approval and apply tool invocations with 403', async () => {
    const res = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: {
        name: 'approve_action',
        arguments: { action_id: 'a1' },
      },
    });

    expect(res.error).toBeDefined();
    expect(res.error.code).toBe(403);
    expect(res.error.message).toContain('Forbidden');
  });

  it('executes get_usage without remote server requirement', async () => {
    const res = await handleMcpRequest({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: {
        name: 'get_usage',
        arguments: {},
      },
    });

    expect(res.result).toBeDefined();
    const data = JSON.parse(res.result.content[0].text);
    expect(data.tier).toBe('free');
    expect(data.limit_per_hour).toBe(25);
  });
});
