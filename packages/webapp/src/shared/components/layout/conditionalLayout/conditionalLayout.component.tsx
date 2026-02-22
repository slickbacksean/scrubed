import { Outlet, useLocation } from 'react-router-dom';

import { Layout } from '../layout.component';
import { MarketingLayout } from '../marketingLayout';

const MARKETING_PATH_SEGMENTS = ['pricing', 'features', 'how-it-works', 'download'];

export const ConditionalLayout = () => {
  const { pathname } = useLocation();
  const pathParts = pathname.split('/').filter(Boolean);

  const isMarketingRoute =
    pathParts.length <= 1 ||
    (pathParts.length === 2 && MARKETING_PATH_SEGMENTS.includes(pathParts[1]));

  if (isMarketingRoute) {
    return (
      <MarketingLayout>
        <Outlet />
      </MarketingLayout>
    );
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};
