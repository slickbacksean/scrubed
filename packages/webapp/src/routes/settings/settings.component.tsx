import { PageHeadline } from '@sb/webapp-core/components/pageHeadline';
import { PageLayout } from '@sb/webapp-core/components/pageLayout';
import { H4, Paragraph } from '@sb/webapp-core/components/typography';
import { Settings } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

export const SettingsPage = () => {
  const intl = useIntl();

  return (
    <PageLayout className="lg:max-w-2xl">
      <Helmet
        title={intl.formatMessage({
          defaultMessage: 'Settings - Scrubed',
          id: 'Settings / page title',
        })}
      />

      <PageHeadline
        header={<FormattedMessage defaultMessage="Settings" id="Settings / header" />}
        subheader={
          <FormattedMessage
            defaultMessage="Manage your connected accounts and filter rules."
            id="Settings / subheader"
          />
        }
      />

      <div className="space-y-6">
        <div className="rounded-lg border bg-card p-6">
          <H4>
            <FormattedMessage defaultMessage="Connected accounts" id="Settings / connected accounts" />
          </H4>
          <Paragraph className="mt-2 text-muted-foreground">
            <FormattedMessage
              defaultMessage="Connect Twitter, Reddit, LinkedIn, and more to scan and clean your content."
              id="Settings / connected accounts desc"
            />
          </Paragraph>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <H4>
            <FormattedMessage defaultMessage="Filter rules" id="Settings / filter rules" />
          </H4>
          <Paragraph className="mt-2 text-muted-foreground">
            <FormattedMessage
              defaultMessage="Set keywords, date ranges, and engagement thresholds to customize what gets flagged."
              id="Settings / filter rules desc"
            />
          </Paragraph>
        </div>
      </div>
    </PageLayout>
  );
};
