import { createPolicyRoute } from '@/components/policies/PolicyPage';
import ar from '@/components/policies/return.json';
import en from '@/components/policies/return.en.json';

const route = createPolicyRoute('return', { ar, en });
export const generateMetadata = route.generateMetadata;
export default route.Page;
