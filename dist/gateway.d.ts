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
export declare function authenticateMcpRequest(headers: Record<string, string | undefined>): {
    authenticated: boolean;
    context?: CallerContext;
    error?: string;
};
export declare function logMcpInvocation(params: {
    tool: string;
    workspaceId: string;
    durationMs: number;
    success: boolean;
    error?: string;
}): void;
