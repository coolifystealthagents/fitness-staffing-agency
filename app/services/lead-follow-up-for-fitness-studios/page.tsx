import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Lead Follow-Up for Fitness Studios", "description": "The work includes timely and personalized lead follow-up communications, lead tracking and status reporting.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/lead-follow-up-for-fitness-studios"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/lead-follow-up-for-fitness-studios.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="lead-follow-up-for-fitness-studios")!; return <Landing s={s}/>}
