import { Outlet, useLocation } from 'react-router-dom';

import { Landing } from '../../../routes/landing';

/**
 * Layout route that explicitly renders the Landing page when at the root path (/:lang)
 * to work around React Router v6's scoring favoring dynamic routes over index routes.
 */
export const LangLayoutRoute = () => {
  const { pathname } = useLocation();
  const pathParts = pathname.split('/').filter(Boolean);

  // When at exactly /:lang (e.g. /en) - one segment - show Landing
  if (pathParts.length <= 1) {
    return <Landing />;
  }

  return <Outlet />;
};
