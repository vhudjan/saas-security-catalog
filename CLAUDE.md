# AI Assistant Instructions for SaaS Security Catalog

> This file provides instructions for AI assistants (Claude, GPT, etc.) to help contributors add or update SaaS applications in this catalog.

## Quick Start for AI Assistants

When a user asks you to add or update a SaaS application, follow these steps:

### 1. Gather Information

Ask the user or research:
- **App name and vendor** (e.g., "Slack by Salesforce")
- **Pricing page URL** (to understand tier structure)
- **Security/trust page URL** (for compliance info)
- **SSO documentation URL** (for auth capabilities)

### 2. Research the App's Security Features

For each app, you need to find:

```
□ Pricing tiers (e.g., Free, Pro, Business, Enterprise)
□ SSO support (SAML, OIDC) and which tier
□ MFA support and enforcement options
□ SCIM provisioning availability
□ Audit log availability and retention
□ Compliance certifications (SOC2, ISO27001, etc.)
□ Data residency options
```

### 3. Create the JSON File

Use this template and fill in the values:

```json
{
  "slug": "app-name",
  "name": "App Name",
  "vendor": "Vendor Name",
  "website": "https://example.com",
  "category": "category_from_list",
  "description": "Brief description of what the app does",

  "icon": {
    "simple_icons_slug": "check_simpleicons_org",
    "color": "#HEXCOLOR"
  },

  "pricing_tiers": ["free", "pro", "enterprise"],

  "authentication": {
    "sso": {
      "saml": {
        "supported": true,
        "min_tier": "enterprise",
        "idp_initiated": true,
        "sp_initiated": true,
        "jit_provisioning": true,
        "docs_url": "https://docs.example.com/sso"
      }
    },
    "mfa": {
      "supported": true,
      "min_tier": "free",
      "enforceable": true,
      "enforce_min_tier": "pro",
      "methods": ["totp", "sms", "webauthn"]
    }
  },

  "provisioning": {
    "scim": {
      "supported": true,
      "min_tier": "enterprise",
      "version": "2.0"
    }
  },

  "security_features": {
    "audit_logs": {
      "supported": true,
      "min_tier": "pro"
    }
  },

  "compliance": {
    "certifications": ["soc2_type2", "iso27001", "gdpr"]
  },

  "data_classification": {
    "typical_data_types": ["documents", "pii"],
    "default_risk_level": "standard"
  },

  "metadata": {
    "last_verified": "YYYY-MM-DD",
    "verified_by": "github_username_or_community",
    "source_urls": [
      "https://example.com/pricing",
      "https://example.com/security"
    ]
  }
}
```

---

## Valid Values Reference

### Categories
```
communication, productivity, development, crm, cloud_infrastructure,
security, hr, finance, marketing, analytics, design, project_management,
customer_support, sales, legal, other
```

### MFA Methods
```
totp, sms, email, push, webauthn, passkeys, hardware_keys
```

### Compliance Certifications
```
soc2_type1, soc2_type2, iso27001, iso27017, iso27018, gdpr, hipaa,
pci_dss, fedramp_low, fedramp_moderate, fedramp_high, ccpa, vpat, csa_star
```

### Risk Levels
```
low, standard, sensitive, critical
```

### Data Types
```
messages, files, documents, pii, phi, financial, credentials,
source_code, customer_data, employee_data, analytics, logs
```

---

## Common Patterns

### SSO Only on Enterprise Tier (Most Common)
```json
"sso": {
  "saml": {
    "supported": true,
    "min_tier": "enterprise"
  }
}
```

### SSO on All Paid Tiers
```json
"sso": {
  "saml": {
    "supported": true,
    "min_tier": "pro"
  }
}
```

### MFA Available Free, Enforceable on Paid
```json
"mfa": {
  "supported": true,
  "min_tier": "free",
  "enforceable": true,
  "enforce_min_tier": "business",
  "methods": ["totp", "sms"]
}
```

### No SSO Support
```json
"sso": {
  "saml": {
    "supported": false
  }
}
```

---

## Finding the Icon

1. Go to https://simpleicons.org
2. Search for the app name
3. Use the slug shown (lowercase, e.g., "slack", "github")
4. Copy the hex color (e.g., "#4A154B")

If the icon doesn't exist on Simple Icons:
```json
"icon": {
  "simple_icons_slug": null,
  "color": "#000000"
}
```

---

## Example: Adding "Asana"

**Step 1: Research**
- Pricing: https://asana.com/pricing
- Security: https://asana.com/security
- SSO docs: https://asana.com/guide/help/premium/authentication

**Step 2: Create file `apps/asana.json`**

```json
{
  "slug": "asana",
  "name": "Asana",
  "vendor": "Asana",
  "website": "https://asana.com",
  "category": "project_management",
  "description": "Work management platform for teams to organize projects and tasks",

  "icon": {
    "simple_icons_slug": "asana",
    "color": "#F06A6A"
  },

  "pricing_tiers": ["basic", "premium", "business", "enterprise"],

  "authentication": {
    "sso": {
      "saml": {
        "supported": true,
        "min_tier": "enterprise",
        "idp_initiated": true,
        "sp_initiated": true,
        "jit_provisioning": true,
        "docs_url": "https://asana.com/guide/help/premium/authentication"
      },
      "google_workspace": {
        "supported": true,
        "min_tier": "basic"
      }
    },
    "mfa": {
      "supported": true,
      "min_tier": "basic",
      "enforceable": true,
      "enforce_min_tier": "enterprise",
      "methods": ["totp"]
    }
  },

  "provisioning": {
    "scim": {
      "supported": true,
      "min_tier": "enterprise",
      "version": "2.0"
    }
  },

  "security_features": {
    "audit_logs": {
      "supported": true,
      "min_tier": "business"
    }
  },

  "compliance": {
    "certifications": ["soc2_type2", "iso27001", "gdpr"],
    "hipaa_baa_available": false
  },

  "data_classification": {
    "typical_data_types": ["documents", "pii", "customer_data"],
    "default_risk_level": "standard"
  },

  "metadata": {
    "last_verified": "2026-03-25",
    "verified_by": "community",
    "source_urls": [
      "https://asana.com/pricing",
      "https://asana.com/security"
    ]
  }
}
```

---

## Validation Checklist

Before submitting, verify:

- [ ] `slug` is lowercase with hyphens only
- [ ] `pricing_tiers` are ordered lowest to highest
- [ ] `min_tier` values match entries in `pricing_tiers`
- [ ] `last_verified` date is in YYYY-MM-DD format
- [ ] `source_urls` contain working links
- [ ] File is valid JSON (no trailing commas)

---

## When Information is Unknown

If you can't find information:

```json
// Feature not documented - omit the field entirely
// Don't guess - better to have missing data than wrong data

// For partially known:
"metadata": {
  "notes": "SSO docs not public, may require contacting sales"
}
```

---

## Updating Existing Apps

When updating an existing app:

1. Read the current file first
2. Only change fields you have verified information for
3. Update `metadata.last_verified` to today's date
4. Add your source URLs to `metadata.source_urls`
5. Add notes about what changed in the PR description

---

## Tips for AI Assistants

1. **Always verify tier names** - Each vendor uses different names (Pro vs Professional, Business vs Team)
2. **Check the pricing page first** - It shows which features are on which tiers
3. **Security pages often hide SSO details** - May need to check help docs or admin guides
4. **When in doubt, be conservative** - Mark feature as higher tier if unsure
5. **Use web search** to find recent articles about the app's security features
6. **Check the vendor's trust/compliance page** for certifications
