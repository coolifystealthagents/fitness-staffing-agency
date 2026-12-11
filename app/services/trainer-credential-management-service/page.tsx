import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Trainer Credential Management Service", "description": "The work includes trainer certification and license tracking, automated renewal reminders and compliance alerts.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/trainer-credential-management-service"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/trainer-credential-management-service.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="trainer-credential-management-service")!; return <Landing s={s}/>}
