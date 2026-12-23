import Link from 'next/link';
import ReadingResources from '../reading-resources-r3';
import LearningRoute from '../learning-route-r3';
export const metadata={title:'Маршрут обучения и научные источники'};
export default function Sources(){return <><header><Link className="lightlink" href="/">← Все модули</Link><h1>Маршрут обучения и научные источники</h1></header><main className="container"><LearningRoute/><h2>Как связать материал с практикой</h2><p>ЭКГ отражает электрическую активность; механические события и выброс крови изучайте вместе с сердечным циклом и ЭхоКГ. Для каждой модели сначала определите управляемую величину, затем постоянные условия и пределы модели. Учебные модели не воспроизводят все механизмы организма.</p><p>Существующие источники каждого модуля сохранены в разделе 17. Ниже — дополнительные ссылки с назначением чтения. Обозначения RU / EN / KZ относятся к нашим пояснениям; язык внешнего источника указан отдельно.</p><ReadingResources/></main></>}
