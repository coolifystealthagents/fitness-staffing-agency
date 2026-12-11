import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Fitness Staff Scheduling Services", "description": "The work includes class schedule coordination and updates, trainer availability and records management.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/fitness-staff-scheduling-services"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/fitness-staff-scheduling-services.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="fitness-staff-scheduling-services")!; return <Landing s={s}/>}
