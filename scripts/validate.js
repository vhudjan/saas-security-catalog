#!/usr/bin/env node

/**
 * Validates SaaS Security Catalog JSON files against the schema
 *
 * Usage:
 *   node scripts/validate.js              # Validate all apps
 *   node scripts/validate.js apps/slack.json  # Validate single file
 */

const fs = require('fs');
const path = require('path');

// Load schema
const schemaPath = path.join(__dirname, '..', 'schema', 'v1.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

// Valid enum values from schema
const VALID_CATEGORIES = [
  'communication', 'productivity', 'development', 'crm', 'cloud_infrastructure',
  'security', 'hr', 'finance', 'marketing', 'analytics', 'design',
  'project_management', 'customer_support', 'sales', 'legal', 'other'
];

const VALID_CERTIFICATIONS = [
  'soc2_type1', 'soc2_type2', 'iso27001', 'iso27017', 'iso27018', 'gdpr',
  'hipaa', 'pci_dss', 'fedramp_low', 'fedramp_moderate', 'fedramp_high',
  'ccpa', 'vpat', 'csa_star'
];

const VALID_MFA_METHODS = [
  'totp', 'sms', 'email', 'push', 'webauthn', 'passkeys', 'hardware_keys'
];

const VALID_DATA_TYPES = [
  'messages', 'files', 'documents', 'pii', 'phi', 'financial', 'credentials',
  'source_code', 'customer_data', 'employee_data', 'analytics', 'logs'
];

const VALID_RISK_LEVELS = ['low', 'standard', 'sensitive', 'critical'];

/**
 * Validate a single app JSON file
 */
function validateApp(filePath) {
  const errors = [];
  const warnings = [];

  // Read and parse JSON
  let app;
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    app = JSON.parse(content);
  } catch (e) {
    return { errors: [`Invalid JSON: ${e.message}`], warnings: [] };
  }

  // Required fields
  const required = ['slug', 'name', 'vendor', 'category'];
  for (const field of required) {
    if (!app[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  // Slug format
  if (app.slug && !/^[a-z0-9-]+$/.test(app.slug)) {
    errors.push(`Invalid slug format: "${app.slug}" (must be lowercase with hyphens)`);
  }

  // Filename matches slug
  const expectedFilename = `${app.slug}.json`;
  const actualFilename = path.basename(filePath);
  if (expectedFilename !== actualFilename) {
    errors.push(`Filename "${actualFilename}" doesn't match slug "${app.slug}"`);
  }

  // Category validation
  if (app.category && !VALID_CATEGORIES.includes(app.category)) {
    errors.push(`Invalid category: "${app.category}"`);
  }

  // Pricing tiers
  if (!app.pricing_tiers || !Array.isArray(app.pricing_tiers) || app.pricing_tiers.length === 0) {
    warnings.push('Missing or empty pricing_tiers array');
  }

  // Validate min_tier references
  const tiers = app.pricing_tiers || [];
  const validateMinTier = (value, fieldPath) => {
    if (value && !tiers.includes(value)) {
      errors.push(`Invalid min_tier "${value}" in ${fieldPath} (not in pricing_tiers)`);
    }
  };

  // Check SSO min_tiers
  if (app.authentication?.sso) {
    for (const [method, config] of Object.entries(app.authentication.sso)) {
      if (config?.min_tier) {
        validateMinTier(config.min_tier, `authentication.sso.${method}.min_tier`);
      }
    }
  }

  // Check MFA min_tiers
  if (app.authentication?.mfa) {
    validateMinTier(app.authentication.mfa.min_tier, 'authentication.mfa.min_tier');
    validateMinTier(app.authentication.mfa.enforce_min_tier, 'authentication.mfa.enforce_min_tier');

    // Validate MFA methods
    if (app.authentication.mfa.methods) {
      for (const method of app.authentication.mfa.methods) {
        if (!VALID_MFA_METHODS.includes(method)) {
          errors.push(`Invalid MFA method: "${method}"`);
        }
      }
    }
  }

  // Check provisioning min_tiers
  if (app.provisioning?.scim?.min_tier) {
    validateMinTier(app.provisioning.scim.min_tier, 'provisioning.scim.min_tier');
  }
  if (app.provisioning?.jit?.min_tier) {
    validateMinTier(app.provisioning.jit.min_tier, 'provisioning.jit.min_tier');
  }

  // Validate certifications
  if (app.compliance?.certifications) {
    for (const cert of app.compliance.certifications) {
      if (!VALID_CERTIFICATIONS.includes(cert)) {
        errors.push(`Invalid certification: "${cert}"`);
      }
    }
  }

  // Validate data types
  if (app.data_classification?.typical_data_types) {
    for (const type of app.data_classification.typical_data_types) {
      if (!VALID_DATA_TYPES.includes(type)) {
        errors.push(`Invalid data type: "${type}"`);
      }
    }
  }

  // Validate risk level
  if (app.data_classification?.default_risk_level) {
    if (!VALID_RISK_LEVELS.includes(app.data_classification.default_risk_level)) {
      errors.push(`Invalid risk level: "${app.data_classification.default_risk_level}"`);
    }
  }

  // Validate metadata
  if (!app.metadata?.last_verified) {
    warnings.push('Missing metadata.last_verified');
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(app.metadata.last_verified)) {
    errors.push(`Invalid date format: "${app.metadata.last_verified}" (use YYYY-MM-DD)`);
  }

  if (!app.metadata?.source_urls || app.metadata.source_urls.length === 0) {
    warnings.push('Missing metadata.source_urls');
  }

  // Icon validation
  if (app.icon?.color && !/^#[0-9A-Fa-f]{6}$/.test(app.icon.color)) {
    errors.push(`Invalid icon color format: "${app.icon.color}" (use #RRGGBB)`);
  }

  return { errors, warnings };
}

/**
 * Main execution
 */
function main() {
  const args = process.argv.slice(2);
  let files;

  if (args.length > 0) {
    // Validate specific files
    files = args;
  } else {
    // Validate all apps
    const appsDir = path.join(__dirname, '..', 'apps');
    files = fs.readdirSync(appsDir)
      .filter(f => f.endsWith('.json'))
      .map(f => path.join(appsDir, f));
  }

  let hasErrors = false;
  let totalErrors = 0;
  let totalWarnings = 0;

  console.log(`\nValidating ${files.length} file(s)...\n`);

  for (const file of files) {
    const { errors, warnings } = validateApp(file);
    const filename = path.basename(file);

    if (errors.length > 0 || warnings.length > 0) {
      console.log(`📄 ${filename}`);

      for (const error of errors) {
        console.log(`   ❌ ${error}`);
        totalErrors++;
      }

      for (const warning of warnings) {
        console.log(`   ⚠️  ${warning}`);
        totalWarnings++;
      }

      console.log();
    } else {
      console.log(`✅ ${filename}`);
    }

    if (errors.length > 0) {
      hasErrors = true;
    }
  }

  console.log(`\n${'-'.repeat(50)}`);
  console.log(`Total: ${files.length} files, ${totalErrors} errors, ${totalWarnings} warnings`);

  if (hasErrors) {
    console.log('\n❌ Validation failed\n');
    process.exit(1);
  } else {
    console.log('\n✅ Validation passed\n');
    process.exit(0);
  }
}

main();
