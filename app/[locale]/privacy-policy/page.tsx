import { PolicyPage } from '@/components/policies/PolicyPage';
import { policies } from '@/components/policies/policies';
import sections from '@/components/policies/privacy.json';

const policy = policies.privacy;
export const metadata = {
  title: policy.title + ' | البركة',
  description: sections[0][1],
};

export default function Page() {
  return <PolicyPage policy={policy} sections={sections} />;
}
