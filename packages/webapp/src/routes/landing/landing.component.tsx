import { Button, Link as ButtonLink, ButtonVariant } from '@sb/webapp-core/components/buttons';
import { useGenerateLocalePath } from '@sb/webapp-core/hooks';
import { H1, H2, H3, H4, Paragraph } from '@sb/webapp-core/components/typography';
import {
  Twitter,
  MessageCircle,
  Linkedin,
  Instagram,
  Music2,
  Trash2,
  Filter,
  Calendar,
  Shield,
  Archive,
  Quote,
} from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';

import { RoutesConfig } from '../../app/config/routes';

const PLATFORMS = [
  { name: 'Discord', icon: MessageCircle },
  { name: 'Twitter', icon: Twitter },
  { name: 'Reddit', icon: MessageCircle },
  { name: 'Facebook', icon: MessageCircle },
  { name: 'Instagram', icon: Instagram },
  { name: 'TikTok', icon: Music2 },
  { name: 'LinkedIn', icon: Linkedin },
];

const FEATURES = [
  {
    titleKey: 'Landing / Mass deletion title',
    titleDefault: 'Mass Deletion',
    descKey: 'Landing / Mass deletion desc',
    descDefault: 'Remove years of old posts in minutes. HR screens Twitter, Facebook, LinkedIn—delete risky content from 35+ platforms before they look.',
    icon: Trash2,
  },
  {
    titleKey: 'Landing / Targeted deletion title',
    titleDefault: 'Targeted Deletion',
    descKey: 'Landing / Targeted deletion desc',
    descDefault: 'Filter by keywords, dates, and content type. Remove only the posts that could hurt your job prospects—keep the rest.',
    icon: Filter,
  },
  {
    titleKey: 'Landing / Scheduled deletion title',
    titleDefault: 'Scheduled Deletion',
    descKey: 'Landing / Scheduled deletion desc',
    descDefault: 'Clean your profile before every job application. Set recurring deletions so old posts never surprise you during an HR background check.',
    icon: Calendar,
  },
  {
    titleKey: 'Landing / Local archive title',
    titleDefault: 'Local Archive',
    descKey: 'Landing / Local archive desc',
    descDefault: 'Save a private backup before deleting. Keep your content—just remove it from where employers and HR can find it.',
    icon: Archive,
  },
];

const TESTIMONIALS = [
  {
    quoteKey: 'Landing / Testimonial 1',
    quoteDefault: 'Had a final round interview and knew HR would screen my Twitter. Deleted 2,000+ tweets in an hour. Didn\'t want old posts to cost me the job offer. Got it.',
    author: 'Lisa',
  },
  {
    quoteKey: 'Landing / Testimonial 2',
    quoteDefault: 'Every Sunday I purge my tweets. Would rather employers not find my old hot takes when they review my social media during hiring.',
    author: '@user',
  },
  {
    quoteKey: 'Landing / Testimonial 3',
    quoteDefault: 'Mass deleted my Reddit history before applying to grad programs. Admissions committees screen social media too—didn\'t want it to cost me the opportunity.',
    author: 'Right Wing Cope',
  },
  {
    quoteKey: 'Landing / Testimonial 4',
    quoteDefault: 'Cleaned my Facebook before a corporate job search. No way I was letting old posts cost me the role when HR did their background check.',
    author: 'Thomas R.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    titleKey: 'Landing / Step 1 title',
    titleDefault: 'Connect accounts',
    descKey: 'Landing / Step 1 desc',
    descDefault: 'Select a platform and use our secure sign-in to connect.',
  },
  {
    step: 2,
    titleKey: 'Landing / Step 2 title',
    titleDefault: 'Scan content',
    descKey: 'Landing / Step 2 desc',
    descDefault: 'We scan every post, comment, and like across your accounts.',
  },
  {
    step: 3,
    titleKey: 'Landing / Step 3 title',
    titleDefault: 'Filter & review',
    descKey: 'Landing / Step 3 desc',
    descDefault: 'Use keywords, dates, and filters to target what to remove.',
  },
  {
    step: 4,
    titleKey: 'Landing / Step 4 title',
    titleDefault: 'Delete',
    descKey: 'Landing / Step 4 desc',
    descDefault: 'Bulk delete in minutes. We handle rate limits automatically.',
  },
];

export const Landing = () => {
  const intl = useIntl();
  const generateLocalePath = useGenerateLocalePath();

  return (
    <>
      <Helmet>
        <title>{intl.formatMessage({
          defaultMessage: 'Old Social Media Posts Cost You Jobs? Clean Your Profile Before HR Reviews It | Scrubed',
          id: 'Landing / page title',
        })}</title>
        <meta name="description" content="Worried old social media posts could cost you a job opportunity? 70% of employers screen candidates' profiles. HR reviews Twitter, Facebook, LinkedIn, Reddit before hiring. Delete embarrassing posts, controversial comments, and risky content before your next interview—in minutes." />
        <meta name="keywords" content="old social media posts cost job, HR reviews social media before hiring, employer social media screening job candidates, delete posts before job interview, social media background check employment, embarrassing posts cost job offer, clean social media for job search HR, remove old tweets before interview, employer checks social media job application, rescinded job offer social media, HR social media screening hiring decision, prepare social media for job interview" />
        <meta property="og:title" content="Don't Let Old Social Media Posts Cost You the Job | Clean Before HR Reviews" />
        <meta property="og:description" content="HR screens your social media before hiring. Old posts can cost you the job offer. Delete risky content from Twitter, Facebook, LinkedIn, Reddit before your next interview." />
        <link rel="canonical" href="https://scrubed.com/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'SoftwareApplication',
                name: 'Scrubed',
                applicationCategory: 'UtilitiesApplication',
                operatingSystem: 'Web, Windows, macOS, Linux',
                description:
                  "Worried old social media posts could cost you a job opportunity? HR and employers screen your profile before hiring. Clean your Twitter, Facebook, LinkedIn, Reddit before your next interview.",
                offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
                aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.5', ratingCount: '1000000' },
              },
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'Can old social media posts cost me a job opportunity when HR reviews my profile?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: "Yes. 70% of employers screen candidates' social media before hiring. HR and recruiters review Twitter, Facebook, LinkedIn, and Reddit. Old posts, controversial comments, political content, or embarrassing material can cost you the job offer—even after a successful interview.",
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Do employers and HR check social media before hiring?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: "Yes. Studies show 70% of employers screen candidates' social media. HR and recruiters often review Twitter, Facebook, LinkedIn, and Reddit before making hiring decisions. Old posts, controversial comments, or embarrassing content can cost you the job offer.",
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What happens when HR finds bad posts on your social media during a job application?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: "Employers have rescinded job offers and rejected candidates based on social media content. Political posts, inappropriate comments, complaints about past jobs, or anything that conflicts with company values can hurt your chances. Cleaning your profile before applying reduces that risk.",
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'When should I clean my social media before a job search?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: "Ideally before you start applying. HR may screen your profile as soon as you submit an application. Clean your Twitter, Facebook, LinkedIn, and Reddit before your first interview—or set up scheduled cleanup so your profile stays interview-ready.",
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How do I remove old social media posts before a job interview?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: "Connect your accounts to Scrubed, scan your posts, filter by keywords or dates, then bulk delete. Remove embarrassing or risky content from Twitter, Facebook, LinkedIn, Reddit, and more—before HR or employers screen your profile during the hiring process.",
                    },
                  },
                ],
              },
            ]),
          }}
        />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background px-4 pb-24 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <H1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <FormattedMessage defaultMessage="Worried Old Social Media Posts Could Cost You the Job?" id="Landing / hero title" />
          </H1>
          <Paragraph className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            <FormattedMessage
              defaultMessage="HR and employers screen your Twitter, Facebook, LinkedIn, and Reddit before making hiring decisions. Old posts, controversial comments, and embarrassing content can cost you the job opportunity. Clean your profile before they review it—in minutes."
              id="Landing / hero subtitle"
            />
          </Paragraph>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink
              to={generateLocalePath(RoutesConfig.signup)}
              variant={ButtonVariant.PRIMARY}
              className="h-12 px-8 text-lg"
            >
              <FormattedMessage defaultMessage="Get started free" id="Landing / CTA primary" />
            </ButtonLink>
            <ButtonLink
              to={generateLocalePath(RoutesConfig.download)}
              variant={ButtonVariant.SECONDARY}
              className="h-12 px-8 text-lg"
            >
              <FormattedMessage defaultMessage="Download for desktop" id="Landing / CTA download" />
            </ButtonLink>
            <ButtonLink
              to={generateLocalePath(RoutesConfig.pricing)}
              variant={ButtonVariant.SECONDARY}
              className="h-12 px-8 text-lg"
            >
              <FormattedMessage defaultMessage="View pricing" id="Landing / CTA secondary" />
            </ButtonLink>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
            <span className="font-medium">1M+ users</span>
            <span className="font-medium">4.5 rating</span>
            <span className="font-medium">Made in USA</span>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="border-y bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <H2 className="text-center text-lg font-semibold text-muted-foreground">
            <FormattedMessage defaultMessage="Clean every platform HR and employers check during hiring" id="Landing / platforms intro" />
          </H2>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            <FormattedMessage
              defaultMessage="When you apply for a job, HR may screen your Twitter, Facebook, LinkedIn, Reddit, and Instagram. Delete old posts and comments that could cost you the job opportunity—before your next interview."
              id="Landing / platforms subtitle"
            />
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {PLATFORMS.map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="flex flex-col items-center gap-3 rounded-xl border bg-background p-6 shadow-sm transition-all hover:shadow-md"
              >
                <Icon className="h-10 w-10 text-muted-foreground" />
                <span className="font-medium">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <H2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            <FormattedMessage defaultMessage="Protect your job prospects before HR screens your profile" id="Landing / features title" />
          </H2>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ titleKey, titleDefault, descKey, descDefault, icon: Icon }) => (
              <div
                key={titleKey}
                className="group flex flex-col rounded-2xl border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Icon className="h-6 w-6" />
                </div>
                <H4 className="mt-6 font-semibold">
                  <FormattedMessage id={titleKey} defaultMessage={titleDefault} />
                </H4>
                <Paragraph className="mt-2 flex-1 text-sm text-muted-foreground">
                  <FormattedMessage id={descKey} defaultMessage={descDefault} />
                </Paragraph>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disappearing Mode / Digital Ghost Section */}
      <section className="border-y bg-gradient-to-br from-primary/5 to-primary/10 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-sm font-medium text-primary">
            <Shield className="h-4 w-4" />
            <FormattedMessage defaultMessage="Interview-Ready Mode" id="Landing / disappearing badge" />
          </div>
          <H2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            <FormattedMessage defaultMessage="Keep your profile interview-ready" id="Landing / digital ghost title" />
          </H2>
          <Paragraph className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            <FormattedMessage
              defaultMessage="Auto-delete new posts after a set time. Never let a hot take or old comment resurface when HR Googles your name. Your profile stays clean—without manual cleanup before every job application."
              id="Landing / digital ghost desc"
            />
          </Paragraph>
          <ButtonLink
            to={generateLocalePath(RoutesConfig.signup)}
            variant={ButtonVariant.PRIMARY}
            className="mt-8"
          >
            <FormattedMessage defaultMessage="Get started free" id="Landing / digital ghost CTA" />
          </ButtonLink>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <H2 className="text-center text-3xl font-bold tracking-tight">
            <FormattedMessage defaultMessage="Job seekers who cleaned their profiles before HR could find risky posts" id="Landing / testimonials title" />
          </H2>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map(({ quoteKey, quoteDefault, author }) => (
              <div
                key={quoteKey}
                className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md"
              >
                <Quote className="h-8 w-8 text-muted-foreground/50" />
                <Paragraph className="mt-4 flex-1 text-sm">
                  <FormattedMessage id={quoteKey} defaultMessage={quoteDefault} />
                </Paragraph>
                <p className="mt-4 text-xs font-medium text-muted-foreground">— {author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y bg-muted/30 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <H2 className="text-center text-3xl font-bold tracking-tight">
            <FormattedMessage defaultMessage="How it works" id="Landing / how it works title" />
          </H2>
          <Paragraph className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            <FormattedMessage
              defaultMessage="Remove old social media posts that could cost you the job opportunity. Four simple steps—connect, scan, filter, delete—before HR or employers screen your profile."
              id="Landing / how it works subtitle"
            />
          </Paragraph>
          <div className="mt-16 space-y-8">
            {HOW_IT_WORKS_STEPS.map(({ step, titleKey, titleDefault, descKey, descDefault }) => (
              <div key={step} className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {step}
                </div>
                <div>
                  <H4 className="font-semibold">
                    <FormattedMessage id={titleKey} defaultMessage={titleDefault} />
                  </H4>
                  <Paragraph className="mt-1 text-muted-foreground">
                    <FormattedMessage id={descKey} defaultMessage={descDefault} />
                  </Paragraph>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <ButtonLink to={generateLocalePath(RoutesConfig.howItWorks)} variant={ButtonVariant.SECONDARY}>
              <FormattedMessage defaultMessage="Learn more" id="Landing / learn more" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* FAQ - SEO */}
      <section className="px-4 py-24 sm:px-6 lg:px-8" id="faq">
        <div className="mx-auto max-w-3xl">
          <H2 className="text-center text-3xl font-bold tracking-tight">
            <FormattedMessage defaultMessage="Frequently asked questions" id="Landing / FAQ title" />
          </H2>
          <dl className="mt-12 space-y-8">
            <div>
              <dt className="text-lg font-semibold">
                <FormattedMessage defaultMessage="Can old social media posts cost me a job opportunity when HR reviews my profile?" id="Landing / FAQ 1 Q" />
              </dt>
              <dd className="mt-2 text-muted-foreground">
                <FormattedMessage
                  defaultMessage="Yes. 70% of employers screen candidates' social media before hiring. HR and recruiters review Twitter, Facebook, LinkedIn, and Reddit. Old posts, controversial comments, political content, or embarrassing material can cost you the job offer—even after a successful interview."
                  id="Landing / FAQ 1 A"
                />
              </dd>
            </div>
            <div>
              <dt className="text-lg font-semibold">
                <FormattedMessage defaultMessage="Do employers and HR check social media before hiring?" id="Landing / FAQ 2 Q" />
              </dt>
              <dd className="mt-2 text-muted-foreground">
                <FormattedMessage
                  defaultMessage="Yes. Studies show 70% of employers screen candidates' social media. HR and recruiters often review Twitter, Facebook, LinkedIn, and Reddit before making hiring decisions. Old posts, controversial comments, or embarrassing content can cost you the job offer."
                  id="Landing / FAQ 2 A"
                />
              </dd>
            </div>
            <div>
              <dt className="text-lg font-semibold">
                <FormattedMessage defaultMessage="What happens when HR finds bad posts on your social media during a job application?" id="Landing / FAQ 3 Q" />
              </dt>
              <dd className="mt-2 text-muted-foreground">
                <FormattedMessage
                  defaultMessage="Employers have rescinded job offers and rejected candidates based on social media content. Political posts, inappropriate comments, complaints about past jobs, or anything that conflicts with company values can hurt your chances. Cleaning your profile before applying reduces that risk."
                  id="Landing / FAQ 3 A"
                />
              </dd>
            </div>
            <div>
              <dt className="text-lg font-semibold">
                <FormattedMessage defaultMessage="When should I clean my social media before a job search?" id="Landing / FAQ 4 Q" />
              </dt>
              <dd className="mt-2 text-muted-foreground">
                <FormattedMessage
                  defaultMessage="Ideally before you start applying. HR may screen your profile as soon as you submit an application. Clean your Twitter, Facebook, LinkedIn, and Reddit before your first interview—or set up scheduled cleanup so your profile stays interview-ready."
                  id="Landing / FAQ 4 A"
                />
              </dd>
            </div>
            <div>
              <dt className="text-lg font-semibold">
                <FormattedMessage defaultMessage="How do I remove old social media posts before a job interview?" id="Landing / FAQ 5 Q" />
              </dt>
              <dd className="mt-2 text-muted-foreground">
                <FormattedMessage
                  defaultMessage="Connect your accounts to Scrubed, scan your posts, filter by keywords or dates, then bulk delete. Remove embarrassing or risky content from Twitter, Facebook, LinkedIn, Reddit, and more—before HR or employers screen your profile during the hiring process."
                  id="Landing / FAQ 5 A"
                />
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border bg-card p-12 text-center shadow-lg">
          <H2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            <FormattedMessage defaultMessage="Don't let old social media posts cost you the job opportunity" id="Landing / final CTA title" />
          </H2>
          <Paragraph className="mx-auto mt-4 max-w-xl text-muted-foreground">
            <FormattedMessage
              defaultMessage="Worried HR will find something that costs you the offer? Clean your profile before your next interview. Join thousands of job seekers who removed risky content before employers could screen it."
              id="Landing / final CTA subtitle"
            />
          </Paragraph>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink to={generateLocalePath(RoutesConfig.signup)} variant={ButtonVariant.PRIMARY} className="h-12 px-8">
              <FormattedMessage defaultMessage="Get started free" id="Landing / final CTA button" />
            </ButtonLink>
            <ButtonLink to={generateLocalePath(RoutesConfig.pricing)} variant={ButtonVariant.SECONDARY} className="h-12 px-8">
              <FormattedMessage defaultMessage="View pricing" id="Landing / final CTA pricing" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
};
