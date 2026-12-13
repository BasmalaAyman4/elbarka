import { PolicyPage } from '@/components/policies/PolicyPage';
import { policies } from '@/components/policies/policies';
import sections from '@/components/policies/shipping.json';

const policy = policies.shipping;
export const metadata = {
  title: policy.title + ' | البركة',
  description: sections[0][1],
};

export default function Page() {
  return <PolicyPage policy={policy} sections={sections} />;
}
