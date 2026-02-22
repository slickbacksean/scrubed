import {
  useScrubedAccounts,
  useScrubedUsage,
} from '@sb/webapp-api-client';
import { Link } from '@sb/webapp-core/components/buttons';
import { PageHeadline } from '@sb/webapp-core/components/pageHeadline';
import { PageLayout } from '@sb/webapp-core/components/pageLayout';
import { H4, Paragraph } from '@sb/webapp-core/components/typography';
import { Alert, AlertDescription, AlertTitle } from '@sb/webapp-core/components/ui/alert';
import { useGenerateTenantPath } from '@sb/webapp-tenants/hooks';
import { AlertCircle, ArrowUpRight, BarChart3, Trash2, Shield, Link2, History } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

import { RoutesConfig } from '../../app/config/routes';

type DashboardItem = {
  title: string;
  subtitle: string;
  link: string;
};

export const Home = () => {
  const intl = useIntl();
  const generateTenantPath = useGenerateTenantPath();
  const { data: usageData } = useScrubedUsage();
  const { data: accountsData } = useScrubedAccounts();

  const usage = usageData?.scrubedUsage;
  const postsScanned = usage?.postsScanned ?? 0;
  const postsDeleted = usage?.postsDeleted ?? 0;
  const riskAvg = usage?.riskAvg ?? 0;
  const accountsCount = accountsData?.scrubedAccounts?.length ?? 0;

  const dashboardItems: DashboardItem[] = [
    {
      title: intl.formatMessage({
        defaultMessage: 'Scan',
        id: 'Home / Scan / Title',
      }),
      subtitle: intl.formatMessage({
        defaultMessage: 'Scan your social accounts for risky content.',
        id: 'Home / Scan / Subtitle',
      }),
      link: generateTenantPath(RoutesConfig.scan),
    },
    {
      title: intl.formatMessage({
        defaultMessage: 'Settings',
        id: 'Home / Settings / Title',
      }),
      subtitle: intl.formatMessage({
        defaultMessage: 'Manage connected accounts and filter rules.',
        id: 'Home / Settings / Subtitle',
      }),
      link: generateTenantPath(RoutesConfig.settings),
    },
  ];

  const renderItem = (item: DashboardItem, key: number) => (
    <Link navLink to={item.link} key={key} className="group relative bg-background p-6">
      <ArrowUpRight className="absolute right-4 top-4 h-8 w-8 text-muted group-hover:text-muted-foreground" />
      <H4 className="pr-8">{item.title}</H4>
      <Paragraph firstChildMargin={false} className="mt-1 text-sm text-muted-foreground">
        {item.subtitle}
      </Paragraph>
    </Link>
  );

  return (
    <PageLayout className="lg:max-w-4xl">
      <Helmet
        title={intl.formatMessage({
          defaultMessage: 'Homepage',
          id: 'Home / page title',
        })}
      />

      <PageHeadline
        header={<FormattedMessage defaultMessage="Dashboard" id="Home / header" />}
        subheader={
          <FormattedMessage
            defaultMessage="Overview of your digital footprint and usage."
            id="Home / subheading"
          />
        }
      />

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <BarChart3 className="h-5 w-5" />
            <span className="text-sm font-medium">
              <FormattedMessage defaultMessage="Posts scanned" id="Home / posts scanned" />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">{postsScanned}</p>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Trash2 className="h-5 w-5" />
            <span className="text-sm font-medium">
              <FormattedMessage defaultMessage="Posts deleted" id="Home / posts deleted" />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">{postsDeleted}</p>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Shield className="h-5 w-5" />
            <span className="text-sm font-medium">
              <FormattedMessage defaultMessage="Risk score" id="Home / risk score" />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">{riskAvg.toFixed(1)}</p>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Link2 className="h-5 w-5" />
            <span className="text-sm font-medium">
              <FormattedMessage defaultMessage="Connected accounts" id="Home / connected accounts" />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">{accountsCount}</p>
        </div>
      </div>

      <Alert variant="info">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>
          <FormattedMessage defaultMessage="Welcome to Scrubed" id="Home / alert title" />
        </AlertTitle>
        <AlertDescription className="space-y-4">
          <div>
            <FormattedMessage
              defaultMessage="Clean your digital footprint before your next job interview. Connect your social accounts, scan for risky content, and delete with confidence."
              id="Home / alert description"
            />
          </div>
          <div>
            <FormattedMessage defaultMessage="Start by connecting an account in Settings, then run a scan." id="Home / alert cta" />
          </div>
        </AlertDescription>
      </Alert>

      <div className="grid w-full grid-cols-1 gap-[1px] bg-muted md:grid-cols-2">
        {dashboardItems.map((item, key) => renderItem(item, key))}
      </div>

      <div className="mt-8">
        <H4 className="mb-4 flex items-center gap-2">
          <History className="h-5 w-5" />
          <FormattedMessage defaultMessage="Recent scans" id="Home / recent scans" />
        </H4>
        <div className="rounded-lg border bg-card p-8 text-center">
          <Paragraph className="text-muted-foreground">
            <FormattedMessage
              defaultMessage="Your scan history will appear here. Run a scan to get started."
              id="Home / recent scans empty"
            />
          </Paragraph>
          <Link
            navLink
            to={generateTenantPath(RoutesConfig.scan)}
            className="mt-4 inline-block text-primary underline hover:no-underline"
          >
            <FormattedMessage defaultMessage="Start a scan" id="Home / start scan link" />
          </Link>
        </div>
      </div>
    </PageLayout>
  );
};
