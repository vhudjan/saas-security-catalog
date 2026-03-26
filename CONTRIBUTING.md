# Contributing to SaaS Security Catalog

Thank you for helping build the most comprehensive open-source database of SaaS security capabilities!

## Ways to Contribute

### 1. Add a New App

If an app is missing from the catalog:

1. **Fork** this repository
2. **Create** a new file in `apps/` named `{app-slug}.json`
3. **Research** the app's security features (see checklist below)
4. **Submit** a Pull Request

### 2. Update Existing App

SaaS vendors change their pricing and features frequently. Help keep the catalog current:

1. Find outdated information
2. Verify the correct information from official sources
3. Update the JSON file
4. Update `metadata.last_verified` to today's date
5. Add your source URLs
6. Submit a PR

### 3. Report Inaccuracies

Open an issue if you notice incorrect information but don't have time to fix it.

---

## Research Checklist

Before adding an app, gather this information:

### Required
- [ ] App name, vendor, website
- [ ] Pricing tier names (in order from free/lowest to enterprise/highest)
- [ ] SSO support (SAML? OIDC? Which tier?)
- [ ] MFA support (Available? Enforceable? Which methods?)

### Recommended
- [ ] SCIM provisioning support and tier
- [ ] Audit log availability and retention
- [ ] Compliance certifications
- [ ] Data residency options

### Sources to Check
1. **Pricing page** - Shows features by tier
2. **Security/Trust page** - Compliance certifications
3. **Help docs** - SSO setup guides reveal capabilities
4. **Admin guides** - Often have detailed feature breakdowns

---

## File Naming

- Use lowercase
- Use hyphens for spaces
- Match the common name of the product

```
✅ slack.json
✅ google-workspace.json
✅ microsoft-365.json
✅ 1password.json

❌ Slack.json
❌ google_workspace.json
❌ Microsoft365.json
```

---

## JSON Guidelines

### Use Exact Tier Names

Use the vendor's actual tier names, not generic ones:

```json
// ✅ Good - Actual Slack tiers
"pricing_tiers": ["free", "pro", "business_plus", "enterprise_grid"]

// ❌ Bad - Generic names
"pricing_tiers": ["free", "basic", "business", "enterprise"]
```

### Omit Unknown Fields

If you can't verify a feature, omit it entirely. Don't guess.

```json
// ✅ Good - Only include what you know
"authentication": {
  "sso": {
    "saml": {
      "supported": true,
      "min_tier": "enterprise"
    }
  }
}

// ❌ Bad - Guessing at details
"authentication": {
  "sso": {
    "saml": {
      "supported": true,
      "min_tier": "enterprise",
      "idp_initiated": true,  // Did you verify this?
      "sp_initiated": true,   // Or just assume?
      "jit_provisioning": true
    }
  }
}
```

### Always Include Sources

```json
"metadata": {
  "last_verified": "2026-03-25",
  "verified_by": "your_github_username",
  "source_urls": [
    "https://example.com/pricing",
    "https://example.com/security",
    "https://help.example.com/sso-setup"
  ]
}
```

---

## Validation

Before submitting, validate your JSON:

```bash
# Install dependencies
npm install

# Validate all apps
npm run validate

# Validate single app
npm run validate -- apps/your-app.json
```

---

## Pull Request Guidelines

### Title Format

```
Add: {app-name}
Update: {app-name} - {what changed}
Fix: {app-name} - {what was wrong}
```

### Description Template

```markdown
## Changes
- Added Asana to the catalog

## Sources
- https://asana.com/pricing
- https://asana.com/security

## Verification
- [ ] Checked pricing page for tier features
- [ ] Verified SSO documentation
- [ ] Confirmed compliance certifications
- [ ] Validated JSON schema
```

---

## Using AI Assistants

We encourage using AI assistants (Claude, ChatGPT, etc.) to help research and create app files.

See [CLAUDE.md](./CLAUDE.md) for AI-specific instructions.

### Example Prompt

```
I want to add Asana to the saas-security-catalog. Please:
1. Read the CLAUDE.md file for instructions
2. Research Asana's security features from their website
3. Create a properly formatted JSON file

Focus on:
- Which tier supports SSO
- MFA options
- SCIM provisioning
- Compliance certifications
```

---

## Code of Conduct

- Be accurate - wrong information is worse than no information
- Be helpful - include source URLs so others can verify
- Be respectful - vendors change features; don't blame previous contributors

---

## Questions?

Open an issue or start a discussion. We're happy to help!
