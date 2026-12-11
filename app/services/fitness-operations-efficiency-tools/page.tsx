import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Fitness Operations Efficiency Tools Support", "description": "The work includes remote class administration and schedule coordination, member communication and lead follow-up management.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/fitness-operations-efficiency-tools"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/fitness-operations-efficiency-tools.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="fitness-operations-efficiency-tools")!; return <Landing s={s}/>}
