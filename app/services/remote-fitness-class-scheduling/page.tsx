import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Fitness Class Scheduling Services", "description": "The work includes class schedule coordination and calendar management, member communication and class reminders.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/remote-fitness-class-scheduling"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/remote-fitness-class-scheduling.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="remote-fitness-class-scheduling")!; return <Landing s={s}/>}
