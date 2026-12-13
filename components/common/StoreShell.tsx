'use client';

import { usePathname } from 'next/navigation';
import { policies } from '../policies/policies';
import { PolicyLinks } from '../policies/PolicyLinks';
import { ComingSoonOverlay } from './ComingSoonOverlay';

export function StoreShell({ locale, header, children }: {
  locale: string;
  header: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname().replace(/\/$/, '');
  if (Object.values(policies[locale === 'ar' ? 'ar' : 'en']).some(({ href }) => pathname === href)) {
    return children;
  }

  return (
    <>
      <ComingSoonOverlay locale={locale} />
      <div id="site-content" className="filter blur-md pointer-events-none select-none transition-all duration-300">
        {header}
        <main>{children}</main>
        <div className="pb-[calc(4rem+env(safe-area-inset-bottom))]">
          <PolicyLinks locale={locale} />
        </div>
      </div>
    </>
  );
}
