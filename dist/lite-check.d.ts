/**
 * Lite Quick Check (Standalone, Zero Engine Dependencies)
 * Lightweight regex-based single page inspector for instant CLI/IDE diagnostics.
 */
export interface LiteCheckResult {
    url: string;
    has_title: boolean;
    title: string | null;
    title_length: number;
    has_meta_desc: boolean;
    meta_desc: string | null;
    meta_desc_length: number;
    has_h1: boolean;
    h1: string | null;
    has_schema: boolean;
    schema_types: string[];
    has_whatsapp: boolean;
    has_phone: boolean;
    status: 'ok' | 'warning' | 'error';
    warnings: string[];
}
export declare function runLiteQuickCheck(targetUrl: string): Promise<LiteCheckResult>;
