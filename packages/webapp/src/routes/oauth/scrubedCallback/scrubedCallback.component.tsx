import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * OAuth callback page for Scrubed platform connections.
 * Receives redirect from backend with code, posts to opener (Settings popup parent), then closes.
 */
export const ScrubedOAuthCallback = () => {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const platform = searchParams.get('platform');
    const code = searchParams.get('code');
    const scrubedOauth = searchParams.get('scrubed_oauth');

    if (scrubedOauth && platform && code && window.opener) {
      window.opener.postMessage(
        { type: 'scrubed-oauth-callback', platform, code },
        window.location.origin
      );
      window.close();
    }
  }, [searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <p className="text-muted-foreground">
        Completing connection… You can close this window if it does not close automatically.
      </p>
    </div>
  );
};
