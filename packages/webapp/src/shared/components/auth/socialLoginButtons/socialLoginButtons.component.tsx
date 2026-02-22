import { useOAuthLogin } from '@sb/webapp-api-client/api/auth';
import { Button, ButtonVariant } from '@sb/webapp-core/components/buttons';
import { Linkedin } from 'lucide-react';
import { HTMLAttributes } from 'react';
import { FormattedMessage } from 'react-intl';

import { FacebookIcon, GoogleIcon } from '../../../../images/icons';
import { OAuthProvider } from '../../../../modules/auth/auth.types';

export enum SignupButtonsVariant {
  LOGIN,
  SIGNUP,
}

export type SocialLoginButtonsProps = HTMLAttributes<HTMLDivElement> & {
  variant: SignupButtonsVariant;
};

export const SocialLoginButtons = ({ variant, ...props }: SocialLoginButtonsProps) => {
  const oAuthLogin = useOAuthLogin();
  const handleGoogleLogin = () => oAuthLogin(OAuthProvider.Google);
  const handleFacebookLogin = () => oAuthLogin(OAuthProvider.Facebook);
  const handleLinkedInLogin = () => oAuthLogin(OAuthProvider.LinkedIn);

  return (
    <div className="flex w-full flex-col gap-4" {...props}>
      <Button
        className="flex gap-1"
        icon={<FacebookIcon />}
        variant={ButtonVariant.SECONDARY}
        onClick={handleFacebookLogin}
      >
        {variant === SignupButtonsVariant.LOGIN ? (
          <FormattedMessage defaultMessage="Log in with Facebook" id="Auth / Login / Facebook login button" />
        ) : (
          <FormattedMessage defaultMessage="Sign up with Facebook" id="Auth / Signup / Facebook signup button" />
        )}
      </Button>

      <Button
        className="flex gap-1"
        icon={<GoogleIcon />}
        variant={ButtonVariant.SECONDARY}
        onClick={handleGoogleLogin}
      >
        {variant === SignupButtonsVariant.LOGIN ? (
          <FormattedMessage defaultMessage="Log in with Google" id="Auth / Login / Google login button" />
        ) : (
          <FormattedMessage defaultMessage="Sign up with Google" id="Auth / Signup / Google signup button" />
        )}
      </Button>

      <Button
        className="flex gap-1"
        icon={<Linkedin className="h-5 w-5" />}
        variant={ButtonVariant.SECONDARY}
        onClick={handleLinkedInLogin}
      >
        {variant === SignupButtonsVariant.LOGIN ? (
          <FormattedMessage defaultMessage="Log in with LinkedIn" id="Auth / Login / LinkedIn login button" />
        ) : (
          <FormattedMessage defaultMessage="Sign up with LinkedIn" id="Auth / Signup / LinkedIn signup button" />
        )}
      </Button>
    </div>
  );
};
