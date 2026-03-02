import {
  useScrubedAccounts,
  useStartScrubedScan,
} from '@sb/webapp-api-client';
import { PageHeadline } from '@sb/webapp-core/components/pageHeadline';
import { PageLayout } from '@sb/webapp-core/components/pageLayout';
import { H4, Paragraph } from '@sb/webapp-core/components/typography';
import { Button } from '@sb/webapp-core/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@sb/webapp-core/components/ui/select';
import { useGenerateTenantPath } from '@sb/webapp-tenants/hooks';
import { Loader2, Search } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import * as React from 'react';

import { RoutesConfig } from '../../app/config/routes';

export const Scan = () => {
  const intl = useIntl();
  const navigate = useNavigate();
  const generateTenantPath = useGenerateTenantPath();
  const { data, loading, error } = useScrubedAccounts();
  const [startScan, { loading: scanning, error: scanError }] = useStartScrubedScan();

  const accounts = data?.scrubedAccounts ?? [];
  const hasAccounts = accounts.length > 0;

  const handleStartScan = async (accountId: string) => {
    try {
      const result = await startScan({ variables: { accountId } });
      const scanId = result.data?.startScrubedScan?.scan?.id;
      if (scanId) {
        navigate(generateTenantPath(RoutesConfig.results, { scanId }));
      }
    } catch {
      // Error handled by mutation
    }
  };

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

      {loading ? (
        <div className="flex items-center gap-2 rounded-lg border bg-card p-8 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <FormattedMessage defaultMessage="Loading accounts…" id="Scan / loading" />
        </div>
      ) : !hasAccounts ? (
        <div className="rounded-lg border bg-card p-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <Search className="h-16 w-16 text-muted-foreground" />
            <H4>
              <FormattedMessage defaultMessage="Connect an account to get started" id="Scan / connect prompt" />
            </H4>
            <Paragraph className="text-muted-foreground">
              <FormattedMessage
                defaultMessage="Platform connections (Twitter, Reddit, LinkedIn) will be available after you connect your accounts."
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
      ) : (
        <div className="rounded-lg border bg-card p-6">
          <H4 className="mb-4">
            <FormattedMessage defaultMessage="Select account" id="Scan / select account" />
          </H4>
          <ScanAccountSelector
            accounts={accounts}
            onStartScan={handleStartScan}
            scanning={scanning}
            error={error?.message ?? scanError?.message}
          />
        </div>
      )}
    </PageLayout>
  );
};

interface ScanAccountSelectorProps {
  accounts: Array<{ id: string; platform: string; handle: string } | null>;
  onStartScan: (accountId: string) => void;
  scanning: boolean;
  error?: string;
}

function ScanAccountSelector({ accounts, onStartScan, scanning, error }: ScanAccountSelectorProps) {
  const [selectedId, setSelectedId] = React.useState<string>('');
  const validAccounts = accounts.filter((a): a is { id: string; platform: string; handle: string } => !!a);

  React.useEffect(() => {
    if (validAccounts.length > 0 && !selectedId) {
      setSelectedId(validAccounts[0].id);
    }
  }, [validAccounts, selectedId]);

  return (
    <div className="space-y-4">
      <Select value={selectedId} onValueChange={setSelectedId}>
        <SelectTrigger>
          <SelectValue placeholder={<FormattedMessage defaultMessage="Choose account" id="Scan / choose" />} />
        </SelectTrigger>
        <SelectContent>
          {validAccounts.map((acc) => (
            <SelectItem key={acc.id} value={acc.id}>
              @{acc.handle} ({acc.platform})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <Button
        onClick={() => selectedId && onStartScan(selectedId)}
        disabled={!selectedId || scanning}
      >
        {scanning ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            <FormattedMessage defaultMessage="Scanning…" id="Scan / scanning" />
          </>
        ) : (
          <FormattedMessage defaultMessage="Start scan" id="Scan / start scan" />
        )}
      </Button>
    </div>
  );
}
