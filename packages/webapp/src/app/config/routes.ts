import { RoutesConfig as ContentfulRoutesConfig } from '@sb/webapp-contentful/config/routes';
import { RoutesConfig as CoreRoutesConfig } from '@sb/webapp-core/config/routes';
import { getLocalePath } from '@sb/webapp-core/utils/path';
import { RoutesConfig as CrudDemoRoutesConfig } from '@sb/webapp-crud-demo/config/routes';
import { RoutesConfig as FinancesRoutesConfig } from '@sb/webapp-finances/config/routes';
import { RoutesConfig as TenantsRoutesConfig } from '@sb/webapp-tenants/config/routes';

export const LANG_PREFIX = `/:lang?/*`;
export const TENANT_PREFIX = `:tenantId/*`;

export const ScrubedRoutesConfig = {
  landing: '',
  pricing: 'pricing',
  features: 'features',
  howItWorks: 'how-it-works',
  download: 'download',
  scan: 'scan',
  results: 'results/:scanId',
  settings: 'settings',
  oauthScrubedCallback: 'oauth/scrubed-callback',
};

export const RoutesConfig = {
  ...CoreRoutesConfig,
  documents: 'documents',
  ...TenantsRoutesConfig,
  ...ContentfulRoutesConfig,
  ...CrudDemoRoutesConfig,
  ...FinancesRoutesConfig,
  ...ScrubedRoutesConfig,
  //<-- INJECT ROUTE DEFINITION -->
};

export const MARKETING_ROUTES = [
  RoutesConfig.landing,
  RoutesConfig.pricing,
  RoutesConfig.features,
  RoutesConfig.howItWorks,
  RoutesConfig.download,
];

export const NO_NAVIGATION_ROUTES = [
  RoutesConfig.login,
  RoutesConfig.logout,
  RoutesConfig.signup,
  RoutesConfig.validateOtp,
  RoutesConfig.confirmEmail,
  RoutesConfig.passwordReset.index,
  RoutesConfig.passwordReset.confirm,
  ...MARKETING_ROUTES,
].map(getLocalePath);
