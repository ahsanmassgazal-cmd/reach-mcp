# Reach AI Pilot — MCP Server Listing Description

## Title
**Reach AI Pilot — SEO and Visibility, From Seen to Customer**

## Subtitle
Connect your AI development environment to the Reach AI Pilot conversion engine. Audit websites, track conversion funnels, calculate growth targets, and draft revenue-driving fixes with zero cookies and zero-touch safety.

## Short Description (for MCP Registry & Agent Marketplaces)
Reach AI Pilot MCP connects Claude Desktop, Cursor, Antigravity IDE, and Windsurf to Reach's 80+ audit checks and live 7-step customer conversion funnel (Seen → Clicked → Visited → Engaged → Action → Lead → Customer). Draft and safely review meta tags, JSON-LD schemas, and action routes with mandatory human authorization.

## Features
- **20 Standardized Tools:** From instant single-page `quick_check` to multi-page audits, funnel drill-downs, and target evaluations.
- **7-Step Conversion Funnel:** Tracks real business actions (WhatsApp clicks, direct phone calls, email links, and form submissions) rather than vanity traffic.
- **Zero-Touch Safety:** AI drafts fixes (meta tags, schema, robots.txt), but never applies code or publishes changes without explicit human sign-off.
- **Privacy First:** Zero cookies, zero local storage, zero personal data.
- **Multi-Protocol:** Streamable HTTP at `/mcp` and Stdio CLI (`npx @reach/mcp`).

## Installation Instructions

### 1. Cursor IDE
Add to your `.cursor/mcp.json`:
```json
{
  "mcpServers": {
    "reach-ai-pilot": {
      "command": "npx",
      "args": ["-y", "@reach/mcp"]
    }
  }
}
```

### 2. Claude Desktop
Add to `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "reach-ai-pilot": {
      "command": "npx",
      "args": ["-y", "@reach/mcp"],
      "env": {
        "REACH_API_KEY": "rch_live_YOUR_KEY"
      }
    }
  }
}
```

### 3. Antigravity IDE / Remote HTTP
Connect via Streamable HTTP:
- **Server URL:** `https://reach-ai-pilot.sigmamaxaisolutions.com/mcp`
- **Health Check:** `https://reach-ai-pilot.sigmamaxaisolutions.com/mcp/health`
- **Headers:** `x-api-key: rch_live_YOUR_KEY`
