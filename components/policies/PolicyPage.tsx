import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { PolicyLinks } from './PolicyLinks';
import { policies } from './policies';

import type { Locale } from '@/lib/i18n/config';
import type { PolicyKey } from './policies';

type Props = { params: Promise<{ locale: string }> };

export function createPolicyRoute(key: PolicyKey, content: Record<Locale, string[][]>) {
  async function getContent({ params }: Props) {
    const locale = (await params).locale === 'ar' ? 'ar' : 'en';
    return { locale, policy: policies[locale][key], sections: content[locale] } as const;
  }

  return {
    async generateMetadata(props: Props) {
      const { locale, policy, sections } = await getContent(props);
      return {
        title: policy.title + (locale === 'ar' ? ' | البركة' : ' | El Baraka'),
        description: sections[0][1],
        alternates: { languages: { ar: policies.ar[key].href, en: policies.en[key].href } },
      };
    },
    async Page(props: Props) {
      const { locale, sections } = await getContent(props);
      return <PolicyPage locale={locale} policyKey={key} sections={sections} />;
    },
  };
}

function PolicyPage({ locale, policyKey, sections }: {
  locale: Locale;
  policyKey: PolicyKey;
  sections: string[][];
}) {
  const ar = locale === 'ar';
  const other = ar ? 'en' : 'ar';
  const policy = policies[locale][policyKey];
  const Icon = { return: PackageCheck, shipping: Truck, privacy: ShieldCheck }[policyKey];
  return (
    <div dir={ar ? "rtl" : "ltr"} lang={locale} className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-slate-50 px-4 pb-10 text-slate-800">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center justify-between py-5">
          <Link href={"/" + locale} className="flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline">
            <ArrowRight size={18} className="ltr:rotate-180" /> {ar ? 'الرئيسية' : 'Home'}
          </Link>
          <Image src="/el-baraka-logo.jpg" alt={ar ? 'البركة' : 'El Baraka'} width={132} height={43} className="rounded-lg" />
          <Link href={policies[other][policyKey].href} lang={other} hrefLang={other}
            className="rounded-full border border-teal-200 bg-white px-3 py-2 text-sm font-bold text-teal-800 hover:bg-teal-100">
            {ar ? 'English' : 'العربية'}
          </Link>
        </header>
        <main>
          <div className="py-7 text-center sm:py-10">
            <div className="mx-auto mb-4 grid size-16 place-items-center rounded-3xl bg-teal-700 text-white shadow-lg shadow-teal-800/15">
              <Icon size={32} strokeWidth={1.6} />
            </div>
            <h1 className="text-2xl font-bold leading-relaxed text-teal-950 sm:text-4xl">{policy.title}</h1>
            <p className="mt-3 text-sm font-semibold text-teal-800 sm:text-base">{policy.highlight}</p>
          </div>
          <div className="mb-6 space-y-3">
            {sections.map(([heading, ...paragraphs], index) => (
              <details key={heading} open={index === 0} className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:border-teal-200 print:break-inside-avoid">
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl p-4 hover:bg-teal-50/50 sm:p-5 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-xl bg-teal-50 text-sm font-bold text-teal-700">{index + 1}</span>
                  <h2 className="grow font-bold leading-7 sm:text-lg">{heading}</h2>
                  <ChevronDown className="shrink-0 text-teal-700 group-open:rotate-180 motion-safe:transition-transform" size={19} />
                </summary>
                <div className="space-y-3 px-5 pb-6 text-[15px] leading-8 text-slate-700 sm:px-7 sm:text-base sm:leading-9">
                  {paragraphs.map(line => line.startsWith('• ') ? (
                    <p key={line} className="flex items-baseline gap-3"><span className="size-2 shrink-0 rounded-full bg-teal-500" />{line.slice(2)}</p>
                  ) : <p key={line}>{line}</p>)}
                  {(policyKey === 'shipping' ? index === 2 : index === sections.length - 1) && (
                    <p className="rounded-xl bg-teal-50 px-4 py-2 text-teal-900">{ar ? 'بيانات التواصل مع خدمة عملاء البركة هتتوفر قريبًا.' : 'El Baraka customer service contact details will be available soon.'}</p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </main>
        <PolicyLinks locale={locale} current={policy.href} />
      </div>
    </div>
  );
}
