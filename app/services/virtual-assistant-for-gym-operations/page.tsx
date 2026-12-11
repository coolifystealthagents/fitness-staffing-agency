import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Assistant for Gym Operations", "description": "The work includes class administration and schedule coordination, member communication and lead follow-up.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/virtual-assistant-for-gym-operations"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/virtual-assistant-for-gym-operations.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-assistant-for-gym-operations")!; return <Landing s={s}/>}
