# SaaS Security Catalog

> A community-driven, open-source database of SaaS application security capabilities.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Apps](https://img.shields.io/badge/dynamic/json?color=blue&label=apps&query=$.count&url=https://raw.githubusercontent.com/YOUR_ORG/saas-security-catalog/main/index.json)](./apps)

## What is this?

This catalog documents the **security features** of popular SaaS applications:

- **SSO capabilities** (SAML, OIDC) and which pricing tier supports them
- **MFA options** and enforcement capabilities
- **SCIM provisioning** support
- **Audit logging** availability
- **Compliance certifications** (SOC2, ISO27001, HIPAA, etc.)
- **Data residency** options

## Why?

Security teams need to know:
1. 🔐 Can we enforce SSO on this app?
2. 💰 Do we need to upgrade to get proper security controls?
3. 📋 Does this vendor meet our compliance requirements?

This information is scattered across vendor websites, often behind sales calls. We're making it open and accessible.

## Quick Start

### Browse the Catalog

```
apps/
├── slack.json
├── github.json
├── salesforce.json
├── notion.json
└── ... (17 apps and growing)
```

### Use in Your Project

```bash
# Clone the repo
git clone https://github.com/YOUR_ORG/saas-security-catalog.git

# Or fetch a single app
curl https://raw.githubusercontent.com/YOUR_ORG/saas-security-catalog/main/apps/slack.json
```

### Icons

We reference [Simple Icons](https://simpleicons.org) for app logos:

```javascript
const iconUrl = `https://cdn.simpleicons.org/${app.icon.simple_icons_slug}`;
// https://cdn.simpleicons.org/slack
```

## Schema

Each app file follows this structure:

```json
{
  "slug": "slack",
  "name": "Slack",
  "vendor": "Salesforce",
  "category": "communication",

  "pricing_tiers": ["free", "pro", "business_plus", "enterprise_grid"],

  "authentication": {
    "sso": {
      "saml": {
        "supported": true,
        "min_tier": "business_plus"
      }
    },
    "mfa": {
      "supported": true,
      "min_tier": "free",
      "enforceable": true,
      "enforce_min_tier": "business_plus"
    }
  },

  "compliance": {
    "certifications": ["soc2_type2", "iso27001", "hipaa"]
  }
}
```

See [schema/v1.json](./schema/v1.json) for the complete JSON Schema.

## Contributing

We welcome contributions! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Using AI to Contribute

This repo is **AI-friendly**. See [CLAUDE.md](./CLAUDE.md) for instructions on using AI assistants (Claude, GPT, etc.) to add new apps.

```
User: "Add Asana to the SaaS security catalog"
AI: [Reads CLAUDE.md, researches Asana, creates apps/asana.json]
```

### Quick Add

1. Fork this repo
2. Copy `examples/template.json` to `apps/your-app.json`
3. Fill in the details (check the vendor's pricing/security pages)
4. Submit a PR

## Categories

| Category | Examples |
|----------|----------|
| `communication` | Slack, Zoom, Teams |
| `productivity` | Google Workspace, Notion, Dropbox |
| `development` | GitHub, GitLab, Jira |
| `crm` | Salesforce, HubSpot |
| `security` | Okta, 1Password |
| `cloud_infrastructure` | AWS, GCP, Azure |
| `analytics` | Datadog, Mixpanel |
| `design` | Figma, Canva |
| `project_management` | Asana, Linear |
| `customer_support` | Intercom, Zendesk |

## Apps Included

| App | Category | SSO | MFA | SCIM |
|-----|----------|-----|-----|------|
| [Slack](./apps/slack.json) | Communication | Business+ | Free | Business+ |
| [GitHub](./apps/github.json) | Development | Enterprise | Free | Enterprise |
| [Salesforce](./apps/salesforce.json) | CRM | All tiers | All tiers | Enterprise |
| [Notion](./apps/notion.json) | Productivity | Business | Free | Enterprise |
| [Zoom](./apps/zoom.json) | Communication | Business | Free | Business |
| [Jira](./apps/jira.json) | Project Management | Standard | Free | Standard |
| [Google Workspace](./apps/google-workspace.json) | Productivity | All tiers | All tiers | All tiers |
| [Microsoft 365](./apps/microsoft-365.json) | Productivity | All tiers | All tiers | All tiers |
| [AWS](./apps/aws.json) | Cloud Infrastructure | All tiers | All tiers | All tiers |
| [Okta](./apps/okta.json) | Security | All tiers | All tiers | All tiers |
| [1Password](./apps/1password.json) | Security | Business | Teams | Business |
| [Figma](./apps/figma.json) | Design | Organization | Free | Organization |
| [HubSpot](./apps/hubspot.json) | CRM | Enterprise | Free | Enterprise |
| [Datadog](./apps/datadog.json) | Analytics | Pro | Free | Enterprise |
| [Dropbox](./apps/dropbox.json) | Productivity | Advanced | Free | Advanced |
| [Linear](./apps/linear.json) | Project Management | Plus | Free | Enterprise |
| [Intercom](./apps/intercom.json) | Customer Support | Pro | Starter | Premium |

## Integrations

### Drift-Guard

This catalog was created for [Drift-Guard](https://github.com/YOUR_ORG/drift-guard-platform), an Identity Security Posture Management (ISPM) platform.

### Build Your Own

```python
import json
import requests

def get_app(slug):
    url = f"https://raw.githubusercontent.com/YOUR_ORG/saas-security-catalog/main/apps/{slug}.json"
    return requests.get(url).json()

slack = get_app("slack")
print(f"Slack SSO requires: {slack['authentication']['sso']['saml']['min_tier']}")
# Output: Slack SSO requires: business_plus
```

## License

MIT License - see [LICENSE](./LICENSE)

## Acknowledgments

- Icons from [Simple Icons](https://simpleicons.org)
- Inspired by the need for transparent SaaS security information
