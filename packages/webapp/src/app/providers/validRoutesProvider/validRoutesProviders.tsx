import { DEFAULT_LOCALE, translationMessages } from '@sb/webapp-core/config/i18n';
import { TooltipProvider } from '@sb/webapp-core/components/ui/tooltip';
import { useLocale, useLocales } from '@sb/webapp-core/hooks';
import { ResponsiveThemeProvider } from '@sb/webapp-core/providers';
import { Toaster } from '@sb/webapp-core/toast';
import { CurrentTenantProvider } from '@sb/webapp-tenants/providers';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, IntlProvider } from 'react-intl';
import { useNavigate, useParams } from 'react-router-dom';

import { ConditionalLayout } from '../../../shared/components/layout/conditionalLayout';
import { useLanguageFromParams } from './useLanguageFromParams';

/**
 *
 * @constructor
 *
 * @category Component
 */
export const ValidRoutesProviders = () => {
  useLanguageFromParams();

  const params = useParams();
  const navigate = useNavigate();

  const {
    locales: { language },
  } = useLocales();
  const langFromUrl = useLocale();

  // Use language from store, or fall back to URL/default so we never render blank on first load
  const effectiveLanguage = language ?? langFromUrl ?? DEFAULT_LOCALE;

  useEffect(() => {
    if (language && params.lang === undefined) {
      const rest = params['*'] ?? '';
      const url = rest ? `/${language}/${rest}` : `/${language}`;
      navigate(url, { replace: true });
    }
  }, [language, params, navigate]);

  return (
    <IntlProvider key={effectiveLanguage} locale={effectiveLanguage} messages={translationMessages[effectiveLanguage]}>
      <>
        <FormattedMessage defaultMessage="Scrubed" id="App / Page title">
          {([pageTitle]: [string]) => <Helmet titleTemplate={`%s - ${pageTitle}`} defaultTitle={pageTitle} />}
        </FormattedMessage>

        <ResponsiveThemeProvider>
          <CurrentTenantProvider>
            <TooltipProvider>
              <ConditionalLayout />
            </TooltipProvider>
          </CurrentTenantProvider>
        </ResponsiveThemeProvider>

        <Toaster />
      </>
    </IntlProvider>
  );
};
