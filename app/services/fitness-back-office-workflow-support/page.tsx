import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Fitness Back Office Workflow Support", "description": "The work includes class administration and scheduling coordination, member communication and lead follow-up management.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/fitness-back-office-workflow-support"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/fitness-back-office-workflow-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="fitness-back-office-workflow-support")!; return <Landing s={s}/>}
