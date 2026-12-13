import { createPolicyRoute } from '@/components/policies/PolicyPage';
import ar from '@/components/policies/shipping.json';
import en from '@/components/policies/shipping.en.json';

const route = createPolicyRoute('shipping', { ar, en });
export const generateMetadata = route.generateMetadata;
export default route.Page;
