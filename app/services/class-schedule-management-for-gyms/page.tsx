import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Class Schedule Management for Gyms", "description": "The work includes class schedule coordination and updates, trainer records management.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/class-schedule-management-for-gyms"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/class-schedule-management-for-gyms.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="class-schedule-management-for-gyms")!; return <Landing s={s}/>}
