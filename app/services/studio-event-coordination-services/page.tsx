import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Studio Event Coordination Services", "description": "The work includes class schedule coordination and management, member communication and lead follow-up.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/studio-event-coordination-services"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/studio-event-coordination-services.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="studio-event-coordination-services")!; return <Landing s={s}/>}
