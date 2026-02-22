import { ReactNode } from 'react';

import { Navbar } from '../navbar';

export type MarketingLayoutProps = {
  children?: ReactNode;
};

export const MarketingLayout = ({ children }: MarketingLayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
};
