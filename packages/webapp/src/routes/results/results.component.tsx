import { PageHeadline } from '@sb/webapp-core/components/pageHeadline';
import { PageLayout } from '@sb/webapp-core/components/pageLayout';
import { Paragraph } from '@sb/webapp-core/components/typography';
import { useParams } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

export const Results = () => {
  const intl = useIntl();
  const { scanId } = useParams<{ scanId: string }>();

  return (
    <PageLayout className="lg:max-w-4xl">
      <Helmet
        title={intl.formatMessage({
          defaultMessage: 'Scan results - Scrubed',
          id: 'Results / page title',
        })}
      />

      <PageHeadline
        header={<FormattedMessage defaultMessage="Scan results" id="Results / header" />}
        subheader={
          <FormattedMessage
            defaultMessage="Preview posts flagged for deletion. Review and confirm before we remove anything."
            id="Results / subheader"
          />
        }
      />

      <div className="rounded-lg border bg-card p-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <Eye className="h-16 w-16 text-muted-foreground" />
          <Paragraph className="text-muted-foreground">
            {scanId ? (
              <FormattedMessage
                defaultMessage="Scan {scanId} - Results will appear here once the scan is complete."
                id="Results / scan placeholder"
                values={{ scanId }}
              />
            ) : (
              <FormattedMessage
                defaultMessage="Run a scan first to see results here."
                id="Results / no scan"
              />
            )}
          </Paragraph>
        </div>
      </div>
    </PageLayout>
  );
};
