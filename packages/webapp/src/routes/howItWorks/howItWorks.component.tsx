import { Link as ButtonLink, ButtonVariant } from '@sb/webapp-core/components/buttons';
import { useGenerateLocalePath } from '@sb/webapp-core/hooks';
import { H1, H3, Paragraph } from '@sb/webapp-core/components/typography';
import { Link2, Search, Eye, Trash2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

import { RoutesConfig } from '../../app/config/routes';

const STEPS = [
  {
    step: 1,
    icon: Link2,
    titleKey: 'HowItWorks / Connect title',
    titleDefault: 'Connect accounts',
    descKey: 'HowItWorks / Connect desc',
    descDefault: 'Select a social media platform and use our secure sign-in to connect your account.',
  },
  {
    step: 2,
    icon: Search,
    titleKey: 'HowItWorks / Scan title',
    titleDefault: 'Scan your content',
    descKey: 'HowItWorks / Scan desc',
    descDefault: 'We scan every post, comment, and like. Our AI flags content that could hurt your job prospects when HR screens your profile.',
  },
  {
    step: 3,
    icon: Eye,
    titleKey: 'HowItWorks / Review title',
    titleDefault: 'Review and filter',
    descKey: 'HowItWorks / Review desc',
    descDefault: 'Preview what will be deleted. Use keywords, dates, and filters to customize.',
  },
  {
    step: 4,
    icon: Trash2,
    titleKey: 'HowItWorks / Delete title',
    titleDefault: 'Delete with confidence',
    descKey: 'HowItWorks / Delete desc',
    descDefault: 'Bulk delete in minutes. We handle rate limits and retries automatically.',
  },
];

export const HowItWorks = () => {
  const intl = useIntl();
  const generateLocalePath = useGenerateLocalePath();

  return (
    <>
      <Helmet>
        <title>{intl.formatMessage({
          defaultMessage: 'How to Remove Old Social Media Posts Before HR Screens Your Profile | Scrubed',
          id: 'HowItWorks / page title',
        })}</title>
        <meta name="description" content="Connect your accounts, scan for risky content, filter and review, then bulk delete. Remove old social media posts that could cost you the job opportunity—in 4 steps before HR or employers screen your profile." />
        <meta name="keywords" content="how to clean social media for job search, delete old posts before interview, prepare social media for HR review, remove posts before employer background check" />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
          <H1 className="text-4xl font-bold tracking-tight">
            <FormattedMessage defaultMessage="Remove old posts before HR screens your profile" id="HowItWorks / title" />
          </H1>
          <Paragraph className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            <FormattedMessage
              defaultMessage="Worried old social media posts could cost you the job opportunity? Four simple steps—connect, scan, filter, delete—before HR or employers review your profile during the hiring process."
              id="HowItWorks / subtitle"
            />
          </Paragraph>
        </section>

        <div className="mt-16 space-y-16">
          {STEPS.map(({ step, icon: Icon, titleKey, titleDefault, descKey, descDefault }) => (
            <div key={step} className="flex flex-col items-center gap-6 md:flex-row md:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Icon className="h-8 w-8" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="text-sm font-medium text-primary">Step {step}</div>
                <H3 className="mt-2 text-xl font-semibold">
                  <FormattedMessage id={titleKey} defaultMessage={titleDefault} />
                </H3>
                <Paragraph className="mt-2 text-muted-foreground">
                  <FormattedMessage id={descKey} defaultMessage={descDefault} />
                </Paragraph>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-24 text-center">
          <ButtonLink to={generateLocalePath(RoutesConfig.signup)} variant={ButtonVariant.PRIMARY}>
            <FormattedMessage defaultMessage="Get started free" id="HowItWorks / CTA" />
          </ButtonLink>
        </section>
      </div>
    </>
  );
};
