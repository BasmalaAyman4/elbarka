import { PolicyPage } from '@/components/policies/PolicyPage';
import { policies } from '@/components/policies/policies';
import sections from '@/components/policies/return.json';

const policy = policies.return;
export const metadata = {
  title: policy.title + ' | البركة',
  description: sections[0][1],
};

export default function Page() {
  return <PolicyPage policy={policy} sections={sections} />;
}
