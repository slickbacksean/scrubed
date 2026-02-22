import { Button, Link as ButtonLink, ButtonVariant } from '@sb/webapp-core/components/buttons';
import { useGenerateLocalePath } from '@sb/webapp-core/hooks';
import { useGenerateTenantPath } from '@sb/webapp-tenants/hooks';
import { cn } from '@sb/webapp-core/lib/utils';
import { useTheme } from '@sb/webapp-core/hooks/useTheme/useTheme';
import { Sun } from 'lucide-react';
import { HTMLAttributes } from 'react';
import { FormattedMessage } from 'react-intl';

import { RoutesConfig } from '../../../../app/config/routes';
import { HeaderLogoDarkIcon, HeaderLogoIcon } from '../../../../images/icons';
import { useAuth } from '../../../hooks';

export type MarketingHeaderProps = HTMLAttributes<HTMLElement>;

export const MarketingHeader = (props: MarketingHeaderProps) => {
  const generateLocalePath = useGenerateLocalePath();
  const generateTenantPath = useGenerateTenantPath();
  const { toggleTheme } = useTheme();
  const { isLoggedIn } = useAuth();

  return (
    <header
      {...props}
      className={cn(
        'sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm',
        props.className
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-x-4 px-4 sm:px-6 lg:px-8">
        <ButtonLink to={generateLocalePath(RoutesConfig.landing)} variant={ButtonVariant.GHOST} className="p-0">
          <HeaderLogoIcon className="block h-10 w-40 dark:hidden" />
          <HeaderLogoDarkIcon className="hidden h-10 w-40 dark:block" />
        </ButtonLink>

        <nav className="hidden items-center gap-x-8 md:flex">
          <ButtonLink
            to={generateLocalePath(RoutesConfig.features)}
            variant={ButtonVariant.GHOST}
            className="text-muted-foreground hover:text-foreground"
          >
            <FormattedMessage defaultMessage="Features" id="Marketing / Features link" />
          </ButtonLink>
          <ButtonLink
            to={generateLocalePath(RoutesConfig.pricing)}
            variant={ButtonVariant.GHOST}
            className="text-muted-foreground hover:text-foreground"
          >
            <FormattedMessage defaultMessage="Pricing" id="Marketing / Pricing link" />
          </ButtonLink>
          <ButtonLink
            to={generateLocalePath(RoutesConfig.howItWorks)}
            variant={ButtonVariant.GHOST}
            className="text-muted-foreground hover:text-foreground"
          >
            <FormattedMessage defaultMessage="How it works" id="Marketing / How it works link" />
          </ButtonLink>
          <ButtonLink
            to={generateLocalePath(RoutesConfig.download)}
            variant={ButtonVariant.GHOST}
            className="text-muted-foreground hover:text-foreground"
          >
            <FormattedMessage defaultMessage="Download" id="Marketing / Download link" />
          </ButtonLink>
        </nav>

        <div className="flex items-center gap-x-4">
          <Button variant="ghost" onClick={() => toggleTheme()} className="h-10 w-10 rounded-full px-0">
            <Sun />
          </Button>
          {isLoggedIn ? (
            <ButtonLink
              to={generateTenantPath(RoutesConfig.home)}
              variant={ButtonVariant.PRIMARY}
            >
              <FormattedMessage defaultMessage="Dashboard" id="Marketing / Dashboard button" />
            </ButtonLink>
          ) : (
            <>
              <ButtonLink
                to={generateLocalePath(RoutesConfig.login)}
                variant={ButtonVariant.GHOST}
              >
                <FormattedMessage defaultMessage="Log in" id="Marketing / Log in button" />
              </ButtonLink>
              <ButtonLink
                to={generateLocalePath(RoutesConfig.signup)}
                variant={ButtonVariant.PRIMARY}
              >
                <FormattedMessage defaultMessage="Get started" id="Marketing / Get started button" />
              </ButtonLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
