import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Fitness Studio Operational Support", "description": "The work includes class administration and schedule coordination, member communication and lead follow-up.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/fitness-studio-operational-support"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/fitness-studio-operational-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="fitness-studio-operational-support")!; return <Landing s={s}/>}
