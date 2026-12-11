import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Membership Administration Outsourcing", "description": "The work includes class administration and schedule coordination, member communication and lead follow-up.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/membership-administration-outsourcing"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/membership-administration-outsourcing.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="membership-administration-outsourcing")!; return <Landing s={s}/>}
