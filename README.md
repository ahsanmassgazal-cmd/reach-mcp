# Reach MCP Server (`@sigmamax/reach-mcp`)

The official Model Context Protocol (MCP) server for **Reach AI Pilot** by Sigma Max AI Solutions (*SEO and visibility, from seen to customer.*)

Enables LLM agents to perform outside audits, track 7-step customer funnels (Seen → Clicked → Visited → Engaged → Took Action → Lead → Customer), manage conversion targets, draft schema fixes, and trigger automated weekly reviews.

> **Architecture:** This repository is the official thin client. It includes a local standalone `quick_check` tool (50ms single-page diagnostic) and connects to the secure hosted Reach AI Pilot API for comprehensive audits and funnel operations. Core proprietary crawling and scoring engines execute strictly within the hosted cloud infrastructure.

---

## 20 MCP Tools Specification

| Tool | Parameters | Description |
|---|---|---|
| `quick_check` | `url` | Instant local single-page inspection (50ms). Checks title, meta description, H1, WhatsApp CTA, and JSON-LD schema presence. |
| `audit_site` | `url`, `country`, `max_pages` | Comprehensive outside crawl, 80+ check evaluations, Reach Readiness scores, findings, and 3-phase action plan. |
| `get_audit` | `audit_id` | Retrieve full audit report details, category scores, and summary. |
| `get_findings` | `audit_id`, `category`, `severity` | List findings for an audit, filtered by category and severity. |
| `get_plan` | `audit_id` | Retrieve 3-phase growth roadmap, top 3 priorities, and budget options. |
| `compare_audits` | `audit_id_1`, `audit_id_2` | Compare two audits to calculate score progression, resolved issues, and regression alerts. |
| `check_tracking` | `site_id` | Verify status of Reach Tag, GA4, Search Console, Bing, and Clarity integrations. |
| `list_sites` | *(none)* | List all managed client sites accessible to current API key. |
| `get_reach` | `site_id`, `period_days` | Retrieve full 7-step customer funnel metrics (Seen → Clicked → Visited → Engaged → Took Action → Lead → Customer). |
| `get_page_report` | `site_id`, `page_path` | Retrieve performance, engagement, action counts, and top conversion triggers for a specific page path. |
| `get_sources` | `site_id` | Traffic and conversion attribution breakdown by source (Search, Direct, Social, Referral). |
| `get_search_queries` | `site_id` | Top organic search queries, impressions, clicks, CTR, and landing page associations. |
| `set_targets` | `site_id`, `baseline_sessions` | Calculate and set 4-stage achievement targets (Days 1–7, 8–30, 31–90, 91–180) based on 28-day baseline. |
| `get_progress` | `site_id` | Current target progress status: Ahead (≥110%), On track (90–110%), Building (<90%). |
| `list_actions` | `site_id`, `status` | List AI recommended action queue items, priority scores, and human approval status. |
| `draft_action` | `finding_id`, `action_type`, `url` | Generate copy-paste ready fix code (meta tags, JSON-LD schema, FAQ blocks) for a finding. |
| `request_approval` | `site_id`, `action_id`, `notes` | Submit an action fix to the human approval inbox for web app review. (MCP clients cannot self-approve). |
| `weekly_report` | `site_id`, `locale` | Retrieve executive weekly summary, top 3 wins, funnel delta, and pending human approvals. |
| `get_alerts` | `site_id` | Fetch active anomaly alerts (e.g. actions drop >30%, sessions drop >40%). |
| `get_usage` | *(none)* | Get current API key rate limit usage, assigned tier quota, and reset timestamp. |

> **Security & Zero-Touch Rule:** To safeguard production client infrastructure, `approve_action`, `apply_action`, `rollback_action`, and `approve_weekly_summary` are strictly forbidden over MCP. Any attempt to invoke approval/apply actions via MCP keys is rejected with `403 Forbidden`. Approvals must be executed in the Reach AI Pilot web dashboard by an authenticated human.

---

## Client Setup Guides

### 1. Claude Desktop Setup
Add the following to your `claude_desktop_config.json`:
- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "reach": {
      "command": "npx",
      "args": ["-y", "@sigmamax/reach-mcp"],
      "env": {
        "REACH_API_KEY": "rch_your_api_key_here",
        "REACH_API_URL": "https://reach-ai-pilot.sigmamaxaisolutions.com"
      }
    }
  }
}
```

### 2. Antigravity IDE Setup
In your Antigravity project configuration or settings:

```json
{
  "mcpServers": {
    "reach-mcp": {
      "command": "npx",
      "args": ["-y", "@sigmamax/reach-mcp"],
      "env": {
        "REACH_API_KEY": "rch_your_api_key_here"
      }
    }
  }
}
```

### 3. Gemini CLI Setup
Configure the Gemini CLI tool integration in your environment:

```bash
gemini mcp add reach -- npx -y @sigmamax/reach-mcp
```
Or export environment variables:
```bash
export REACH_API_KEY="rch_your_api_key_here"
export REACH_API_URL="https://reach-ai-pilot.sigmamaxaisolutions.com"
```

### 4. ChatGPT / Custom GPT Action (OpenAPI Endpoint)
Reach MCP exposes an HTTP streamable API at `/mcp` and REST endpoints at `/api/v1`. To integrate with ChatGPT:
- **Server URL:** `https://reach-ai-pilot.sigmamaxaisolutions.com/api/v1`
- **Authentication:** API Key (Header `x-api-key` or `Authorization: Bearer <key>`)
- Import schema from `https://reach-ai-pilot.sigmamaxaisolutions.com/api/v1/schema.json`

---

## Gateway, Authentication & Rate Limiting (M8)

Authentication is supported via:
- API Key: `x-api-key: <key>` or `Authorization: Bearer <key>`
- OAuth 2.1: Bearer token format with scope validation

### Tier Limits & Quotas
- **Free:** 25 requests / hour
- **Starter:** 250 requests / hour
- **Growth:** 1,000 requests / hour
- **Scale:** 5,000 requests / hour
- **Agency:** 10,000 requests / hour

Rate limit headers are emitted on every response:
`x-ratelimit-limit`, `x-ratelimit-remaining`, `x-ratelimit-reset`, `x-reach-tier`.

---

## License
MIT © Sigma Max AI Solutions
