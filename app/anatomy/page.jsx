import Link from 'next/link';
import AnatomyGallery from '../anatomy-gallery-r3';
export const metadata={title:'Анатомический атлас — сердечно-сосудистая физиология'};
export default function AnatomyPage(){return <><header><Link className="lightlink" href="/">← Все модули</Link><h1>Анатомический атлас сердца и сосудов</h1><p>Восемь иллюстраций · пояснения и ключевые термины RU / EN / KZ</p></header><main className="container"><AnatomyGallery/></main></>;}
