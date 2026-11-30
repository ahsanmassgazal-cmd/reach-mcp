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

export async function runLiteQuickCheck(targetUrl: string): Promise<LiteCheckResult> {
  const urlObj = new URL(targetUrl);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  const res = await fetch(urlObj.toString(), {
    headers: {
      'User-Agent': 'ReachMCP-LiteCheck/1.0 (+https://reach-ai-pilot.sigmamaxaisolutions.com)',
      'Accept': 'text/html,application/xhtml+xml',
    },
    signal: controller.signal,
  });
  clearTimeout(timeoutId);

  const html = await res.text();

  // 1. Title
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : null;

  // 2. Meta description
  const metaDescMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
                        html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const metaDesc = metaDescMatch ? metaDescMatch[1].trim() : null;

  // 3. H1
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : null;

  // 4. Schema (JSON-LD)
  const schemaMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const schemaTypes: string[] = [];
  for (const match of schemaMatches) {
    try {
      const parsed = JSON.parse(match[1]);
      if (parsed['@type']) {
        if (Array.isArray(parsed['@type'])) {
          schemaTypes.push(...parsed['@type']);
        } else {
          schemaTypes.push(parsed['@type']);
        }
      }
    } catch {
      // ignore invalid json-ld in lite check
    }
  }

  // 5. WhatsApp & Phone links
  const hasWhatsApp = /href=["'][^"']*(?:wa\.me|api\.whatsapp\.com|whatsapp:\/\/)[^"']*["']/i.test(html) ||
                      /whatsapp/i.test(html);
  const hasPhone = /href=["']tel:[^"']+["']/i.test(html);

  const warnings: string[] = [];
  if (!title) warnings.push('Missing <title> tag');
  if (!metaDesc) warnings.push('Missing meta description');
  if (!h1) warnings.push('Missing primary <h1> heading');
  if (schemaTypes.length === 0) warnings.push('No JSON-LD structured schema detected');
  if (!hasWhatsApp) warnings.push('No direct WhatsApp link detected');
  if (!hasPhone) warnings.push('No direct tel: tap-to-call link detected');

  return {
    url: targetUrl,
    has_title: !!title,
    title,
    title_length: title ? title.length : 0,
    has_meta_desc: !!metaDesc,
    meta_desc: metaDesc,
    meta_desc_length: metaDesc ? metaDesc.length : 0,
    has_h1: !!h1,
    h1,
    has_schema: schemaTypes.length > 0,
    schema_types: schemaTypes,
    has_whatsapp: hasWhatsApp,
    has_phone: hasPhone,
    status: warnings.length === 0 ? 'ok' : 'warning',
    warnings,
  };
}
