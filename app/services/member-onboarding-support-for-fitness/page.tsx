import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Member Onboarding Support for Fitness", "description": "The work includes class administration and schedule coordination, member communication and lead follow-up.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/member-onboarding-support-for-fitness"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/member-onboarding-support-for-fitness.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="member-onboarding-support-for-fitness")!; return <Landing s={s}/>}
