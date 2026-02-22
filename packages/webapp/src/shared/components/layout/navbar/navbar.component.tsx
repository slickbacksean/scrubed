import { useCommonQuery } from '@sb/webapp-api-client/providers';
import { Button, Link as ButtonLink, ButtonVariant } from '@sb/webapp-core/components/buttons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@sb/webapp-core/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@sb/webapp-core/components/ui/popover';
import { useGenerateLocalePath, useOpenState } from '@sb/webapp-core/hooks';
import { useTheme } from '@sb/webapp-core/hooks/useTheme/useTheme';
import { cn } from '@sb/webapp-core/lib/utils';
import { Notifications } from '@sb/webapp-notifications';
import { TenantSwitch } from '@sb/webapp-tenants/components/tenantSwitch';
import { useGenerateTenantPath } from '@sb/webapp-tenants/hooks';
import { LogOut, Menu, Moon, Sun, User } from 'lucide-react';
import { HTMLAttributes, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormattedMessage, useIntl } from 'react-intl';

import { RoutesConfig } from '../../../../app/config/routes';
import { HeaderLogoDarkIcon, HeaderLogoIcon } from '../../../../images/icons';
import notificationTemplates from '../../../constants/notificationTemplates';
import getNotificationEvents from '../../../events/notificationEvents';
import { useAuth } from '../../../hooks';
import { Avatar } from '../../avatar';
import { LayoutContext } from '../layout.context';

export type NavbarProps = HTMLAttributes<HTMLElement> & {
  showSidebarToggle?: boolean;
};

export const Navbar = ({ showSidebarToggle = false, ...props }: NavbarProps) => {
  const intl = useIntl();
  const { isLoggedIn, currentUser } = useAuth();
  const { toggleTheme } = useTheme();
  const userDropdown = useOpenState(false);
  const mobileNavOpen = useOpenState(false);
  const navigate = useNavigate();
  const generateLocalePath = useGenerateLocalePath();
  const generateTenantPath = useGenerateTenantPath();
  const layoutContext = useContext(LayoutContext);
  const { reload: reloadCommonQuery } = useCommonQuery();
  const events = getNotificationEvents({ reloadCommonQuery });

  const isSidebarAvailable = layoutContext?.isSidebarAvailable ?? false;
  const setSideMenuOpen = layoutContext?.setSideMenuOpen;
  const isSideMenuOpen = layoutContext?.isSideMenuOpen ?? false;

  return (
    <header
      {...props}
      className={cn(
        'sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        props.className
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-x-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-x-8">
          {showSidebarToggle && isSidebarAvailable && setSideMenuOpen && (
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground lg:hidden"
              onClick={() => setSideMenuOpen(true)}
              aria-expanded={isSideMenuOpen}
              aria-label={intl.formatMessage({
                id: 'Navbar / Menu aria label',
                defaultMessage: 'Open menu',
              })}
            >
              <Menu className="h-6 w-6" />
            </button>
          )}
          <ButtonLink to={generateLocalePath(RoutesConfig.landing)} variant={ButtonVariant.GHOST} className="p-0">
            <HeaderLogoIcon className="block h-8 w-32 dark:hidden" />
            <HeaderLogoDarkIcon className="hidden h-8 w-32 dark:block" />
          </ButtonLink>

          <nav className="hidden items-center gap-x-1 md:flex">
            <ButtonLink
              to={generateLocalePath(RoutesConfig.features)}
              variant={ButtonVariant.GHOST}
              className="text-muted-foreground hover:text-foreground"
            >
              <FormattedMessage defaultMessage="Features" id="Navbar / Features link" />
            </ButtonLink>
            <ButtonLink
              to={generateLocalePath(RoutesConfig.pricing)}
              variant={ButtonVariant.GHOST}
              className="text-muted-foreground hover:text-foreground"
            >
              <FormattedMessage defaultMessage="Pricing" id="Navbar / Pricing link" />
            </ButtonLink>
            <ButtonLink
              to={generateLocalePath(RoutesConfig.howItWorks)}
              variant={ButtonVariant.GHOST}
              className="text-muted-foreground hover:text-foreground"
            >
              <FormattedMessage defaultMessage="How it works" id="Navbar / How it works link" />
            </ButtonLink>
          </nav>

          {/* Mobile nav menu - only when not showing sidebar toggle */}
          {(!showSidebarToggle || !isSidebarAvailable) && (
            <DropdownMenu open={mobileNavOpen.isOpen} onOpenChange={mobileNavOpen.setIsOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label={intl.formatMessage({
                    id: 'Navbar / Mobile nav',
                    defaultMessage: 'Open navigation menu',
                  })}
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem
                  onSelect={() => {
                    navigate(generateLocalePath(RoutesConfig.features));
                    mobileNavOpen.close();
                  }}
                >
                  <FormattedMessage defaultMessage="Features" id="Navbar / Features mobile" />
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => {
                    navigate(generateLocalePath(RoutesConfig.pricing));
                    mobileNavOpen.close();
                  }}
                >
                  <FormattedMessage defaultMessage="Pricing" id="Navbar / Pricing mobile" />
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => {
                    navigate(generateLocalePath(RoutesConfig.howItWorks));
                    mobileNavOpen.close();
                  }}
                >
                  <FormattedMessage defaultMessage="How it works" id="Navbar / How it works mobile" />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        <div className="flex items-center gap-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleTheme()}
            className="relative h-9 w-9 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            aria-label={intl.formatMessage({
              id: 'Navbar / Theme toggle',
              defaultMessage: 'Toggle theme',
            })}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          {isLoggedIn ? (
            <>
              {isSidebarAvailable && <TenantSwitch />}
              <Notifications key={currentUser?.id ?? 'default'} templates={notificationTemplates} events={events} />
              <div className="relative hidden md:block">
                <Popover open={userDropdown.isOpen} onOpenChange={userDropdown.setIsOpen}>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-lg p-1.5 transition-colors hover:bg-accent"
                      aria-expanded={userDropdown.isOpen}
                      aria-label={intl.formatMessage({
                        id: 'Navbar / User menu aria label',
                        defaultMessage: 'Open user menu',
                      })}
                    >
                      <Avatar className="h-8 w-8" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-48 p-2" align="end" side="bottom" sideOffset={8}>
                    <div className="flex flex-col gap-1">
                      <ButtonLink
                        onClick={userDropdown.close}
                        to={generateLocalePath(RoutesConfig.profile)}
                        variant={ButtonVariant.GHOST}
                        icon={<User size={18} />}
                        className="justify-start"
                      >
                        <FormattedMessage defaultMessage="Profile" id="Navbar / Profile" />
                      </ButtonLink>
                      <ButtonLink
                        onClick={userDropdown.close}
                        to={generateTenantPath(RoutesConfig.home)}
                        variant={ButtonVariant.GHOST}
                        className="justify-start"
                      >
                        <FormattedMessage defaultMessage="Dashboard" id="Navbar / Dashboard" />
                      </ButtonLink>
                      <ButtonLink
                        onClick={userDropdown.close}
                        to={generateLocalePath(RoutesConfig.logout)}
                        variant={ButtonVariant.GHOST}
                        className="justify-start"
                        icon={<LogOut size={18} />}
                      >
                        <FormattedMessage defaultMessage="Log out" id="Navbar / Log out" />
                      </ButtonLink>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
              <ButtonLink
                to={generateTenantPath(RoutesConfig.home)}
                variant={ButtonVariant.PRIMARY}
                className="md:hidden"
              >
                <FormattedMessage defaultMessage="Dashboard" id="Navbar / Dashboard mobile" />
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink
                to={generateLocalePath(RoutesConfig.login)}
                variant={ButtonVariant.GHOST}
                className="hidden sm:inline-flex"
              >
                <FormattedMessage defaultMessage="Log in" id="Navbar / Log in" />
              </ButtonLink>
              <ButtonLink to={generateLocalePath(RoutesConfig.signup)} variant={ButtonVariant.PRIMARY}>
                <FormattedMessage defaultMessage="Get started" id="Navbar / Get started" />
              </ButtonLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
