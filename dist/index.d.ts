import { CallerContext } from './gateway.js';
export declare const MCP_TOOLS: ({
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            url: {
                type: string;
                description: string;
            };
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            site_id?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            url: {
                type: string;
                description: string;
            };
            country: {
                type: string;
                description: string;
            };
            max_pages: {
                type: string;
                description: string;
            };
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            site_id?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            audit_id: {
                type: string;
                description: string;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            site_id?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            audit_id: {
                type: string;
                description?: undefined;
            };
            category: {
                type: string;
                enum: string[];
            };
            severity: {
                type: string;
                enum: string[];
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            site_id?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            audit_id: {
                type: string;
                description?: undefined;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            site_id?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            audit_id_1: {
                type: string;
                description: string;
            };
            audit_id_2: {
                type: string;
                description: string;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            site_id?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            site_id: {
                type: string;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            site_id?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required?: undefined;
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            site_id: {
                type: string;
            };
            period_days: {
                type: string;
                description: string;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            site_id: {
                type: string;
            };
            page_path: {
                type: string;
                description: string;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            period_days?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            site_id: {
                type: string;
            };
            baseline_sessions: {
                type: string;
                description: string;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            site_id: {
                type: string;
            };
            status: {
                type: string;
                enum: string[];
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            finding_id: {
                type: string;
            };
            action_type: {
                type: string;
            };
            url: {
                type: string;
                description?: undefined;
            };
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            site_id?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            action_id?: undefined;
            notes?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            site_id: {
                type: string;
            };
            action_id: {
                type: string;
            };
            notes: {
                type: string;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            locale?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            site_id: {
                type: string;
            };
            locale: {
                type: string;
                enum: string[];
                default: string;
            };
            url?: undefined;
            country?: undefined;
            max_pages?: undefined;
            audit_id?: undefined;
            category?: undefined;
            severity?: undefined;
            audit_id_1?: undefined;
            audit_id_2?: undefined;
            period_days?: undefined;
            page_path?: undefined;
            baseline_sessions?: undefined;
            status?: undefined;
            finding_id?: undefined;
            action_type?: undefined;
            action_id?: undefined;
            notes?: undefined;
        };
        required: string[];
    };
})[];
export declare const FORBIDDEN_MCP_TOOLS: string[];
export declare function handleMcpRequest(request: any, context?: CallerContext): Promise<any>;
