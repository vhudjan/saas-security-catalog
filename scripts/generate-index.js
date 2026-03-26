#!/usr/bin/env node

/**
 * Generates an index.json file with summary of all apps
 * Useful for building UIs that need to list/search apps
 */

const fs = require('fs');
const path = require('path');

const appsDir = path.join(__dirname, '..', 'apps');
const outputPath = path.join(__dirname, '..', 'index.json');

const files = fs.readdirSync(appsDir).filter(f => f.endsWith('.json'));

const apps = files.map(file => {
  const content = fs.readFileSync(path.join(appsDir, file), 'utf8');
  const app = JSON.parse(content);

  // Extract summary info
  return {
    slug: app.slug,
    name: app.name,
    vendor: app.vendor,
    category: app.category,
    icon: app.icon,
    sso: {
      saml: app.authentication?.sso?.saml?.supported || false,
      saml_min_tier: app.authentication?.sso?.saml?.min_tier || null,
      oidc: app.authentication?.sso?.oidc?.supported || false,
    },
    mfa: {
      supported: app.authentication?.mfa?.supported || false,
      enforceable: app.authentication?.mfa?.enforceable || false,
    },
    scim: {
      supported: app.provisioning?.scim?.supported || false,
      min_tier: app.provisioning?.scim?.min_tier || null,
    },
    certifications: app.compliance?.certifications || [],
    risk_level: app.data_classification?.default_risk_level || 'standard',
    last_verified: app.metadata?.last_verified || null,
  };
});

// Sort by name
apps.sort((a, b) => a.name.localeCompare(b.name));

const index = {
  generated_at: new Date().toISOString(),
  count: apps.length,
  apps: apps,
};

fs.writeFileSync(outputPath, JSON.stringify(index, null, 2));

console.log(`Generated index.json with ${apps.length} apps`);
