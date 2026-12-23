import {c} from './schema.js';
export default [
c("CV11-01",
"diameter-error-propagation",
[
 "Диаметр LVOT завысили на 10%, VTI не меняли. Как изменилась рассчитанная величина УО при круглом сечении?",
 "LVOT diameter is overestimated by 10% with unchanged VTI. How does calculated SV change for a circular section?",
 "LVOT диаметрі 10% артық өлшенді, VTI өзгермеді. Дөңгелек қимада есептелген СК қалай өзгереді?"
],
[
 [
  "Увеличилась на 10%",
  "Увеличилась на 21%",
  "Уменьшилась на 1%",
  "Не меняется"
 ],
 [
  "Increased by 10%",
  "Increased by 21%",
  "Decreased by 1%",
  "Unchanged"
 ],
 [
  "10%-ға артты",
  "21%-ға артты",
  "1%-ға азайды",
  "Өзгермейді"
 ]
],
1,
[
 "Площадь пропорциональна d²: 1,1²=1,21. При постоянном VTI та же относительная ошибка переходит в УО; диаметр требует особенно точного измерения.",
 "Area scales with d²: 1.1²=1.21. At fixed VTI, the same relative error enters SV; diameter measurement therefore needs particular care.",
 "Аудан d²-қа тәуелді: 1,1²=1,21. VTI тұрақты болса, дәл сол салыстырмалы қателік СК-ге өтеді; диаметрді мұқият өлшеу қажет."
]),
c("CV11-02",
"angle-versus-real-flow-change",
[
 "В неизменной модели потока луч отклонили от 0° до 60°, угловую поправку не вводили. Почему измеренная скорость стала вдвое меньше?",
 "In an unchanged flow model the beam angle changes from 0° to 60° without correction. Why does measured velocity halve?",
 "Ағыны өзгермеген модельде сәуле бұрышы 0°-тан 60°-қа өзгерді, түзету енгізілмеді. Өлшенген жылдамдық неге екі есе азайды?"
],
[
 [
  "Действительный поток обязательно уменьшился",
  "Площадь обязательно удвоилась",
  "Частота сердца обязательно упала",
  "Регистрируется проекция v·cosθ"
 ],
 [
  "True flow must have fallen",
  "Area must have doubled",
  "Heart rate must have fallen",
  "The measured component is v·cosθ"
 ],
 [
  "Нақты ағын міндетті азайды",
  "Аудан міндетті екі еселенді",
  "ЖСЖ міндетті төмендеді",
  "v·cosθ проекциясы тіркеледі"
 ]
],
3,
[
 "cos60°=0,5. Изменение геометрии измерения имитирует изменение скорости, поэтому между исследованиями нужно сравнивать направление луча.",
 "cos60°=0.5. Changed measurement geometry can mimic a velocity change, so beam alignment must be compared between recordings.",
 "cos60°=0,5. Өлшеу геометриясының өзгеруі жылдамдық өзгерісіне ұқсауы мүмкін; жазбаларда сәуле бағытын салыстыру қажет."
]),
c("CV11-03",
"equal-peak-different-integral",
[
 "Два идеальных профиля скорости имеют пик 80 см/с и длительность 0,25 с: один треугольный, другой прямоугольный. Их VTI?",
 "Two ideal velocity profiles peak at 80 cm/s and last 0.25 s: one triangular, one rectangular. What are their VTIs?",
 "Екі идеал жылдамдық профилінің шыңы 80 см/с, ұзақтығы 0,25 с: бірі үшбұрышты, бірі тікбұрышты. VTI мәндері қандай?"
],
[
 [
  "10 и 20 см",
  "Оба 80 см",
  "20 и 10 см",
  "Оба 0,25 см"
 ],
 [
  "10 and 20 cm",
  "Both 80 cm",
  "20 and 10 cm",
  "Both 0.25 cm"
 ],
 [
  "10 және 20 см",
  "Екеуі де 80 см",
  "20 және 10 см",
  "Екеуі де 0,25 см"
 ]
],
0,
[
 "VTI — площадь под кривой скорости: ½×80×0,25 и 80×0,25. Одинаковая пиковая скорость не обеспечивает одинакового объёма выброса.",
 "VTI is the area under velocity versus time: ½×80×0.25 and 80×0.25. Equal peak velocity does not ensure equal ejected volume.",
 "VTI — жылдамдық–уақыт қисығының ауданы: ½×80×0,25 және 80×0,25. Бірдей шың бірдей айдалған көлемге кепіл емес."
]),
c("CV11-04",
"pw-cw-tradeoff",
[
 "Импульсный Допплер даёт алиасинг быстрого потока. Какое преимущество и ограничение перехода на непрерывноволновой режим важно объяснить?",
 "Pulsed Doppler aliases a high-velocity flow. Which advantage and limitation of continuous-wave Doppler should be explained?",
 "Импульстік Допплер жылдам ағынды алиасингпен көрсетеді. Үздіксіз толқынды режимнің қай артықшылығы мен шектеуін түсіндіру керек?"
],
[
 [
  "Он прямо измеряет давление манжетой",
  "Он сохраняет точную глубинную выборку автоматически",
  "Можно регистрировать высокие скорости, но теряется однозначная локализация по глубине",
  "Он устраняет любую угловую ошибку"
 ],
 [
  "It directly measures cuff pressure",
  "It automatically retains exact depth selection",
  "High velocities can be recorded, but unambiguous depth localization is lost",
  "It eliminates every angle error"
 ],
 [
  "Ол манжета қысымын тікелей өлшейді",
  "Тереңдік бойынша дәл таңдауды автоматты сақтайды",
  "Жоғары жылдамдық жазылады, бірақ тереңдік бойынша бірмәнді орналасу жоғалады",
  "Ол барлық бұрыш қатесін жояды"
 ]
],
2,
[
 "CW не ограничен тем же пределом Найквиста, что обычный PW, но принимает сигналы вдоль луча. Снятие алиасинга не решает все измерительные проблемы.",
 "CW avoids the ordinary PW Nyquist limit but receives signals along the beam. Removing aliasing does not solve every measurement problem.",
 "CW кәдімгі PW Найквист шегімен шектелмейді, бірақ сәуле бойынан сигнал алады. Алиасингті жою барлық өлшеу мәселесін шешпейді."
]),
c("CV11-05",
"mismatched-area-velocity-sites",
[
 "Площадь взяли из широкой части LVOT, а VTI — из более узкой области с ускоренным потоком. Почему произведение может завысить УО?",
 "Area is taken from a wide LVOT segment but VTI from a narrower accelerated region. Why can the product overestimate SV?",
 "Аудан LVOT-тың кең бөлігінен, VTI жылдамдығы жоғары тар бөліктен алынды. Көбейтінді неге СК-ні артық бағалауы мүмкін?"
],
[
 [
  "См² нельзя умножать на см",
  "Площадь и скорость относятся к разным сечениям",
  "Любое сужение сохраняет одинаковую скорость",
  "VTI является давлением"
 ],
 [
  "cm² cannot multiply cm",
  "Area and velocity refer to different sections",
  "Every narrowing preserves identical velocity",
  "VTI is pressure"
 ],
 [
  "См²-ті см-ге көбейтуге болмайды",
  "Аудан мен жылдамдық әртүрлі қимаға тиесілі",
  "Кез келген тарылуда жылдамдық бірдей",
  "VTI — қысым"
 ]
],
1,
[
 "Для оценки объёма согласуют место измерения площади и интеграла скорости. В неразветвлённой модели сохранение потока сопровождается обратным изменением площади и скорости.",
 "Area and velocity integral must represent a matched measurement site. In an unbranched model, flow conservation links smaller area to greater velocity.",
 "Көлемді бағалауда аудан мен жылдамдық интегралының өлшеу орны сәйкес болуы тиіс. Тармақталмаған модельде ағын сақталса, аудан азайғанда жылдамдық өседі."
]),
c("CV11-06",
"foreshortening-ratio-bias",
[
 "При укороченной эхопроекции КДО и КСО занижены. Можно ли считать ФВ точной лишь потому, что оба объёма меньше истинных?",
 "A foreshortened echo view underestimates EDV and ESV. Is EF necessarily accurate because both volumes are underestimated?",
 "Қысқарған эхокөріністе СДК мен ССК кем бағаланды. Екі көлем де кем болғандықтан ЛФ міндетті дәл бола ма?"
],
[
 [
  "Да, любое отношение устраняет ошибки",
  "Да, геометрия не влияет на ФВ",
  "Да, ошибки объёмов всегда равны в процентах",
  "Нет, относительные ошибки могут различаться"
 ],
 [
  "Yes, every ratio cancels errors",
  "Yes, geometry never affects EF",
  "Yes, volume errors always have equal percentages",
  "No, relative errors may differ"
 ],
 [
  "Иә, кез келген қатынас қатені жояды",
  "Иә, геометрия ЛФ-ға әсер етпейді",
  "Иә, көлем қателерінің пайызы әрдайым тең",
  "Жоқ, салыстырмалы қателер бөлек болуы мүмкін"
 ]
],
3,
[
 "Компенсация ошибок в отношении требует специальных условий. Нужно проверять плоскость, границы эндокарда и сопоставимость фаз, а не полагаться на деление само по себе.",
 "Error cancellation in a ratio requires particular conditions. View, endocardial tracing and phase matching must be checked rather than relying on division alone.",
 "Қатынаста қатенің өтелуіне арнайы шарт керек. Тек бөлуді негіз етпей, көріністі, эндокард шекарасын және фазалардың сәйкестігін тексеру қажет."
]),
c("CV11-07",
"static-frames-not-relaxation-rate",
[
 "Две модели имеют одинаковые конечные диастолические кадры, но разную скорость расслабления. Почему одних неподвижных кадров недостаточно для сравнения скорости?",
 "Two models have identical end-diastolic frames but different relaxation rates. Why are static frames alone insufficient to compare the rates?",
 "Екі модельдің соңғы диастолалық кадрлары бірдей, бірақ босаңсу жылдамдығы бөлек. Неге жылдамдықты салыстыруға қозғалмайтын кадр жеткіліксіз?"
],
[
 [
  "Нужна информация об изменениях во времени",
  "Одинаковый конечный кадр гарантирует одинаковую динамику",
  "Один объём полностью определяет скорость расслабления",
  "Расслабление не имеет временной характеристики"
 ],
 [
  "Time-resolved changes are needed",
  "Equal final frames guarantee equal dynamics",
  "One volume completely determines relaxation rate",
  "Relaxation has no time dimension"
 ],
 [
  "Уақыт ішіндегі өзгеріс туралы дерек қажет",
  "Бірдей соңғы кадр бірдей динамикаға кепіл",
  "Бір көлем босаңсу жылдамдығын толық анықтайды",
  "Босаңсудың уақыттық сипаты жоқ"
 ]
],
0,
[
 "Одинаковое конечное состояние может достигаться разными путями. Для скорости и временных постоянных нужны согласованные динамические записи, а не только итоговая геометрия.",
 "The same final state can be reached by different trajectories. Rates and time constants require matched dynamic recordings, not final geometry alone.",
 "Бір соңғы күйге әртүрлі жолмен жетуге болады. Жылдамдық пен уақыт тұрақтысына тек соңғы геометрия емес, сәйкес динамикалық жазба қажет."
]),
c("CV11-08",
"repeatability-not-overprecision",
[
 "ФВ изменилась с 60 до 58%, а воспроизводимость данного протокола порядка ±5 процентных пунктов. Что обоснованно?",
 "EF changes from 60% to 58%, while protocol repeatability is about ±5 percentage points. Which conclusion is justified?",
 "ЛФ 60%-дан 58%-ға өзгерді, ал хаттама қайталанғыштығы шамамен ±5 пайыздық тармақ. Қай тұжырым негізді?"
],
[
 [
  "Это доказывает прогрессирование болезни",
  "Разница точно отражает потерю 2% кардиомиоцитов",
  "Нужно оценить погрешность и сопоставимость записей",
  "Повторные измерения больше не нужны"
 ],
 [
  "This proves disease progression",
  "It exactly measures loss of 2% of cardiomyocytes",
  "Measurement uncertainty and comparable acquisition must be assessed",
  "Further measurements are unnecessary"
 ],
 [
  "Бұл аурудың үдеуін дәлелдейді",
  "Бұл кардиомиоциттің 2% жоғалуын дәл өлшейді",
  "Қателік пен жазбалардың сәйкестігін бағалау қажет",
  "Қайта өлшеу қажет емес"
 ]
],
2,
[
 "Небольшое различие может быть измерительной вариабельностью. Указанный разброс относится к условному протоколу задачи, не к универсальной точности всех эхосистем.",
 "A small difference may reflect measurement variability. The stated spread belongs to this hypothetical protocol, not every echocardiographic system.",
 "Кіші айырма өлшеу өзгергіштігінен болуы мүмкін. Берілген шашырау барлық эхожүйеге емес, осы шартты хаттамаға тиесілі."
]),
c("CV11-09",
"m-mode-spatial-sampling",
[
 "M-режим показывает движение стенки вдоль одной линии. Почему её укорочение не равно автоматически изменению объёма всей камеры?",
 "M-mode records wall motion along one line. Why is shortening on that line not automatically a whole-chamber volume change?",
 "M-режим қабырға қозғалысын бір сызық бойымен жазады. Неге ондағы қысқару бүкіл камера көлемінің өзгерісіне автоматты тең емес?"
],
[
 [
  "Время в M-режиме отсутствует",
  "Одна линия не описывает всю трёхмерную геометрию",
  "M-режим всегда измеряет только кровь",
  "Объём не зависит от формы"
 ],
 [
  "M-mode contains no time axis",
  "One line does not describe full three-dimensional geometry",
  "M-mode always measures blood only",
  "Volume is independent of shape"
 ],
 [
  "M-режимде уақыт осі жоқ",
  "Бір сызық толық үшөлшемді геометрияны сипаттамайды",
  "M-режим тек қанды өлшейді",
  "Көлем пішінге тәуелсіз"
 ]
],
1,
[
 "Связь линейного размера и объёма требует геометрических допущений. Регионарное движение и форма камеры могут делать одномерную оценку непредставительной.",
 "Relating linear size to volume requires geometric assumptions. Regional motion and chamber shape can make a one-dimensional estimate unrepresentative.",
 "Сызықтық өлшем мен көлемді байланыстыруға геометриялық жорамал керек. Аймақтық қозғалыс пен камера пішіні бірөлшемді бағаны өкілдіксіз етуі мүмкін."
]),
c("CV11-10",
"ultrasound-round-trip-distance",
[
 "Эхо вернулось через 13 мкс. В модели скорость звука 1540 м/с. Какова глубина отражателя с учётом пути туда и обратно?",
 "An echo returns after 13 μs. Sound speed is modeled as 1540 m/s. What is reflector depth allowing for the round trip?",
 "Эхо 13 мкс-тан кейін қайтты. Модельде дыбыс жылдамдығы 1540 м/с. Барып-қайту жолын ескергендегі шағылдырғыш тереңдігі қандай?"
],
[
 [
  "Около 2 см",
  "Около 20 см",
  "Около 0,1 мм",
  "Около 1 см"
 ],
 [
  "About 2 cm",
  "About 20 cm",
  "About 0.1 mm",
  "About 1 cm"
 ],
 [
  "Шамамен 2 см",
  "Шамамен 20 см",
  "Шамамен 0,1 мм",
  "Шамамен 1 см"
 ]
],
3,
[
 "Глубина ct/2≈0,010 м. Забытый делитель 2 удваивает расстояние; скорость звука здесь — заданное приближение.",
 "Depth is ct/2≈0.010 m. Omitting the factor of two doubles the distance; sound speed is a stated approximation here.",
 "Тереңдік ct/2≈0,010 м. Екіге бөлуді ұмыту қашықтықты екі еселейді; дыбыс жылдамдығы мұнда берілген жуықтау."
]),
c("CV11-11",
"transmit-frequency-dependence",
[
 "При неизменных скорости и угле удвоили частоту ультразвукового передатчика. Допплеровский сдвиг удвоился. Что это означает?",
 "Transmit ultrasound frequency doubles at fixed velocity and angle, and the Doppler shift doubles. What does this mean?",
 "Жылдамдық пен бұрыш өзгермей, ультрадыбыс жиілігі екі еселенді; Допплер ығысуы да екі еселенді. Бұл нені білдіреді?"
],
[
 [
  "Изменился масштаб физического преобразования, не обязательно скорость крови",
  "Скорость крови обязательно удвоилась",
  "Объём камеры обязательно удвоился",
  "Угол обязательно стал 90°"
 ],
 [
  "The physical conversion scale changed, not necessarily blood velocity",
  "Blood velocity must have doubled",
  "Chamber volume must have doubled",
  "The angle must have become 90°"
 ],
 [
  "Физикалық түрлендіру масштабы өзгерді, қан жылдамдығы міндетті емес",
  "Қан жылдамдығы міндетті екі еселенді",
  "Камера көлемі міндетті екі еселенді",
  "Бұрыш міндетті 90° болды"
 ]
],
0,
[
 "Сдвиг пропорционален передаваемой частоте и продольной скорости. Сравнивая сырые частоты, нужно учитывать настройки преобразователя.",
 "Frequency shift is proportional to transmitted frequency and axial velocity. Raw shifts require knowledge of transducer settings.",
 "Ығысу жіберілген жиілік пен бойлық жылдамдыққа пропорционал. Бастапқы жиіліктерді салыстырғанда түрлендіргіш баптауын ескереді."
]),
c("CV11-12",
"wall-filter-slow-flow",
[
 "После повышения порога фильтра исчезла низкоскоростная часть допплеровского спектра. Что проверить до вывода о прекращении потока?",
 "Increasing a Doppler filter threshold removes the low-velocity spectrum. What should be checked before inferring absent flow?",
 "Допплер сүзгісінің шегі артқанда спектрдің баяу бөлігі жоғалды. Ағын тоқтады деуден бұрын нені тексереді?"
],
[
 [
  "Только частоту P на ЭКГ",
  "Только диаметр манжеты",
  "Не подавил ли фильтр полезные низкочастотные сдвиги",
  "Обязательно ли исчезла вся кровь из камеры"
 ],
 [
  "P-wave rate only",
  "Cuff diameter only",
  "Whether useful low-frequency shifts were filtered out",
  "Whether all chamber blood must have vanished"
 ],
 [
  "Тек ЭКГ-дағы P жиілігін",
  "Тек манжета диаметрін",
  "Сүзгі пайдалы төмен жиілікті ығысуды басқан жоқ па",
  "Камерадағы барлық қан міндетті жоғалды ма"
 ]
],
2,
[
 "Низкие скорости дают малые сдвиги, которые могут подавляться вместе с движением стенок. Отсутствие отображения не равно доказанному отсутствию потока.",
 "Slow flow produces small shifts that can be suppressed with wall-motion signals. No displayed signal is not proof of no flow.",
 "Баяу ағын кіші ығысу береді; ол қабырға қозғалысымен бірге басылуы мүмкін. Сигналдың көрінбеуі ағын жоқтығының дәлелі емес."
]),
c("CV11-13",
"color-map-not-oxygenation",
[
 "В цветном Допплере поток стал красным после инверсии шкалы. Почему это не означает изменения насыщения O₂?",
 "A color-Doppler flow becomes red after map inversion. Why does this not indicate changed O₂ saturation?",
 "Түсті Допплер шкаласын аударғанда ағын қызыл болды. Неге бұл O₂ қанығуы өзгерді деген емес?"
],
[
 [
  "Красный всегда означает артериальную кровь",
  "Синий всегда означает лёгочную артерию",
  "Цвет непосредственно измеряет гемоглобин",
  "Цвет кодирует сигнал по выбранной шкале, а не сатурацию"
 ],
 [
  "Red always means arterial blood",
  "Blue always means pulmonary artery",
  "Color directly measures hemoglobin",
  "Color encodes the signal according to a selected map, not saturation"
 ],
 [
  "Қызыл әрдайым артериялық қан",
  "Көк әрдайым өкпе артериясы",
  "Түс гемоглобинді тікелей өлшейді",
  "Түс сигналды таңдалған шкалада кодтайды, сатурацияны емес"
 ]
],
3,
[
 "Направление относительно луча и настройки карты определяют кодирование. По цвету нельзя автоматически назвать сосуд артерией или веной и оценить оксигенацию.",
 "Beam-relative direction and map settings determine coding. Color alone cannot identify artery versus vein or assess oxygenation.",
 "Кодтау сәулеге қатысты бағыт пен шкала баптауына тәуелді. Тек түспен артерияны венадан ажыратып, оттегіленуді бағаламайды."
]),
c("CV11-14",
"gradient-not-absolute-pressure",
[
 "В задаче задано упрощение ΔP=4v². При v=3 м/с получили 36 мм рт. ст. Почему это ещё не абсолютное давление в камере до струи?",
 "A problem specifies ΔP=4v². For v=3 m/s it gives 36 mmHg. Why is this not yet absolute upstream chamber pressure?",
 "Есепте ΔP=4v² жуықтауы берілген. v=3 м/с үшін 36 мм сын. бағ. шықты. Неге бұл ағын алдындағы камераның абсолютті қысымы емес?"
],
[
 [
  "Неизвестно давление по другую сторону градиента",
  "Разность давлений всегда равна нулю",
  "Квадрат скорости не влияет на расчёт",
  "36 — это обязательно УО в мл"
 ],
 [
  "Pressure on the other side of the gradient is unknown",
  "Every pressure difference is zero",
  "Velocity squared does not affect the calculation",
  "36 must be SV in mL"
 ],
 [
  "Градиенттің екінші жағындағы қысым белгісіз",
  "Қысым айырмасы әрдайым нөл",
  "Жылдамдық квадраты есепке әсер етпейді",
  "36 міндетті мл-мен СК"
 ]
],
0,
[
 "Уравнение даёт разность при своих допущениях, включая малую проксимальную скорость. Для абсолютного давления нужны дополнительные данные; формула не универсальна для любого потока.",
 "Under its assumptions, including negligible proximal velocity, the equation gives a difference. Absolute pressure needs additional data; the formula is not universal for every flow.",
 "Жуықтау, соның ішінде бастапқы жылдамдықтың аздығы орындалса, теңдеу айырманы береді. Абсолютті қысымға қосымша дерек керек; формула барлық ағынға әмбебап емес."
]),
c("CV11-15",
"tissue-versus-blood-velocity",
[
 "Тканевой Допплер измерил скорость движения митрального кольца. Почему её нельзя подставить вместо скорости крови в LVOT?",
 "Tissue Doppler measures mitral annular motion velocity. Why cannot it replace blood velocity in the LVOT calculation?",
 "Тіндік Допплер митралдық сақина қозғалысының жылдамдығын өлшеді. Неге оны LVOT-тағы қан жылдамдығы орнына қоя алмайды?"
],
[
 [
  "Ткань не может двигаться",
  "Измерены разные физические объекты и движения",
  "Обе скорости всегда одинаковы",
  "Различаются только названия единиц"
 ],
 [
  "Tissue cannot move",
  "Different physical objects and motions were measured",
  "The velocities are always identical",
  "Only unit names differ"
 ],
 [
  "Тін қозғала алмайды",
  "Әртүрлі физикалық нысан мен қозғалыс өлшенген",
  "Екі жылдамдық әрдайым бірдей",
  "Тек бірлік атауы бөлек"
 ]
],
1,
[
 "Движение миокарда и перенос крови связаны, но не тождественны. Скорость ткани помогает оценке функции, а интеграл потока требует скорости крови в соответствующем сечении.",
 "Myocardial motion and blood transport are related but distinct. Tissue velocity informs function; flow integration requires blood velocity at the relevant section.",
 "Миокард қозғалысы мен қан тасымалы байланысты, бірақ бірдей емес. Тін жылдамдығы қызметті бағалауға көмектеседі; ағын интегралына тиісті қимадағы қан жылдамдығы қажет."
]),
c("CV11-16",
"fick-nonsteady-mismatch",
[
 "Для расчёта Фика после резкой смены нагрузки VO₂ и разность содержания O₂ взяли в разные периоды. Что ограничивает результат?",
 "For a Fick estimate after an abrupt workload change, VO₂ and O₂ content difference are sampled during different periods. What limits the result?",
 "Жүктеме күрт өзгергеннен кейін Фик есебіне VO₂ мен O₂ мөлшер айырмасы әр кезеңде алынды. Нәтижені не шектейді?"
],
[
 [
  "Формула вообще не использует кислород",
  "Любые временные точки взаимозаменяемы",
  "Показатели могут не описывать одно и то же стационарное состояние",
  "Разные времена всегда компенсируют погрешности"
 ],
 [
  "The formula does not use oxygen",
  "All sampling times are interchangeable",
  "Measurements may not represent the same steady state",
  "Different times always cancel errors"
 ],
 [
  "Формула оттегіні қолданбайды",
  "Кез келген уақыт нүктесі өзара алмасады",
  "Көрсеткіштер бір тұрақты күйді сипаттамауы мүмкін",
  "Әртүрлі уақыт қатені әрдайым өтейді"
 ]
],
2,
[
 "Балансовый расчёт требует согласованных измерений и выполнения допущений о состоянии системы. При переходных процессах накопление O₂ и задержки измерения нельзя игнорировать.",
 "A balance calculation requires matched measurements and valid state assumptions. During transitions, oxygen storage and measurement delays cannot be ignored.",
 "Теңгерімдік есепке сәйкес өлшемдер мен жүйе күйі туралы жорамал қажет. Өтпелі үдерісте O₂ қоры мен өлшеу кідірісін елемеуге болмайды."
]),
c("CV11-17",
"cuff-height-hydrostatic-bias",
[
 "Манжета на 20 см ниже уровня сердца. В задаче дано 0,74 мм рт. ст./см. Какой гидростатический вклад прибавляется к местному давлению?",
 "A cuff is 20 cm below heart level. Using the stated 0.74 mmHg/cm, what hydrostatic contribution is added locally?",
 "Манжета жүрек деңгейінен 20 см төмен. Есепте 0,74 мм сын. бағ./см берілген. Жергілікті қысымға қандай гидростатикалық үлес қосылады?"
],
[
 [
  "Около −15 мм рт. ст.",
  "Ровно ноль",
  "Около +148 мм рт. ст.",
  "Около +15 мм рт. ст."
 ],
 [
  "About −15 mmHg",
  "Exactly zero",
  "About +148 mmHg",
  "About +15 mmHg"
 ],
 [
  "Шамамен −15 мм сын. бағ.",
  "Дәл нөл",
  "Шамамен +148 мм сын. бағ.",
  "Шамамен +15 мм сын. бағ."
 ]
],
3,
[
 "20×0,74=14,8 мм рт. ст. Ниже сердца столб крови повышает местное давление. Это оценка геометрической составляющей, не полная коррекция всех ошибок тонометрии.",
 "20×0.74=14.8 mmHg. Below the heart, the blood column raises local pressure. This estimates one geometric contribution, not every cuff-measurement error.",
 "20×0,74=14,8 мм сын. бағ. Жүректен төмен қан бағаны жергілікті қысымды арттырады. Бұл барлық тонометрия қатесі емес, бір геометриялық үлес бағасы."
]),
c("CV11-18",
"monitoring-observation-window",
[
 "Короткая ЭКГ не зарегистрировала редко возникающий эпизод ощущения сердцебиения из дневника. Какой методический вывод корректен?",
 "A short ECG does not capture an infrequent palpitation episode noted in a diary. Which methodological conclusion is correct?",
 "Қысқа ЭКГ күнделіктегі сирек кездесетін жүрек қағуын сезіну эпизодын тіркемеді. Қай әдістемелік қорытынды дұрыс?"
],
[
 [
  "Ограниченное окно наблюдения может пропустить непостоянное событие",
  "Эпизод доказанно не существовал",
  "Короткая ЭКГ исключает все будущие изменения",
  "Дневник заменяет любую электрическую запись"
 ],
 [
  "A limited observation window can miss intermittent events",
  "The episode is proven never to have existed",
  "A short ECG excludes every future change",
  "A diary replaces all electrical recording"
 ],
 [
  "Шектеулі бақылау терезесі тұрақсыз оқиғаны өткізіп алуы мүмкін",
  "Эпизод болмағаны дәлелденді",
  "Қысқа ЭКГ барлық болашақ өзгерісті жоққа шығарады",
  "Күнделік кез келген электрлік жазбаны алмастырады"
 ]
],
0,
[
 "Длительность регистрации влияет на вероятность обнаружения. Нужны сопоставление времени симптомов и записи и подходящий план наблюдения, а не вывод по отсутствию одного события.",
 "Recording duration affects detection probability. Symptom timing and recordings must be matched with an appropriate observation plan, rather than inferring from one absent event.",
 "Тіркеу ұзақтығы анықтау ықтималдығына әсер етеді. Бір оқиғаның жоқтығына ғана сүйенбей, симптом уақыты мен жазбаны сәйкес бақылау жоспарымен салыстырады."
]),
c("CV11-19",
"serial-loading-confound",
[
 "После вмешательства УО вырос, но между измерениями заметно изменилось наполнение. Можно ли весь прирост отнести к изменению сократимости?",
 "SV rises after an intervention, but filling also changes substantially between measurements. Can the entire rise be assigned to contractility?",
 "Әсерден кейін СК өсті, бірақ өлшемдер арасында толу да едәуір өзгерді. Барлық өсімді жиырылғыштыққа телуге бола ма?"
],
[
 [
  "Да, изменение нагрузки несущественно",
  "Нет, преднагрузка является смешивающим фактором",
  "Да, любой рост УО доказывает инотропию",
  "Нет, УО вообще не зависит от сердца"
 ],
 [
  "Yes, loading changes are irrelevant",
  "No, preload is a confounding factor",
  "Yes, every SV increase proves inotropy",
  "No, SV never depends on the heart"
 ],
 [
  "Иә, жүктеме өзгерісі маңызды емес",
  "Жоқ, алдын ала жүктеме — аралас әсер етуші фактор",
  "Иә, әр СК өсімі инотропияны дәлелдейді",
  "Жоқ, СК жүрекке мүлде тәуелсіз"
 ]
],
1,
[
 "Динамику насосной функции интерпретируют при сопоставимых условиях или с учётом нагрузки. Наблюдение до/после само по себе не изолирует причинный механизм.",
 "Pump-function changes need comparable conditions or adjustment for loading. Before/after observation alone does not isolate a causal mechanism.",
 "Сорғылық қызмет өзгерісі салыстырмалы жағдайда не жүктемені ескеріп түсіндіріледі. Дейін/кейін бақылауы себептік механизмді өздігінен оқшауламайды."
]),
c("CV11-20",
"automated-border-uncertainty",
[
 "На нечёткой эхограмме программа автоматически достроила границу эндокарда и выдала объём с десятыми долями мл. Что нужно оценить?",
 "Software completes an unclear endocardial border and reports volume to 0.1 mL. What should be assessed?",
 "Бағдарлама көмескі эндокард шекарасын толықтырып, көлемді 0,1 мл дәлдікпен берді. Нені бағалау қажет?"
],
[
 [
  "Только количество знаков после запятой",
  "Автоматический вывод исключает ошибку",
  "Качество исходных данных и обоснованность восстановленной границы",
  "Чем больше цифр, тем точнее измерение"
 ],
 [
  "Only the number of decimal places",
  "Automation excludes error",
  "Input quality and validity of the reconstructed border",
  "More digits always mean higher accuracy"
 ],
 [
  "Тек үтірден кейінгі таңба санын",
  "Автоматты қорытынды қатені жоққа шығарады",
  "Бастапқы дерек сапасы мен қалпына келтірілген шекара негізін",
  "Цифр көп болса, дәлдік міндетті жоғары"
 ]
],
2,
[
 "Достроенная часть включает модельные допущения. Точность отображения числа не равна точности измеренного объёма; необходим контроль сегментации и качества окна.",
 "Reconstruction introduces model assumptions. Numerical display precision is not volume-measurement accuracy; segmentation and window quality require review.",
 "Толықтырылған бөлік модель жорамалдарын қамтиды. Сан көрсету дәлдігі өлшенген көлем дәлдігіне тең емес; сегментация мен терезе сапасын тексеру қажет."
])
];
