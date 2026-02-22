import { PageHeadline } from '@sb/webapp-core/components/pageHeadline';
import { PageLayout } from '@sb/webapp-core/components/pageLayout';
import { H4, Paragraph } from '@sb/webapp-core/components/typography';
import { useGenerateTenantPath } from '@sb/webapp-tenants/hooks';
import { Search } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

import { RoutesConfig } from '../../app/config/routes';

export const Scan = () => {
  const intl = useIntl();
  const generateTenantPath = useGenerateTenantPath();

  return (
    <PageLayout className="lg:max-w-2xl">
      <Helmet
        title={intl.formatMessage({
          defaultMessage: 'Scan - Scrubed',
          id: 'Scan / page title',
        })}
      />

      <PageHeadline
        header={<FormattedMessage defaultMessage="Scan your content" id="Scan / header" />}
        subheader={
          <FormattedMessage
            defaultMessage="Connect your social accounts and scan for risky content. We'll analyze your posts and flag items that could hurt your career."
            id="Scan / subheader"
          />
        }
      />

      <div className="rounded-lg border bg-card p-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <Search className="h-16 w-16 text-muted-foreground" />
          <H4>
            <FormattedMessage defaultMessage="Connect an account to get started" id="Scan / connect prompt" />
          </H4>
          <Paragraph className="text-muted-foreground">
            <FormattedMessage
              defaultMessage="Platform connections (Twitter, Reddit, LinkedIn) will be available after you connect your accounts. This feature is coming soon."
              id="Scan / coming soon"
            />
          </Paragraph>
          <a
            href={generateTenantPath(RoutesConfig.settings)}
            className="text-primary underline hover:no-underline"
          >
            <FormattedMessage defaultMessage="Go to Settings" id="Scan / settings link" />
          </a>
        </div>
      </div>
    </PageLayout>
  );
};
