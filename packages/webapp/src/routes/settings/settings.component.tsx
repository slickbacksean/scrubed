import {
  apiURL,
  useConnectScrubedAccount,
  useScrubedAccounts,
} from '@sb/webapp-api-client';
import { PageHeadline } from '@sb/webapp-core/components/pageHeadline';
import { PageLayout } from '@sb/webapp-core/components/pageLayout';
import { H4, Paragraph } from '@sb/webapp-core/components/typography';
import { Button } from '@sb/webapp-core/components/ui/button';
import { useGenerateLocalePath } from '@sb/webapp-core/hooks';
import { RoutesConfig } from '../../app/config/routes';
import { Settings, Link2, Loader2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

const PLATFORMS = [
  { id: 'twitter', label: 'Twitter / X' },
  { id: 'reddit', label: 'Reddit' },
  { id: 'linkedin', label: 'LinkedIn' },
] as const;

function formatConnectedAt(date: string | null | undefined): string {
  if (!date) return '';
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
    }).format(new Date(date));
  } catch {
    return '';
  }
}

export const SettingsPage = () => {
  const intl = useIntl();
  const generateLocalePath = useGenerateLocalePath();
  const { data, loading, refetch } = useScrubedAccounts();
  const [connectAccount, { loading: connecting }] = useConnectScrubedAccount();

  const accounts = data?.scrubedAccounts ?? [];
  const connectedPlatforms = new Set(accounts.map((a) => a?.platform?.toLowerCase()).filter(Boolean));

  const handleConnect = async (platform: string) => {
    const callbackUrl = `${window.location.origin}${generateLocalePath(RoutesConfig.oauthScrubedCallback)}`;
    const oauthUrl = apiURL(
      `/auth/scrubed/connect/${platform}/?callback_url=${encodeURIComponent(callbackUrl)}`
    );
    const width = 500;
    const height = 600;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    const popup = window.open(
      oauthUrl,
      `scrubed-connect-${platform}`,
      `width=${width},height=${height},left=${left},top=${top}`
    );

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.data?.type !== 'scrubed-oauth-callback') return;
      window.removeEventListener('message', handleMessage);
      const { platform: p, code, redirectUri } = event.data;
      if (p === platform && code) {
        connectAccount({
          variables: { platform: p, oauthCode: code, redirectUri: redirectUri || undefined },
        }).then(() => refetch());
      }
    };

    window.addEventListener('message', handleMessage);

    const checkClosed = setInterval(() => {
      if (popup?.closed) {
        clearInterval(checkClosed);
        window.removeEventListener('message', handleMessage);
      }
    }, 500);
  };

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
          <H4 className="flex items-center gap-2">
            <Link2 className="h-5 w-5" />
            <FormattedMessage defaultMessage="Connected accounts" id="Settings / connected accounts" />
          </H4>
          <Paragraph className="mt-2 text-muted-foreground">
            <FormattedMessage
              defaultMessage="Connect Twitter, Reddit, LinkedIn, and more to scan and clean your content."
              id="Settings / connected accounts desc"
            />
          </Paragraph>

          {loading ? (
            <div className="mt-4 flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <FormattedMessage defaultMessage="Loading..." id="Settings / loading" />
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {accounts.length > 0 && (
                <ul className="space-y-2">
                  {accounts.map((account) => (
                    <li
                      key={account?.id}
                      className="flex items-center justify-between rounded-md border px-3 py-2"
                    >
                      <div>
                        <span className="font-medium capitalize">{account?.platform}</span>
                        <span className="text-muted-foreground"> @{account?.handle}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {formatConnectedAt(account?.connectedAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map(({ id, label }) => (
                  <Button
                    key={id}
                    variant={connectedPlatforms.has(id) ? 'secondary' : 'default'}
                    size="sm"
                    disabled={connecting}
                    onClick={() => handleConnect(id)}
                  >
                    {connectedPlatforms.has(id) ? (
                      <FormattedMessage defaultMessage="Connected" id="Settings / connected" />
                    ) : (
                      <FormattedMessage
                        defaultMessage="Connect {platform}"
                        id="Settings / connect platform"
                        values={{ platform: label }}
                      />
                    )}
                  </Button>
                ))}
              </div>
              <Paragraph className="text-sm text-muted-foreground">
                <FormattedMessage
                  defaultMessage="OAuth for platform connections requires backend configuration. Connect buttons will open the OAuth flow when configured."
                  id="Settings / oauth note"
                />
              </Paragraph>
            </div>
          )}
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
