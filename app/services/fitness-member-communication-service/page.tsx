import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Fitness Member Communication Service", "description": "The work includes member communication management including email and SMS campaigns, lead follow-up and engagement tracking.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/fitness-member-communication-service"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/fitness-member-communication-service.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="fitness-member-communication-service")!; return <Landing s={s}/>}
