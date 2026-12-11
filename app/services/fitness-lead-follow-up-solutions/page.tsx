import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Fitness Lead Follow-Up Solutions", "description": "The work includes timely and personalized lead follow-up communication, accurate tracking and management of prospective member interactions.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/fitness-lead-follow-up-solutions"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/fitness-lead-follow-up-solutions.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="fitness-lead-follow-up-solutions")!; return <Landing s={s}/>}
