import {c} from './schema.js';
export default [
c('CV5-07','pr-components',[
'PR удлинился, но длительность предсердной деполяризации также увеличилась. Можно ли приписать всё изменение только AV-узлу?',
'PR lengthens while atrial depolarization also becomes longer. Can the entire change be assigned to the AV node?',
'PR ұзарды, жүрекшелік деполяризация да ұзарған. Бүкіл өзгерісті тек AV түйініне жатқызуға бола ма?'],[
['Нет: PR включает несколько последовательных участков','Да: PR измеряет только AV-узел','Да: P не относится к PR','Нет: PR измеряет только механическую систолу'],
['No: PR includes several sequential components','Yes: PR measures the AV node alone','Yes: P is outside PR','No: PR measures mechanical systole only'],
['Жоқ: PR бірнеше дәйекті бөлікті қамтиды','Иә: PR тек AV түйінін өлшейді','Иә: P PR-ге кірмейді','Жоқ: PR тек механикалық систола']],0,[
'PR отсчитывают от начала P до начала QRS. Предсердное и AV-проведение вносят вклад; точная локализация требует дополнительных данных.',
'PR runs from P onset to QRS onset. Atrial and AV conduction contribute; precise localization requires additional evidence.',
'PR P басталуынан QRS басталуына дейін өлшенеді. Жүрекшелік және AV өткізу үлес қосады; нақты орнын анықтауға қосымша дерек керек.']),
c('CV5-08','av-dissociation',[
'В модели предсердия активируются 75/мин, желудочки — независимо 30/мин. Что можно заключить о координации?',
'In a model, atria activate at 75/min and ventricles independently at 30/min. What can be concluded about coordination?',
'Модельде жүрекшелер 75/мин, қарыншалар тәуелсіз 30/мин белсенеді. Үйлесім туралы не айтуға болады?'],[
['Каждый P обязательно проводится','Нет обычной связи один P — один QRS','Частоты нужно сложить','Желудочки не имеют автоматии'],
['Every P must conduct','Normal one-P-to-one-QRS coupling is absent','The rates must be added','Ventricles have no automaticity'],
['Әр P міндетті өтеді','Әдеттегі бір P — бір QRS байланысы жоқ','Жиіліктерді қосу керек','Қарыншаларда автоматия жоқ']],1,[
'Раздельные частоты указывают на независимую активацию в модели. Локализацию нарушения и клинический диагноз нельзя установить по двум числам.',
'Separate rates indicate independent activation in this model. Two numbers alone cannot establish lesion location or clinical diagnosis.',
'Бөлек жиіліктер модельде тәуелсіз белсенуді көрсетеді. Екі саннан бұзылыс орнын немесе клиникалық диагнозды анықтауға болмайды.']),
c('CV5-09','av-filtering',[
'При частой стимуляции предсердий часть импульсов не проводится через AV-узел. Почему это не означает исчезновение предсердных импульсов?',
'During rapid atrial pacing, some impulses do not cross the AV node. Why does this not imply the atrial impulses disappeared?',
'Жиі жүрекшелік стимуляцияда кей импульстер AV түйінінен өтпейді. Неге бұл жүрекшелік импульстер жойылды деген сөз емес?'],[
['AV-узел создаёт весь зубец P','Кровь переносит электричество вместо ткани','Генерация импульса и его проведение — разные процессы','Каждый импульс обязательно достигает аорты'],
['The AV node generates the entire P wave','Blood replaces tissue as the conduction pathway','Impulse generation and transmission are distinct','Every impulse must reach the aorta'],
['AV түйіні бүкіл P-ні түзеді','Өткізгіш тіннің орнына қан жүреді','Импульс түзілуі мен өткізілуі бөлек үдерістер','Әр импульс міндетті аортаға жетеді']],2,[
'AV-проведение зависит от рефрактерности и предшествующей активации. Сохранённая предсердная запись помогает отделить источник от блока проведения.',
'AV transmission depends on refractoriness and prior activation. A preserved atrial trace distinguishes source activity from transmission failure.',
'AV өткізу рефрактерлік пен алдыңғы белсенуге тәуелді. Сақталған жүрекшелік жазба көз белсенділігін өткізу бұзылысынан ажыратады.']),
c('CV5-10','bundle-activation',[
'Виртуально замедлили одну ножку пучка Гиса; SA-частота прежняя. Какое изменение наиболее непосредственно ожидается?',
'One His-bundle branch is slowed virtually, with unchanged SA rate. Which effect is most direct?',
'Виртуалды түрде Гис шоғырының бір аяқшасы баяулатылды, SA жиілігі өзгермеді. Ең тікелей әсер қандай?'],[
['Обязательное исчезновение P','Изменение числа клапанов','Мгновенное удвоение CO','Изменение последовательности активации желудочков'],
['Obligatory disappearance of P','A change in valve count','Instant doubling of CO','Altered ventricular activation sequence'],
['P-нің міндетті жоғалуы','Қақпақша санының өзгеруі','CO-ның лезде екі еселенуі','Қарыншалардың белсену ретінің өзгеруі']],3,[
'Проводящие пути распределяют возбуждение во времени и пространстве. Замедление ветви может изменить QRS, не меняя исходную SA-частоту.',
'Conduction pathways distribute activation in time and space. Branch delay can alter QRS without changing the initiating SA rate.',
'Өткізгіш жолдар қозуды уақыт пен кеңістікте таратады. Аяқша кідірісі бастапқы SA жиілігін өзгертпей QRS-ке әсер етуі мүмкін.']),
c('CV5-11','sinus-generation-versus-exit',[
'Внутри SA-узла импульсы продолжаются, но на предсердной записи возникла пауза. Какой механизм нужно рассмотреть?',
'SA-node impulses continue internally, but the atrial trace pauses. Which mechanism should be considered?',
'SA түйінінің ішкі импульстері жалғасады, бірақ жүрекшелік жазбада үзіліс бар. Қандай механизм қарастырылады?'],[
['Нарушение выхода возбуждения из узла','Обязательная гибель SA-клеток','Удвоение автоматии предсердий','Снижение гемоглобина как единственная причина'],
['Impaired impulse exit from the node','Obligatory death of SA cells','Doubled atrial automaticity','Low hemoglobin as the sole explanation'],
['Түйіннен қозудың шығуы бұзылуы','SA жасушаларының міндетті өлуі','Жүрекше автоматиясының екі еселенуі','Жалғыз себеп ретінде төмен гемоглобин']],0,[
'Регистрация внутри узла отличает генерацию от распространения на предсердия. Отсутствие поверхностного P само по себе не доказывает прекращение автоматии.',
'An intranodal recording separates generation from propagation into atria. Absence of surface P alone does not prove automaticity stopped.',
'Түйінішілік жазба импульс түзілуін жүрекшеге таралудан бөледі. Беткейлік P болмауы автоматия тоқтағанын өзі дәлелдемейді.']),
c('CV5-12','accessory-conduction',[
'В модели создан дополнительный быстрый путь от предсердия к части желудочка в обход AV-задержки. Что может измениться?',
'A model adds a rapid atrial-to-ventricular pathway bypassing AV delay. What may change?',
'Модельде AV кідірісін айналып өтетін жүрекшеден қарыншаға қосымша жылдам жол жасалды. Не өзгеруі мүмкін?'],[
['Число камер','Время и последовательность начала желудочковой активации','Состав эритроцита','Расположение лёгочных вен'],
['Number of chambers','Timing and sequence of ventricular activation onset','Red-cell composition','Pulmonary-vein location'],
['Камера саны','Қарыншалық белсенудің басталу уақыты мен реті','Эритроцит құрамы','Өкпе веналарының орны']],1,[
'Часть желудочка может активироваться раньше обычного пути. Это объясняет механизм предвозбуждения, но не устанавливает диагноз по учебной схеме.',
'Part of the ventricle may activate earlier than through the usual pathway. This explains pre-excitation mechanisms, not a diagnosis from a diagram.',
'Қарыншаның бір бөлігі әдеттегі жолдан ертерек белсенуі мүмкін. Бұл алдын ала қозу механизмін түсіндіреді, сызбадан диагноз қоймайды.']),
c('CV5-13','ventricular-pacing-sequence',[
'Стимулятор в эксперименте возбуждает желудочек напрямую. Обязательно ли перед каждым таким QRS будет нормальный P?',
'An experimental pacemaker activates the ventricle directly. Must every resulting QRS be preceded by a normal P wave?',
'Тәжірибеде стимулятор қарыншаны тікелей қоздырады. Әр осындай QRS алдында қалыпты P міндетті ме?'],[
['Да: P создаётся клапаном','Да: любой QRS начинается в SA-узле','Нет: желудочковая активация может инициироваться отдельно','Нет: желудочек не деполяризуется'],
['Yes: a valve generates P','Yes: every QRS starts in the SA node','No: ventricular activation may be initiated separately','No: the ventricle does not depolarize'],
['Иә: P-ні қақпақша түзеді','Иә: әр QRS SA түйінінен басталады','Жоқ: қарыншалық белсену бөлек басталуы мүмкін','Жоқ: қарынша деполяризацияланбайды']],2,[
'Прямой желудочковый стимул меняет обычную последовательность запуска. Наличие QRS не доказывает предшествующего синусового проведения.',
'Direct ventricular stimulation changes the normal initiation sequence. QRS presence does not prove preceding sinus conduction.',
'Қарыншаны тікелей стимуляциялау әдеттегі басталу ретін өзгертеді. QRS болуы оның алдында синустық өткізу болғанын дәлелдемейді.']),
c('CV5-14','intracardiac-intervals',[
'На внутрисердечной записи A–H удлинился, H–V прежний. Где находится изменившийся измеряемый интервал?',
'On an intracardiac trace, A–H lengthens while H–V is unchanged. Which measured interval changed?',
'Жүрекішілік жазбада A–H ұзарды, H–V өзгермеді. Өзгерген өлшенетін аралық қайсы?'],[
['Между His и желудочком','Только внутри аорты','Между двумя R','Между предсердным и His-сигналами'],
['Between His and ventricle','Only inside the aorta','Between two R waves','Between atrial and His signals'],
['His пен қарынша арасында','Тек аортаның ішінде','Екі R арасында','Жүрекшелік және His сигналдары арасында']],3,[
'A–H отражает проведение от предсердного сигнала к His и включает AV-узловой вклад. H–V характеризует последующее проведение к желудочку.',
'A–H measures transmission from atrial signal to His, including the AV nodal contribution. H–V assesses subsequent transmission to ventricle.',
'A–H жүрекшелік сигналдан His-ке өткізуді, соның ішінде AV түйін үлесін көрсетеді. H–V одан кейінгі қарыншаға өткізуді сипаттайды.']),
c('CV5-15','escape-versus-premature',[
'Один несинусовый удар возник раньше ожидаемого, другой — после длительной паузы. Почему их нельзя одинаково назвать замещающими?',
'One nonsinus beat occurs early, another after a long pause. Why should both not be called escape beats?',
'Бір синустық емес соққы күтілгеннен ерте, екіншісі ұзақ үзілістен кейін болды. Неге екеуін бірдей орынбасушы деуге болмайды?'],[
['Замещающий удар заполняет паузу, преждевременный возникает раньше','Все несинусовые удары имеют одно время','Замещающий удар всегда предшествует P','Время не имеет значения'],
['An escape beat follows a pause; a premature beat occurs early','All nonsinus beats have identical timing','An escape beat always precedes P','Timing is irrelevant'],
['Орынбасушы соққы үзілістен кейін, ерте соққы уақытынан бұрын болады','Синустық емес соққылардың уақыты бірдей','Орынбасушы соққы әрдайым P-ден бұрын','Уақыт маңызды емес']],0,[
'Классификация учитывает время и механизм возникновения, а не только необычную форму. Для определения источника нужна полная электрическая запись.',
'Classification considers timing and mechanism, not unusual shape alone. A complete electrical recording is needed to identify the source.',
'Жіктеу ерекше пішінмен ғана емес, уақыт пен механизммен анықталады. Көзін анықтауға толық электрлік жазба қажет.']),
c('CV5-16','rr-rate-conversion',[
'При регулярном ритме между одинаковыми желудочковыми комплексами 0,75 с. Какова частота 60/RR?',
'In a regular rhythm, identical ventricular complexes are 0.75 s apart. What is the rate 60/RR?',
'Тұрақты ырғақта бірдей қарыншалық кешендер арасы 0,75 с. 60/RR бойынша жиілік қандай?'],[
['45/мин','80/мин','75/мин','120/мин'],['45/min','80/min','75/min','120/min'],['45/мин','80/мин','75/мин','120/мин']],1,[
'60/0,75=80/мин. Расчёт частоты не определяет автоматически источник ритма или нормальность проведения.',
'60/0.75=80/min. A rate calculation does not automatically identify rhythm origin or normal conduction.',
'60/0,75=80/мин. Жиілікті есептеу ырғақ көзін немесе өткізудің қалыптылығын автоматты анықтамайды.']),
c('CV5-17','muscarinic-blockade',[
'В модели сердце находится под вагусным влиянием. Избирательно блокированы M2-рецепторы. Какое прямое изменение ожидается?',
'A model heart is under vagal influence. M2 receptors are selectively blocked. Which direct change is expected?',
'Модель жүрегіне кезбе жүйке әсер етеді. M2 рецепторлары таңдамалы бұғатталды. Қандай тікелей өзгеріс күтіледі?'],[
['Усиление вагусного замедления','Закрытие всех Na⁺-каналов','Ослабление вагусного замедления SA-узла','Исчезновение β1-рецепторов'],
['Stronger vagal slowing','Closure of all Na⁺ channels','Reduced vagal slowing of the SA node','Disappearance of β1 receptors'],
['Вагустық баяулаудың күшеюі','Барлық Na⁺ арналарының жабылуы','SA түйінінің вагустық баяулауының әлсіреуі','β1 рецепторларының жоғалуы']],2,[
'M2 опосредуют основные парасимпатические эффекты в SA-узле. Их блокада снимает соответствующий тормозящий сигнал; величина эффекта зависит от исходного тонуса.',
'M2 mediates major parasympathetic SA effects. Blockade removes this inhibitory signal; effect size depends on baseline tone.',
'M2 SA түйініндегі негізгі парасимпатикалық әсерлерді өткізеді. Бұғаттау осы тежегіш сигналды азайтады; әсер шамасы бастапқы тонусқа тәуелді.']),
c('CV5-18','conduction-distance-time',[
'В учебном проводнике длина 5 мм, скорость 0,1 м/с. Какова задержка L/v? Числа условные, не норматив AV-узла.',
'A teaching conductor is 5 mm long with velocity 0.1 m/s. What is delay L/v? Values are illustrative, not AV-node reference values.',
'Оқу өткізгішінің ұзындығы 5 мм, жылдамдығы 0,1 м/с. L/v кідірісі қандай? Сандар шартты, AV түйінінің нормасы емес.'],[
['500 мс','5 мс','0,5 мс','50 мс'],['500 ms','5 ms','0.5 ms','50 ms'],['500 мс','5 мс','0,5 мс','50 мс']],3,[
'5 мм=0,005 м; 0,005/0,1=0,05 с=50 мс. Перед расчётом нужно согласовать единицы длины и скорости.',
'5 mm=0.005 m; 0.005/0.1=0.05 s=50 ms. Length and velocity units must be consistent.',
'5 мм=0,005 м; 0,005/0,1=0,05 с=50 мс. Алдымен ұзындық пен жылдамдық бірліктері сәйкестендіріледі.']),
c('CV5-19','interatrial-conduction-delay',[
'Правое предсердие возбуждается вовремя, левое — позже после нарушения межпредсердного проведения. Что может измениться непосредственно?',
'The right atrium activates on time but the left later after interatrial conduction is impaired. What may change directly?',
'Жүрекшеаралық өткізу бұзылғанда оң жүрекше уақытында, сол жүрекше кеш белсенеді. Тікелей не өзгеруі мүмкін?'],[
['Длительность и форма суммарного P','Количество аортальных створок','Состав гемоглобина','Положение AV-клапанов в анатомии'],
['Duration and shape of the summed P wave','Number of aortic cusps','Hemoglobin composition','Anatomical position of AV valves'],
['Жиынтық P ұзақтығы мен пішіні','Аорта жармаларының саны','Гемоглобин құрамы','AV қақпақшалардың анатомиялық орны']],0,[
'P отражает совокупную предсердную деполяризацию. Изменение последовательности активации может менять его форму и длительность.',
'P represents combined atrial depolarization. Changing activation sequence can alter its shape and duration.',
'P жалпы жүрекшелік деполяризацияны көрсетеді. Белсену ретінің өзгеруі оның пішіні мен ұзақтығын өзгерте алады.']),
c('CV5-20','intrinsic-versus-observed-rate',[
'Изолированный пейсмекер в одинаковых условиях разряжается 100/мин, в интактной модели с вагусным влиянием — 70/мин. Как объяснить различие?',
'An isolated pacemaker fires at 100/min under fixed conditions, but at 70/min in an intact model with vagal input. How is this explained?',
'Оқшауланған пейсмекер бірдей жағдайда 100/мин, ал вагус әсері бар тұтас модельде 70/мин разряд береді. Айырмасы қалай түсіндіріледі?'],[
['Автоматия отсутствует при 70/мин','Наблюдаемая частота модифицируется автономным тонусом','Частоты нужно умножить','Любая частота ниже 100 доказывает болезнь'],
['Automaticity is absent at 70/min','Autonomic tone modifies the observed rate','The rates must be multiplied','Every rate below 100 proves disease'],
['70/мин кезінде автоматия жоқ','Бақыланған жиілікті автономдық тонус өзгертеді','Жиіліктерді көбейту керек','100-ден төмен әр жиілік ауруды дәлелдейді']],1,[
'Собственная автоматия и частота целого сердца различаются из-за регуляции. Условные числа опыта не являются универсальной нормой.',
'Intrinsic automaticity and whole-heart rate differ because of regulation. These experimental values are not universal reference limits.',
'Реттелу әсерінен меншікті автоматия мен тұтас жүрек жиілігі өзгеше болады. Тәжірибедегі шартты сандар әмбебап норма емес.'])
];
