import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Trainer Records Management Services", "description": "The work includes comprehensive trainer credential tracking and updates, centralized digital database for easy access and compliance.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/trainer-records-management"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/trainer-records-management.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="trainer-records-management")!; return <Landing s={s}/>}
