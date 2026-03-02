import { Link as ButtonLink, ButtonVariant } from '@sb/webapp-core/components/buttons';
import { useGenerateLocalePath } from '@sb/webapp-core/hooks';
import { H1, H3, Paragraph } from '@sb/webapp-core/components/typography';
import { Check } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

import { RoutesConfig } from '../../app/config/routes';

const PLANS = [
  {
    id: 'free',
    nameKey: 'Pricing / Free plan',
    nameDefault: 'Free',
    price: '$0',
    periodKey: 'Pricing / forever',
    periodDefault: '/ forever',
    features: [
      { key: 'Pricing / Free feature 1', defaultMsg: 'Delete Tweets, Likes and Retweets' },
      { key: 'Pricing / Free feature 2', defaultMsg: 'Obfuscate unlimited Reddit posts' },
      { key: 'Pricing / Free feature 3', defaultMsg: 'Limited access to Discord and Facebook' },
      { key: 'Pricing / Free feature 4', defaultMsg: '1 account per service' },
      { key: 'Pricing / Free feature 5', defaultMsg: 'No credit card required' },
    ],
    ctaKey: 'Pricing / Get started',
    ctaDefault: 'Get started free',
    variant: 'outline' as const,
    popular: false,
  },
  {
    id: 'premium',
    nameKey: 'Pricing / Premium plan',
    nameDefault: 'Premium',
    price: '$4.99',
    periodKey: 'Pricing / month',
    periodDefault: '/ month',
    features: [
      { key: 'Pricing / Premium feature 1', defaultMsg: 'Everything in Free' },
      { key: 'Pricing / Premium feature 2', defaultMsg: 'Delete from Twitter, Discord, Reddit, Facebook' },
      { key: 'Pricing / Premium feature 3', defaultMsg: 'Unlimited deletion of all content types' },
      { key: 'Pricing / Premium feature 4', defaultMsg: 'Career risk scoring' },
      { key: 'Pricing / Premium feature 5', defaultMsg: '3 accounts per service' },
    ],
    ctaKey: 'Pricing / Get Premium',
    ctaDefault: 'Get Premium',
    variant: 'primary' as const,
    popular: true,
  },
  {
    id: 'pro',
    nameKey: 'Pricing / Pro plan',
    nameDefault: 'Pro',
    price: '$9.99',
    periodKey: 'Pricing / month',
    periodDefault: '/ month',
    features: [
      { key: 'Pricing / Pro feature 1', defaultMsg: 'Everything in Premium' },
      { key: 'Pricing / Pro feature 2', defaultMsg: 'Delete from LinkedIn and Slack' },
      { key: 'Pricing / Pro feature 3', defaultMsg: '5 accounts per service' },
      { key: 'Pricing / Pro feature 4', defaultMsg: 'Scheduled deletions' },
      { key: 'Pricing / Pro feature 5', defaultMsg: 'Priority support' },
    ],
    ctaKey: 'Pricing / Get Pro',
    ctaDefault: 'Get Pro',
    variant: 'outline' as const,
    popular: false,
  },
];

export const Pricing = () => {
  const intl = useIntl();
  const generateLocalePath = useGenerateLocalePath();

  return (
    <>
      <Helmet>
        <title>{intl.formatMessage({
          defaultMessage: 'Pricing: Clean Social Media Before HR Reviews Your Profile | Scrubed',
          id: 'Pricing / page title',
        })}</title>
        <meta name="description" content="Affordable plans to remove old social media posts before HR screens your profile. Start free—delete content that could cost you the job opportunity. Upgrade for LinkedIn, career risk scoring, and scheduled cleanup." />
        <meta name="keywords" content="social media cleanup pricing job search, delete old posts cost, job interview preparation HR screening, clean profile before employer review" />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
          <H1 className="text-4xl font-bold tracking-tight">
            <FormattedMessage defaultMessage="Don't let old posts cost you the job opportunity" id="Pricing / title" />
          </H1>
          <Paragraph className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            <FormattedMessage
              defaultMessage="Worried HR will find something that costs you the offer? Start free—remove risky content from Twitter, Facebook, Reddit. Upgrade for LinkedIn, career risk scoring, and scheduled cleanup before every job application."
              id="Pricing / subtitle"
            />
          </Paragraph>
        </section>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                plan.popular ? 'border-primary shadow-lg' : 'bg-card'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground">
                  <FormattedMessage defaultMessage="Most popular" id="Pricing / popular badge" />
                </span>
              )}
              <H3 className="text-xl font-semibold">
                <FormattedMessage id={plan.nameKey} defaultMessage={plan.nameDefault} />
              </H3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">
                  <FormattedMessage id={plan.periodKey} defaultMessage={plan.periodDefault} />
                </span>
              </div>
              <ul className="mt-6 flex-1 space-y-4">
                {plan.features.map(({ key, defaultMsg }) => (
                  <li key={key} className="flex items-start gap-3">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <FormattedMessage id={key} defaultMessage={defaultMsg} />
                  </li>
                ))}
              </ul>
              <ButtonLink
                to={generateLocalePath(RoutesConfig.signup)}
                variant={plan.variant === 'primary' ? ButtonVariant.PRIMARY : ButtonVariant.SECONDARY}
                className="mt-8 w-full"
              >
                <FormattedMessage id={plan.ctaKey} defaultMessage={plan.ctaDefault} />
              </ButtonLink>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
