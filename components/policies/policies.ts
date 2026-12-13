export const policies = {
  en: {
    return: {
      title: 'Returns and Exchanges Policy',
      label: 'Returns and exchanges',
      href: '/en/return-policy',
      highlight: 'Within 30 days of purchase',
    },
    shipping: {
      title: 'Shipping Policy',
      label: 'Shipping',
      href: '/en/shipping-policy',
      highlight: 'We prepare and ship orders within 4–5 business days',
    },
    privacy: {
      title: 'Privacy Policy',
      label: 'Privacy',
      href: '/en/privacy-policy',
      highlight: 'Last updated October 5, 2026',
    },
  },
  ar: {
    return: {
      title: 'سياسة الاستبدال والاسترجاع',
      label: 'الاستبدال والاسترجاع',
      href: '/ar/return-policy',
      highlight: 'خلال 30 يومًا من تاريخ الشراء',
    },
    shipping: {
      title: 'سياسة الشحن',
      label: 'الشحن',
      href: '/ar/shipping-policy',
      highlight: 'تجهيز وشحن الطلبات خلال 4–5 أيام عمل',
    },
    privacy: {
      title: 'سياسة الخصوصية',
      label: 'الخصوصية',
      href: '/ar/privacy-policy',
      highlight: 'آخر تحديث: 5 أكتوبر 2026',
    },
  },
};

export type PolicyKey = keyof typeof policies.ar;
