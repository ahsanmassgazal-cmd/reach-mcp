/**
 * Remote Hosted API Client for Reach MCP Thin Client
 * Forwards requests to the hosted Reach API endpoint.
 */
export interface RemoteClientConfig {
    baseUrl?: string;
    apiKey?: string;
}
export declare class ReachHostedClient {
    private baseUrl;
    private apiKey?;
    constructor(config?: RemoteClientConfig);
    callTool(name: string, args?: Record<string, any>): Promise<any>;
}
