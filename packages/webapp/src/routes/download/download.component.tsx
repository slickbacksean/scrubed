import { Button, Link as ButtonLink, ButtonVariant } from '@sb/webapp-core/components/buttons';
import { useGenerateLocalePath } from '@sb/webapp-core/hooks';
import { H1, H2, H3, H4, Paragraph } from '@sb/webapp-core/components/typography';
import { Alert, AlertDescription, AlertTitle } from '@sb/webapp-core/components/ui/alert';
import { Monitor, Apple, Linux } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { FormattedMessage, useIntl } from 'react-intl';
import { useState } from 'react';

import { RoutesConfig } from '../../app/config/routes';

const PLATFORMS = [
  { id: 'windows' as const, name: 'Windows', icon: Monitor },
  { id: 'macos' as const, name: 'macOS', icon: Apple },
  { id: 'linux' as const, name: 'Linux', icon: Linux },
];

const GITHUB_RELEASES_URL = 'https://github.com/scrubed/scrubed/releases';

export const Download = () => {
  const intl = useIntl();
  const generateLocalePath = useGenerateLocalePath();
  const [selectedPlatform, setSelectedPlatform] = useState<'windows' | 'macos' | 'linux'>('macos');

  const getDownloadUrl = (platform: string) => {
    if (platform === 'windows') return `${GITHUB_RELEASES_URL}/latest`;
    if (platform === 'macos') return `${GITHUB_RELEASES_URL}/latest`;
    if (platform === 'linux') return `${GITHUB_RELEASES_URL}/latest`;
    return GITHUB_RELEASES_URL;
  };

  return (
    <>
      <Helmet>
        <title>
          {intl.formatMessage({
            defaultMessage: 'Download Scrubed | Remove Old Social Media Posts Before HR Screens Your Profile',
            id: 'Download / page title',
          })}
        </title>
        <meta
          name="description"
          content="Download Scrubed desktop app for Windows, macOS, and Linux. Remove old social media posts that could cost you the job opportunity before HR and employers screen your profile. Secure sign-in with scrubed:// deep linking."
        />
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="text-center">
          <H1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            <FormattedMessage defaultMessage="Download Scrubed for desktop" id="Download / hero title" />
          </H1>
          <Paragraph className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            <FormattedMessage
              defaultMessage="Worried old posts could cost you the job? Clean your social media before HR screens your profile. Available for Windows, macOS, and Linux."
              id="Download / hero subtitle"
            />
          </Paragraph>
        </section>

        {/* Platform selector */}
        <section className="mt-12">
          <div className="flex flex-wrap justify-center gap-3">
            {PLATFORMS.map(({ id, name, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedPlatform(id)}
                className={`flex items-center gap-2 rounded-lg border px-6 py-3 transition-all ${
                  selectedPlatform === id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Download buttons */}
        <section className="mt-12 text-center">
          <ButtonLink
            href={getDownloadUrl(selectedPlatform)}
            variant={ButtonVariant.PRIMARY}
            className="h-12 px-8 text-lg"
            target="_blank"
            rel="noreferrer"
          >
            <FormattedMessage
              defaultMessage="Download for {platform}"
              id="Download / download button"
              values={{ platform: PLATFORMS.find((p) => p.id === selectedPlatform)?.name ?? selectedPlatform }}
            />
          </ButtonLink>
          <p className="mt-4 text-sm text-muted-foreground">
            <FormattedMessage
              defaultMessage="Or visit GitHub Releases for all releases"
              id="Download / releases link"
            />
            {' '}
            <a href={GITHUB_RELEASES_URL} className="underline hover:text-foreground" target="_blank" rel="noreferrer">
              GitHub Releases
            </a>
          </p>
        </section>

        {/* System requirements */}
        <section className="mt-16">
          <H2 className="text-2xl font-bold">
            <FormattedMessage defaultMessage="System requirements" id="Download / system requirements title" />
          </H2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div className="rounded-lg border bg-card p-4">
              <H4 className="font-semibold">Windows</H4>
              <Paragraph className="mt-2 text-sm text-muted-foreground">
                <FormattedMessage defaultMessage="Windows 10 or later (64-bit)" id="Download / Windows requirements" />
              </Paragraph>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <H4 className="font-semibold">macOS</H4>
              <Paragraph className="mt-2 text-sm text-muted-foreground">
                <FormattedMessage defaultMessage="macOS 10.15 (Catalina) or later" id="Download / macOS requirements" />
              </Paragraph>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <H4 className="font-semibold">Linux</H4>
              <Paragraph className="mt-2 text-sm text-muted-foreground">
                <FormattedMessage defaultMessage="Ubuntu 20.04+ or compatible (Debian)" id="Download / Linux requirements" />
              </Paragraph>
            </div>
          </div>
        </section>

        {/* Deep link info */}
        <section className="mt-12">
          <Alert variant="info">
            <AlertTitle>
              <FormattedMessage defaultMessage="Secure sign-in" id="Download / deep link title" />
            </AlertTitle>
            <AlertDescription>
              <FormattedMessage
                defaultMessage="The desktop app uses scrubed:// for secure sign-in. When you sign in on the web, you'll be redirected to the desktop app automatically."
                id="Download / deep link desc"
              />
            </AlertDescription>
          </Alert>
        </section>

        {/* CTA back to web */}
        <section className="mt-16 text-center">
          <Paragraph className="text-muted-foreground">
            <FormattedMessage defaultMessage="Prefer the web app?" id="Download / web CTA" />
          </Paragraph>
          <div className="mt-4 flex justify-center gap-4">
            <ButtonLink to={generateLocalePath(RoutesConfig.signup)} variant={ButtonVariant.PRIMARY}>
              <FormattedMessage defaultMessage="Get started free" id="Download / signup CTA" />
            </ButtonLink>
            <ButtonLink to={generateLocalePath(RoutesConfig.landing)} variant={ButtonVariant.GHOST}>
              <FormattedMessage defaultMessage="Back to home" id="Download / home CTA" />
            </ButtonLink>
          </div>
        </section>
      </div>
    </>
  );
};
