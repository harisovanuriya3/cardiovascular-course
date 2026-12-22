import {c} from './schema.js';
export default [
c("CV9-01",
"paper-speed-interpretation",
[
 "В двух записях RR занимает 20 мм, но скорость равна 25 и 50 мм/с. Какие ЧСС соответствуют этим данным при регулярном ритме?",
 "RR spans 20 mm on two recordings at 25 and 50 mm/s. Which rates follow for regular rhythms?",
 "Екі жазбада RR 20 мм, жылдамдық 25 және 50 мм/с. Тұрақты ырғақта қандай ЖСЖ шығады?"
],
[
 [
  "75 и 75/мин",
  "150 и 75/мин",
  "75 и 150/мин",
  "25 и 50/мин"
 ],
 [
  "75 and 75/min",
  "150 and 75/min",
  "75 and 150/min",
  "25 and 50/min"
 ],
 [
  "75 және 75/мин",
  "150 және 75/мин",
  "75 және 150/мин",
  "25 және 50/мин"
 ]
],
2,
[
 "Время RR равно расстоянию/скорости: 0,8 и 0,4 с. ЧСС=60/RR. Одинаковая длина на бумаге при разной скорости не означает одинаковое время.",
 "RR time is distance/speed: 0.8 and 0.4 s. Rate=60/RR. Equal paper distances at different speeds do not represent equal times.",
 "RR уақыты қашықтық/жылдамдыққа тең: 0,8 және 0,4 с. ЖСЖ=60/RR. Әртүрлі жылдамдықтағы тең ұзындық тең уақыт емес."
]),
c("CV9-02",
"voltage-gain",
[
 "Один сигнал записали при 10 и 20 мм/мВ; высота R стала 10 и 20 мм. Какой вывод об амплитуде напряжения верен?",
 "One signal is recorded at 10 and 20 mm/mV; R height is 10 and 20 mm. What is true of its voltage amplitude?",
 "Бір сигнал 10 және 20 мм/мВ күшейтуде жазылды; R биіктігі 10 және 20 мм болды. Кернеу амплитудасы туралы не дұрыс?"
],
[
 [
  "В обоих случаях 1 мВ",
  "Во втором 2 мВ",
  "В первом 10 мВ",
  "Калибровка не нужна"
 ],
 [
  "Both are 1 mV",
  "The second is 2 mV",
  "The first is 10 mV",
  "Calibration is unnecessary"
 ],
 [
  "Екеуінде де 1 мВ",
  "Екіншісінде 2 мВ",
  "Біріншісінде 10 мВ",
  "Калибрлеу қажет емес"
 ]
],
0,
[
 "Амплитуда в мВ=высота/усиление. Увеличение изображения из-за настройки прибора не доказывает изменения электрического источника.",
 "Voltage amplitude equals height/gain. Instrumental enlargement does not establish a change in the electrical source.",
 "МВ амплитудасы биіктік/күшейтуге тең. Аспаппен үлкейту электрлік көздің өзгергенін дәлелдемейді."
]),
c("CV9-03",
"signed-einthoven",
[
 "В один момент I=+0,5 мВ и III=−0,1 мВ при стандартной полярности. Какое II ожидается по закону Эйнтховена?",
 "At one instant I=+0.5 mV and III=−0.1 mV with standard polarity. What lead II value follows from Einthoven’s law?",
 "Бір мезетте стандартты полярлықта I=+0,5 мВ, III=−0,1 мВ. Эйнтховен заңы бойынша II қандай?"
],
[
 [
  "+0,6 мВ",
  "−0,4 мВ",
  "+5 мВ",
  "+0,4 мВ"
 ],
 [
  "+0.6 mV",
  "−0.4 mV",
  "+5 mV",
  "+0.4 mV"
 ],
 [
  "+0,6 мВ",
  "−0,4 мВ",
  "+5 мВ",
  "+0,4 мВ"
 ]
],
3,
[
 "II=I+III=0,5−0,1=0,4 мВ. Складывают значения с их знаками в один момент времени, а не произвольные пики разных моментов.",
 "II=I+III=0.5−0.1=0.4 mV. Add signed values at the same instant, not unrelated peaks from different times.",
 "II=I+III=0,5−0,1=0,4 мВ. Әртүрлі мезеттегі шыңдарды емес, бір мезеттегі таңбалы мәндерді қосады."
]),
c("CV9-04",
"lead-projection-zero",
[
 "В идеальной дипольной модели вектор возбуждения перпендикулярен оси отведения. Почему сигнал этого отведения близок к нулю?",
 "In an ideal dipole model, the activation vector is perpendicular to a lead axis. Why is that lead’s signal near zero?",
 "Идеал диполь моделінде қозу векторы тіркеме осіне перпендикуляр. Неге осы тіркемедегі сигнал нөлге жуық?"
],
[
 [
  "Все клетки обязательно электрически молчат",
  "Проекция вектора на ось мала",
  "Вектор полностью направлен к положительному электроду",
  "Напряжение не зависит от ориентации"
 ],
 [
  "All cells must be electrically silent",
  "The vector projection onto the axis is small",
  "The vector points directly at the positive electrode",
  "Voltage is independent of orientation"
 ],
 [
  "Барлық жасуша міндетті электрлік үнсіз",
  "Вектордың оське проекциясы аз",
  "Вектор оң электродқа тура бағытталған",
  "Кернеу бағытқа тәуелсіз"
 ]
],
1,
[
 "Отведение измеряет разность потенциалов в своём направлении. Малый сигнал одной проекции не равнозначен отсутствию возбуждения всего сердца.",
 "A lead measures a potential difference along its direction. A small projection does not mean the entire heart lacks activation.",
 "Тіркеме өз бағыты бойындағы потенциалдар айырмасын өлшейді. Бір проекцияның аз болуы бүкіл жүректе қозу жоқ деген емес."
]),
c("CV9-05",
"electrode-polarity-swap",
[
 "В модельном биполярном отведении поменяли местами положительный и отрицательный входы, сохранив источник. Что произойдёт?",
 "Positive and negative inputs of a model bipolar lead are exchanged without changing the source. What happens?",
 "Модельдік биполярлық тіркемеде көз өзгермей, оң және теріс кірістер ауыстырылды. Не болады?"
],
[
 [
  "Время RR удвоится",
  "Длительность QRS обязательно удвоится",
  "Сигнал поменяет знак",
  "Источник перестанет реполяризоваться"
 ],
 [
  "RR time doubles",
  "QRS duration necessarily doubles",
  "The signal changes sign",
  "The source stops repolarizing"
 ],
 [
  "RR уақыты екі есе артады",
  "QRS ұзақтығы міндетті екі есе артады",
  "Сигнал таңбасын өзгертеді",
  "Көз реполяризациясын тоқтатады"
 ]
],
2,
[
 "V=Vплюс−Vминус. Перестановка входов меняет полярность, но сама по себе не меняет временной ход источника.",
 "V=Vpositive−Vnegative. Exchanging inputs reverses polarity without itself altering the source’s time course.",
 "V=Vоң−Vтеріс. Кірістерді ауыстыру полярлықты өзгертеді, бірақ көздің уақыттық жүрісін өздігінен өзгертпейді."
]),
c("CV9-06",
"pr-measurement-scope",
[
 "P начинается на 100 мс, QRS — на 270 мс. Почему PR=170 мс нельзя целиком назвать временем проведения только в AV-узле?",
 "P starts at 100 ms and QRS at 270 ms. Why is the 170 ms PR interval not exclusively AV nodal conduction time?",
 "P 100 мс-та, QRS 270 мс-та басталады. Неге 170 мс PR тек AV түйініндегі өткізудің уақыты емес?"
],
[
 [
  "PR измеряют до конца T",
  "Он включает и проведение по предсердиям",
  "PR не имеет отношения к проведению",
  "Он равен длительности изгнания"
 ],
 [
  "PR extends to the end of T",
  "It also includes atrial conduction",
  "PR has no relation to conduction",
  "It equals ejection duration"
 ],
 [
  "PR T соңына дейін өлшенеді",
  "Оған жүрекшелердегі өткізу де кіреді",
  "PR өткізуге қатыссыз",
  "Ол айдау ұзақтығына тең"
 ]
],
1,
[
 "PR от начала P до начала QRS включает несколько участков пути возбуждения. Разность времён вычислена верно, но локализовать всю задержку одним интервалом нельзя.",
 "PR runs from P onset to QRS onset and includes several conduction regions. The time difference is correct, but the interval alone cannot localize all delay.",
 "PR P басынан QRS басына дейінгі бірнеше өткізу аймағын қамтиды. Уақыт айырмасы дұрыс, бірақ бүкіл кідірісті осы аралықпен бір жерге телуге болмайды."
]),
c("CV9-07",
"qt-versus-qrs",
[
 "QRS длится 90 мс, от его начала до конца T — 400 мс. Что описывает второе измерение?",
 "QRS lasts 90 ms; QRS onset to T end is 400 ms. What does the second measurement describe?",
 "QRS 90 мс, оның басынан T соңына дейін 400 мс. Екінші өлшем нені сипаттайды?"
],
[
 [
  "QT: суммарное время деполяризации и реполяризации желудочков",
  "Только проведение по предсердиям",
  "Только длительность закрытия аортального клапана",
  "Непосредственную силу сокращения"
 ],
 [
  "QT: total ventricular depolarization and repolarization time",
  "Atrial conduction alone",
  "Only aortic valve closure duration",
  "Direct contraction force"
 ],
 [
  "QT: қарынша деполяризациясы мен реполяризациясының жалпы уақыты",
  "Тек жүрекшелік өткізуді",
  "Тек қолқа қақпақшасының жабылу ұзақтығын",
  "Тікелей жиырылу күшін"
 ]
],
0,
[
 "QRS и QT имеют разные конечные точки и смысл. Электрический интервал не является прямой записью длительности механического изгнания.",
 "QRS and QT have different endpoints and meanings. An electrical interval does not directly record mechanical ejection duration.",
 "QRS пен QT-дің соңғы нүктелері мен мағынасы бөлек. Электрлік аралық механикалық айдау ұзақтығын тікелей тіркемейді."
]),
c("CV9-08",
"isoelectric-st",
[
 "ST близок к изолинии. Почему из этого нельзя заключить, что мембранные потенциалы всех желудочковых клеток уже вернулись к покою?",
 "ST is near baseline. Why does this not imply that every ventricular cell membrane has returned to resting potential?",
 "ST изосызыққа жуық. Неге бұл барлық қарынша жасушасының мембранасы тыныштық потенциалына оралды деген емес?"
],
[
 [
  "ЭКГ показывает давление",
  "Изолиния всегда означает отсутствие клеток",
  "ST отражает только движение электродов",
  "Малая поверхностная разность возможна при широко распространённой деполяризации"
 ],
 [
  "ECG displays pressure",
  "Baseline always means cells are absent",
  "ST only reflects electrode motion",
  "Small surface differences can occur during widespread depolarization"
 ],
 [
  "ЭКГ қысымды көрсетеді",
  "Изосызық жасушалар жоқ деген сөз",
  "ST тек электрод қозғалысы",
  "Кең тараған деполяризацияда беткі айырма аз болуы мүмкін"
 ]
],
3,
[
 "Поверхностная ЭКГ отражает суммарные пространственные различия, а не абсолютный трансмембранный потенциал одной клетки. Эти записи нельзя отождествлять.",
 "Surface ECG reflects net spatial differences rather than one cell’s absolute transmembrane potential. These recordings are not interchangeable.",
 "Беткі ЭКГ бір жасушаның абсолютті трансмембраналық потенциалын емес, кеңістіктік айырмалардың қорытқысын көрсетеді. Бұл жазбалар бірдей емес."
]),
c("CV9-09",
"t-wave-identity",
[
 "В одном отведении и R, и T положительные. Какой вывод о T корректен?",
 "R and T are both positive in one lead. Which interpretation of T is valid?",
 "Бір тіркемеде R де, T де оң. T туралы қандай тұжырым дұрыс?"
],
[
 [
  "Это повторная деполяризация предсердий",
  "Положительный знак доказывает новый QRS",
  "T всё равно отражает реполяризацию желудочков",
  "T непосредственно измеряет ударный объём"
 ],
 [
  "It is repeated atrial depolarization",
  "Positive polarity proves a new QRS",
  "T still reflects ventricular repolarization",
  "T directly measures stroke volume"
 ],
 [
  "Бұл жүрекшенің қайта деполяризациясы",
  "Оң таңба жаңа QRS-ті дәлелдейді",
  "T бәрібір қарынша реполяризациясын көрсетеді",
  "T соққылық көлемді тікелей өлшейді"
 ]
],
2,
[
 "Знак поверхностного зубца зависит от направления фронта и природы электрического процесса. Одинаковая полярность R и T не делает процессы одинаковыми.",
 "Wave polarity depends on wavefront direction and the electrical process. Equal R and T polarity does not make their cellular processes identical.",
 "Тісше таңбасы фронт бағыты мен электрлік үдеріске тәуелді. R және T полярлығының бірдейлігі жасушалық үдерістерді бірдей етпейді."
]),
c("CV9-10",
"hidden-atrial-repolarization",
[
 "На обычной ЭКГ нет отдельной заметной волны реполяризации предсердий. Какое объяснение предпочтительно?",
 "An ordinary ECG lacks a clearly separate atrial repolarization wave. Which explanation is preferred?",
 "Әдеттегі ЭКГ-да жүрекше реполяризациясының жеке айқын толқыны жоқ. Қай түсініктеме дұрыс?"
],
[
 [
  "Предсердия не восстанавливают потенциал",
  "Она обычно скрыта более крупной желудочковой активностью",
  "Реполяризация бывает только в синусовом узле",
  "Отсутствие волны доказывает остановку предсердий"
 ],
 [
  "Atria never restore their potential",
  "It is usually obscured by larger ventricular activity",
  "Only the sinus node repolarizes",
  "Its absence proves atrial arrest"
 ],
 [
  "Жүрекше потенциалын қалпына келтірмейді",
  "Оны әдетте ірі қарыншалық белсенділік бүркемелейді",
  "Тек синустық түйін реполяризацияланады",
  "Толқынның жоқтығы жүрекше тоқтауын дәлелдейді"
 ]
],
1,
[
 "Малый предсердный сигнал обычно перекрывается QRS. Неотчётливость отдельного компонента не доказывает отсутствия клеточного процесса.",
 "The small atrial signal is usually obscured by QRS. Failure to resolve a component does not establish absence of its cellular process.",
 "Кіші жүрекшелік сигналды әдетте QRS бүркемелейді. Бөлек компоненттің ажыратылмауы жасушалық үдеріс жоқ дегенді дәлелдемейді."
]),
c("CV9-11",
"irregular-rate-window",
[
 "На точно шестисекундном фрагменте нерегулярного ритма насчитали 8 QRS. Какова приблизительная средняя желудочковая частота?",
 "An exactly six-second irregular-rhythm strip contains eight QRS complexes. What is the approximate mean ventricular rate?",
 "Тұрақсыз ырғақтың дәл алты секундтық үзіндісінде 8 QRS саналды. Қарыншалардың жуық орташа жиілігі қандай?"
],
[
 [
  "8/мин",
  "48/мин",
  "300/мин",
  "80/мин"
 ],
 [
  "8/min",
  "48/min",
  "300/min",
  "80/min"
 ],
 [
  "8/мин",
  "48/мин",
  "300/мин",
  "80/мин"
 ]
],
3,
[
 "8/6×60=80/мин. Короткое окно даёт приближение; нерегулярный ритм нельзя описать правилом для одного случайного RR.",
 "8/6×60=80/min. A short window gives an approximation; one arbitrary RR does not summarize an irregular rhythm.",
 "8/6×60=80/мин. Қысқа терезе жуық баға береді; кездейсоқ бір RR тұрақсыз ырғақты толық сипаттамайды."
]),
c("CV9-12",
"rate-not-rhythm-origin",
[
 "По числу QRS получили частоту 72/мин. Почему этого недостаточно для вывода о синусовом происхождении ритма?",
 "Counting QRS gives 72/min. Why is this insufficient to establish sinus origin?",
 "QRS санынан жиілік 72/мин шықты. Неге бұл ырғақтың синустық шығуын дәлелдеу үшін жеткіліксіз?"
],
[
 [
  "Нужно оценить предсердную активность и её связь с QRS",
  "Любая частота 72/мин исключает синусовый ритм",
  "Частота прямо указывает место водителя",
  "Зубцы P не относятся к происхождению ритма"
 ],
 [
  "Atrial activity and its relationship to QRS must be assessed",
  "Any rate of 72/min excludes sinus rhythm",
  "Rate directly identifies the pacemaker site",
  "P waves are unrelated to rhythm origin"
 ],
 [
  "Жүрекшелік белсенділік пен оның QRS-пен байланысын бағалау қажет",
  "72/мин жиілік синустық ырғақты жоққа шығарады",
  "Жиілік ырғақ жүргізуші орнын тура көрсетеді",
  "P тісшесінің ырғақ шығуына қатысы жоқ"
 ]
],
0,
[
 "Частота характеризует повторение событий, но не источник возбуждения. Для описания ритма нужны морфология и последовательность предсердных и желудочковых сигналов.",
 "Rate describes event repetition, not the activation source. Rhythm assessment also requires the morphology and sequence of atrial and ventricular signals.",
 "Жиілік оқиғаның қайталануын сипаттайды, қозу көзін емес. Ырғақты бағалауға жүрекшелік және қарыншалық сигналдардың пішіні мен реті қажет."
]),
c("CV9-13",
"electrodes-versus-leads",
[
 "Для стандартной ЭКГ используют 10 электродов и получают 12 отведений. Почему числа различаются?",
 "A standard ECG uses ten electrodes to obtain twelve leads. Why do the counts differ?",
 "Стандартты ЭКГ-да 10 электродтан 12 тіркеме алынады. Сандар неге бөлек?"
],
[
 [
  "Каждый электрод измеряет отдельный желудочек",
  "Два отведения являются акустическими",
  "Отведения — разные комбинации разностей потенциалов, а не число датчиков",
  "Шесть грудных отведений не используют электроды"
 ],
 [
  "Each electrode measures a separate ventricle",
  "Two leads are acoustic",
  "Leads are potential-difference combinations, not sensor counts",
  "The six chest leads use no electrodes"
 ],
 [
  "Әр электрод бөлек қарыншаны өлшейді",
  "Екі тіркеме акустикалық",
  "Тіркемелер — датчик саны емес, потенциал айырмаларының үйлесімдері",
  "Алты кеуде тіркемесі электрод қолданбайды"
 ]
],
2,
[
 "Электрод — контакт с телом; отведение — способ формирования электрического сигнала. Часть отведений вычисляют из общих электродных потенциалов.",
 "An electrode is a body contact; a lead defines an electrical signal. Several leads are derived from shared electrode potentials.",
 "Электрод — денемен жанасу нүктесі; тіркеме электрлік сигналды қалыптастыру тәсілі. Бірнеше тіркеме ортақ электрод потенциалдарынан алынады."
]),
c("CV9-14",
"chest-lead-perspectives",
[
 "QRS меняет форму от V1 к V6 в одной записи. Почему различие само по себе не означает шесть разных ритмов?",
 "QRS morphology varies from V1 to V6 on one recording. Why does this alone not indicate six different rhythms?",
 "Бір жазбада QRS пішіні V1-ден V6-ға өзгереді. Неге бұл өздігінен алты түрлі ырғақ деген емес?"
],
[
 [
  "Все грудные электроды имеют одинаковую ось",
  "Различные позиции дают разные пространственные проекции",
  "Только V1 является электрическим отведением",
  "V6 регистрирует только клапанные звуки"
 ],
 [
  "All chest electrodes have the same axis",
  "Different positions give different spatial views",
  "Only V1 is electrical",
  "V6 records valve sounds only"
 ],
 [
  "Барлық кеуде электродының осі бірдей",
  "Әртүрлі орындар әртүрлі кеңістіктік көрініс береді",
  "Тек V1 электрлік тіркеме",
  "V6 тек қақпақша дыбысын жазады"
 ]
],
1,
[
 "Грудные отведения рассматривают электрическую активность с разных позиций горизонтальной плоскости. Для сравнения также проверяют правильность наложения электродов.",
 "Chest leads view electrical activity from different horizontal-plane positions. Correct electrode placement must also be checked when comparing them.",
 "Кеуде тіркемелері электрлік белсенділікті көлденең жазықтықтағы әртүрлі орыннан бақылайды. Салыстырғанда электродтардың дұрыс қойылуы да тексеріледі."
]),
c("CV9-15",
"baseline-motion-quality",
[
 "При движении электрода изолиния медленно смещается, после фиксации стабилизируется. Что следует проверить перед физиологическим выводом?",
 "The baseline drifts when an electrode moves and stabilizes after fixation. What should be checked before a physiological inference?",
 "Электрод қозғалғанда изосызық баяу ығысып, бекіткенде тұрақтанады. Физиологиялық қорытындыдан бұрын нені тексереді?"
],
[
 [
  "Только амплитуду S1",
  "Только объём аорты",
  "Только число грудных отведений",
  "Контакт, движение и качество регистрации"
 ],
 [
  "S1 amplitude only",
  "Aortic volume only",
  "Number of chest leads only",
  "Contact, motion and recording quality"
 ],
 [
  "Тек S1 амплитудасын",
  "Тек қолқа көлемін",
  "Тек кеуде тіркемесі санын",
  "Жанасуды, қозғалыс пен жазба сапасын"
 ]
],
3,
[
 "Движение контакта меняет регистрируемые потенциалы и может создавать артефакт. Временная связь с манипуляцией требует проверки записи, а не автоматического диагноза.",
 "Contact motion changes recorded potentials and can create artifact. Its association with manipulation calls for signal checks rather than an automatic diagnosis.",
 "Жанасудың қозғалысы тіркелетін потенциалды өзгертіп, артефакт тудыруы мүмкін. Манипуляциямен байланыс автоматты диагноз емес, жазбаны тексеруді талап етеді."
]),
c("CV9-16",
"filtering-tradeoff",
[
 "После чрезмерного сглаживания на учебной ЭКГ исчезли шум и узкие детали QRS. Какова цена фильтрации?",
 "Excessive smoothing removes noise and narrow QRS details from a teaching ECG. What is the filtering trade-off?",
 "Шамадан тыс тегістегенде оқу ЭКГ-сынан шу да, QRS-тің жіңішке бөлшектері де жоғалды. Сүзудің қандай салдары бар?"
],
[
 [
  "Вместе с шумом можно исказить полезный сигнал",
  "Любой фильтр сохраняет все детали",
  "Сглаживание доказывает нормальное проведение",
  "Фильтр непосредственно улучшает сократимость"
 ],
 [
  "Useful signal can be distorted along with noise",
  "Every filter preserves all detail",
  "Smoothing proves normal conduction",
  "Filtering directly improves contractility"
 ],
 [
  "Шумен бірге пайдалы сигнал да бұрмалануы мүмкін",
  "Кез келген сүзгі барлық бөлшекті сақтайды",
  "Тегістеу қалыпты өткізуді дәлелдейді",
  "Сүзгі жиырылғыштықты тікелей жақсартады"
 ]
],
0,
[
 "Обработка записи не меняет физиологический источник, но меняет видимую форму. Настройки и исходную запись нужно сохранять для сопоставления.",
 "Processing does not change the physiological source but changes the displayed waveform. Settings and the original trace should be retained for comparison.",
 "Өңдеу физиологиялық көзді өзгертпейді, бірақ көрінетін пішінді өзгертеді. Салыстыру үшін баптаулар мен бастапқы жазба сақталуы тиіс."
]),
c("CV9-17",
"qtc-formula-explicit",
[
 "Задано учебное правило QTc=QT/√RR, оба интервала в секундах. При QT=0,36 с и RR=0,81 с каков результат?",
 "A teaching rule specifies QTc=QT/√RR with intervals in seconds. For QT=0.36 s and RR=0.81 s, what is the result?",
 "Оқу ережесі: QTc=QT/√RR, аралықтар секундпен. QT=0,36 с, RR=0,81 с болса, нәтиже қандай?"
],
[
 [
  "0,324 с",
  "0,444 с",
  "0,40 с",
  "0,90 с"
 ],
 [
  "0.324 s",
  "0.444 s",
  "0.40 s",
  "0.90 s"
 ],
 [
  "0,324 с",
  "0,444 с",
  "0,40 с",
  "0,90 с"
 ]
],
2,
[
 "√0,81=0,9; 0,36/0,9=0,40 с. Это проверка заданной формулы; разные формулы коррекции имеют ограничения и не заменяют клиническую оценку.",
 "√0.81=0.9; 0.36/0.9=0.40 s. This tests the specified formula; correction methods have limitations and do not replace clinical assessment.",
 "√0,81=0,9; 0,36/0,9=0,40 с. Бұл берілген формуланы тексеру; түзету әдістерінің шектеулері бар және олар клиникалық бағалауды алмастырмайды."
]),
c("CV9-18",
"axis-quadrant-not-angle",
[
 "В идеальной векторной модели результирующие проекции QRS в I и aVF положительны. Что можно сказать о направлении во фронтальной плоскости?",
 "In an ideal vector model, net QRS projections in I and aVF are positive. What follows about its frontal-plane direction?",
 "Идеал вектор моделінде QRS-тің I және aVF-тегі қорытқы проекциялары оң. Маңдайлық жазықтықтағы бағыты туралы не айтуға болады?"
],
[
 [
  "Точный угол обязательно +60°",
  "Направление находится между 0° и +90°, но точный угол неизвестен",
  "Ось обязательно между −90° и 0°",
  "Ось обязательно между +90° и +180°"
 ],
 [
  "The exact angle must be +60°",
  "The direction is between 0° and +90°, but its exact angle is unknown",
  "The axis must be between −90° and 0°",
  "The axis must be between +90° and +180°"
 ],
 [
  "Дәл бұрыш міндетті +60°",
  "Бағыт 0° пен +90° арасында, бірақ нақты бұрыш белгісіз",
  "Ось міндетті −90° пен 0° арасында",
  "Ось міндетті +90° пен +180° арасында"
 ]
],
1,
[
 "Положительные проекции на оси I (0°) и aVF (+90°) задают общий квадрант. Только знаков недостаточно для точного угла или клинического заключения.",
 "Positive projections onto I (0°) and aVF (+90°) identify a quadrant. Signs alone do not specify an exact angle or a clinical conclusion.",
 "I (0°) және aVF (+90°) осьтеріндегі оң проекциялар жалпы ширекті береді. Тек таңбалар нақты бұрышқа не клиникалық қорытындыға жеткіліксіз."
]),
c("CV9-19",
"multi-lead-consistency",
[
 "Необычная форма внезапно появилась только в канале с ослабленным контактом; синхронные соседние каналы стабильны. Какой первый шаг обоснован?",
 "An unusual shape suddenly appears only in a channel with loose contact while simultaneous neighboring channels remain stable. What is a justified first step?",
 "Ерекше пішін кенет тек жанасуы бос арнада пайда болды, қатарлас арналар тұрақты. Алғашқы негізді қадам қандай?"
],
[
 [
  "Сразу исключить любую сердечную причину навсегда",
  "Удалить остальные каналы",
  "Изменить частоту сердца в отчёте",
  "Проверить контакт и повторить качественную запись"
 ],
 [
  "Permanently exclude every cardiac cause",
  "Delete all other channels",
  "Change the reported heart rate",
  "Check contact and repeat a quality recording"
 ],
 [
  "Кез келген жүректік себепті біржола жоққа шығару",
  "Басқа арналарды жою",
  "Есептегі ЖСЖ-ны өзгерту",
  "Жанасуды тексеріп, сапалы жазбаны қайталау"
 ]
],
3,
[
 "Признаки артефакта требуют проверки аппаратуры. Улучшение качества помогает интерпретации, но одно наблюдение не даёт права исключить все возможные заболевания.",
 "Artifact clues warrant equipment checks. Better signal quality supports interpretation, but one observation cannot exclude every possible disease.",
 "Артефакт белгілері аспапты тексеруді талап етеді. Сапаны жақсарту түсіндіруге көмектеседі, бірақ бір бақылау барлық ауруды жоққа шығармайды."
]),
c("CV9-20",
"sampling-interval-error",
[
 "Оцифрованная ЭКГ имеет шаг 4 мс; исследователь отмечает событие с точностью 0,1 мс без дополнительной модели. Что следует уточнить?",
 "A digitized ECG has a 4 ms sample interval; an event is reported to 0.1 ms without an additional model. What needs clarification?",
 "Цифрлық ЭКГ қадамы 4 мс; қосымша модельсіз оқиға 0,1 мс дәлдікпен берілген. Нені нақтылау қажет?"
],
[
 [
  "Обоснование временной точности и способа интерполяции",
  "Только название отведения",
  "Только громкость записи",
  "Число пациентов в виртуальной задаче"
 ],
 [
  "The basis for timing precision and interpolation",
  "The lead name only",
  "Audio volume only",
  "Number of virtual patients"
 ],
 [
  "Уақыт дәлдігі мен интерполяцияның негізін",
  "Тек тіркеме атауын",
  "Тек дыбыс қаттылығын",
  "Виртуалды пациенттер санын"
 ]
],
0,
[
 "Число десятичных знаков не равно разрешению измерения. Интерполяция требует явных допущений и оценки ошибки; она не создаёт новых измеренных отсчётов.",
 "Decimal places are not measurement resolution. Interpolation requires explicit assumptions and error assessment; it does not create newly measured samples.",
 "Ондық таңба саны өлшеу ажыратымдылығына тең емес. Интерполяцияға айқын жорамал мен қателік бағасы қажет; ол жаңа өлшенген санақтар жасамайды."
])
];
