import { Link as ButtonLink, ButtonVariant } from '@sb/webapp-core/components/buttons';
import { useGenerateLocalePath } from '@sb/webapp-core/hooks';
import { H1, H3, Paragraph } from '@sb/webapp-core/components/typography';
import { Trash2, Filter, Calendar, Shield } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

import { RoutesConfig } from '../../app/config/routes';

const FEATURES = [
  {
    icon: Trash2,
    titleKey: 'Features / Mass deletion title',
    titleDefault: 'Mass Deletion',
    descKey: 'Features / Mass deletion desc',
    descDefault: 'Remove years of old posts in minutes. HR checks Twitter, Facebook, LinkedIn—delete risky content from 35+ platforms before your interview.',
  },
  {
    icon: Filter,
    titleKey: 'Features / Targeted deletion title',
    titleDefault: 'Targeted Deletion',
    descKey: 'Features / Targeted deletion desc',
    descDefault: 'Filter by keywords, dates, and content type. Remove only the posts that could hurt your job prospects when employers screen your profile.',
  },
  {
    icon: Calendar,
    titleKey: 'Features / Scheduled deletion title',
    titleDefault: 'Scheduled Deletion',
    descKey: 'Features / Scheduled deletion desc',
    descDefault: 'Clean before every job application. Set recurring deletions so old posts never surprise you during an HR background check.',
  },
  {
    icon: Shield,
    titleKey: 'Features / Career risk title',
    titleDefault: 'Career Risk Scoring',
    descKey: 'Features / Career risk desc',
    descDefault: 'AI flags posts that could cost you the job. Identify controversial comments, hot takes, and embarrassing content before HR does.',
  },
];

export const Features = () => {
  const intl = useIntl();
  const generateLocalePath = useGenerateLocalePath();

  return (
    <>
      <Helmet>
        <title>{intl.formatMessage({
          defaultMessage: 'Features: Remove Old Social Media Posts Before HR Screens Your Profile | Scrubed',
          id: 'Features / page title',
        })}</title>
        <meta name="description" content="Worried old posts could cost you the job? Mass delete, targeted deletion, career risk scoring, and scheduled cleanup. Remove risky content from Twitter, Facebook, LinkedIn before HR and employers screen your profile during hiring." />
        <meta name="keywords" content="social media cleanup job search, mass delete posts before HR review, career risk scoring job interview, delete tweets before interview, HR social media screening hiring, remove old posts job opportunity" />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="text-center">
          <H1 className="text-4xl font-bold tracking-tight">
            <FormattedMessage defaultMessage="Remove old posts before HR screens your profile" id="Features / title" />
          </H1>
          <Paragraph className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            <FormattedMessage
              defaultMessage="Worried old social media posts could cost you the job opportunity? Employers and HR screen your Twitter, Facebook, LinkedIn before hiring. These tools help you remove risky content before they find it."
              id="Features / subtitle"
            />
          </Paragraph>
        </section>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {FEATURES.map(({ icon: Icon, titleKey, titleDefault, descKey, descDefault }) => (
            <div key={titleKey} className="flex gap-6 rounded-xl border bg-card p-8">
              <div className="shrink-0">
                <Icon className="h-12 w-12 text-primary" />
              </div>
              <div>
                <H3 className="text-xl font-semibold">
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
            <FormattedMessage defaultMessage="Get started free" id="Features / CTA" />
          </ButtonLink>
        </section>
      </div>
    </>
  );
};
