import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Fitness Business Process Outsourcing Services", "description": "The work includes class administration and schedule coordination, member communication and lead follow-up.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/fitness-business-process-outsourcing"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/fitness-business-process-outsourcing.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="fitness-business-process-outsourcing")!; return <Landing s={s}/>}
