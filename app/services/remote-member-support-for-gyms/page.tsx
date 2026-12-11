import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Member Support for Gyms", "description": "The work includes class administration and schedule coordination, member communication and lead follow-up.", "alternates": {"canonical": "https://fitnessstaffingagency.com/services/remote-member-support-for-gyms"}, "openGraph": {"images": ["https://fitnessstaffingagency.com/service-photos/remote-member-support-for-gyms.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="remote-member-support-for-gyms")!; return <Landing s={s}/>}
