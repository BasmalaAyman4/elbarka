import { createPolicyRoute } from '@/components/policies/PolicyPage';
import ar from '@/components/policies/privacy.json';
import en from '@/components/policies/privacy.en.json';

const route = createPolicyRoute('privacy', { ar, en });
export const generateMetadata = route.generateMetadata;
export default route.Page;
