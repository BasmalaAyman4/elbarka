import Link from 'next/link';
import { policies } from './policies';

export function PolicyLinks({ locale, dark = false, current = '' }: {
  locale: string;
  dark?: boolean;
  current?: string;
}) {
  const ar = locale === 'ar';
  return (
    <footer lang={locale} dir={ar ? "rtl" : "ltr"} className="relative">
      <nav aria-label={ar ? 'سياسات البركة' : 'El Baraka policies'} className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
        {Object.values(policies[ar ? 'ar' : 'en']).map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current === href ? 'page' : undefined}
            className={`py-3 underline-offset-4 hover:underline aria-[current=page]:underline ${dark ? 'text-teal-100' : 'text-teal-800'}`}>
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
