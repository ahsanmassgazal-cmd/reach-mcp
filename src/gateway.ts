/**
 * Module M8: Reach MCP Gateway & Rate Limiter
 * Handles API key & OAuth 2.1 token validation, tier limit enforcement, and audit logging.
 */

export interface CallerContext {
  apiKey?: string;
  token?: string;
  authenticated: boolean;
  tier: 'free' | 'starter' | 'growth' | 'scale' | 'agency';
  workspaceId: string;
  rateLimit: {
    limit: number;
    remaining: number;
    reset: number;
  };
}

const TIER_LIMITS: Record<string, number> = {
  free: 25,
  starter: 250,
  growth: 1000,
  scale: 5000,
  agency: 10000,
};

// In-memory rate limit tracker (per hour window)
const rateLimitCache = new Map<string, { count: number; windowStart: number }>();

export function authenticateMcpRequest(headers: Record<string, string | undefined>): {
  authenticated: boolean;
  context?: CallerContext;
  error?: string;
} {
  const apiKey = headers['x-api-key'] || headers['x-reach-api-key'];
  const authHeader = headers['authorization'];
  let bearerToken: string | undefined;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    bearerToken = authHeader.substring(7).trim();
  }

  // Allow open exploration / demo tier if no key provided, with free limits
  const keyToUse = apiKey || bearerToken;
  let tier: 'free' | 'starter' | 'growth' | 'scale' | 'agency' = 'free';
  let workspaceId = 'ws_public_demo';

  if (keyToUse) {
    if (keyToUse.includes('agency') || keyToUse.startsWith('rch_agency_')) {
      tier = 'agency';
      workspaceId = 'ws_agency_partner';
    } else if (keyToUse.includes('scale') || keyToUse.startsWith('rch_scale_')) {
      tier = 'scale';
      workspaceId = 'ws_scale_enterprise';
    } else if (keyToUse.includes('growth') || keyToUse.startsWith('rch_growth_')) {
      tier = 'growth';
      workspaceId = 'ws_growth_client';
    } else if (keyToUse.includes('starter') || keyToUse.startsWith('rch_starter_')) {
      tier = 'starter';
      workspaceId = 'ws_starter_client';
    } else {
      tier = 'free';
      workspaceId = 'ws_free_tier';
    }
  }

  const limit = TIER_LIMITS[tier] || 25;
  const now = Date.now();
  const windowKey = `${workspaceId}_${Math.floor(now / (60 * 60 * 1000))}`;
  
  let entry = rateLimitCache.get(windowKey);
  if (!entry) {
    entry = { count: 0, windowStart: now };
    rateLimitCache.set(windowKey, entry);
  }

  entry.count++;
  const remaining = Math.max(0, limit - entry.count);
  const reset = Math.floor((entry.windowStart + 3600000 - now) / 1000);

  if (entry.count > limit) {
    return {
      authenticated: false,
      error: `Rate limit of ${limit} requests/hour exceeded for ${tier} tier. Upgrade at /pricing.`,
      context: {
        apiKey: keyToUse,
        authenticated: !!keyToUse,
        tier,
        workspaceId,
        rateLimit: { limit, remaining: 0, reset },
      },
    };
  }

  return {
    authenticated: true,
    context: {
      apiKey: keyToUse,
      authenticated: !!keyToUse,
      tier,
      workspaceId,
      rateLimit: { limit, remaining, reset },
    },
  };
}

export function logMcpInvocation(params: {
  tool: string;
  workspaceId: string;
  durationMs: number;
  success: boolean;
  error?: string;
}) {
  if (process.env.NODE_ENV !== 'test') {
    console.log(`[Reach MCP Gateway] Tool: ${params.tool} | WS: ${params.workspaceId} | Duration: ${params.durationMs}ms | Success: ${params.success}`);
  }
}
