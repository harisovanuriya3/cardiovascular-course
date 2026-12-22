import {c} from './schema.js';
export default [
c('CV3-05','threshold-current',[
'Одиночная желудочковая клетка в покое: слабый стимул даёт локальный ответ, усиленный — распространяющийся ПД. Что изменилось?',
'A resting ventricular cell gives a local response to a weak stimulus and a propagated action potential to a stronger one. What changed?',
'Тыныштықтағы қарынша жасушасы әлсіз тітіркендіргішке жергілікті жауап, күштірегіне таралатын ӘП берді. Не өзгерді?'],[
['Достигнут порог возбуждения','Образовался новый клапан','Исчезла мембрана','Клетка стала нервом'],['Excitation threshold was reached','A new valve formed','The membrane disappeared','The cell became a nerve'],['Қозу табалдырығына жетті','Жаңа қақпақша түзілді','Мембрана жоғалды','Жасуша жүйкеге айналды']],0,[
'Достижение порога запускает регенеративное открытие потенциалзависимых каналов. Подпороговый ответ не тождествен распространяющемуся ПД.',
'Threshold crossing recruits regenerative voltage-gated channel activation. A subthreshold response is not a propagated action potential.',
'Табалдырыққа жету кернеуге тәуелді арналардың регенеративті ашылуын іске қосады. Табалдырықасты жауап таралатын ӘП-ке тең емес.']),
c('CV3-06','relative-refractoriness',[
'В поздней реполяризации обычный стимул неэффективен, но более сильный вызывает ответ. Какой период иллюстрирует опыт?',
'During late repolarization an ordinary stimulus fails but a stronger one evokes a response. Which period is illustrated?',
'Кеш реполяризацияда әдеттегі тітіркендіргіш әсерсіз, ал күштірегі жауап туғызды. Қай кезең көрсетілген?'],[
['Полная невозбудимость навсегда','Относительная рефрактерность','Нормальное наполнение','Пассивная упругость'],['Permanent complete inexcitability','Relative refractoriness','Normal filling','Passive elasticity'],['Тұрақты толық қозбаушылық','Салыстырмалы рефрактерлік','Қалыпты толу','Пассивті серпімділік']],1,[
'При частичном восстановлении каналов порог повышен. Достаточно сильный стимул может вызвать изменённый ответ, в отличие от абсолютной рефрактерности.',
'With partial channel recovery the threshold remains elevated. A sufficiently strong stimulus may evoke an altered response, unlike absolute refractoriness.',
'Арналар ішінара қалпына келгенде табалдырық жоғары болады. Абсолюттік кезеңнен айырмашылығы, жеткілікті күшті әсер өзгерген жауап туғызуы мүмкін.']),
c('CV3-07','electrical-mechanical-distinction',[
'Амплитуда ПД почти не изменилась, но после уменьшения доступного Ca²⁺ сила сократилась. Какой вывод верен?',
'Action-potential amplitude changes little, but force falls after available Ca²⁺ is reduced. What is the valid conclusion?',
'ӘП амплитудасы аз өзгерді, бірақ қолжетімді Ca²⁺ азайғанда күш төмендеді. Қандай қорытынды дұрыс?'],[
['Каждый ПД задаёт неизменную силу','Сила зависит только от высоты ПД','Электрический ответ и сила не тождественны','Кальций не участвует в сокращении'],
['Every action potential fixes force','Force depends only on action-potential height','Electrical response and force are distinct','Calcium has no contractile role'],
['Әр ӘП өзгермейтін күш береді','Күш тек ӘП биіктігіне тәуелді','Электрлік жауап пен күш бірдей емес','Кальций жиырылуға қатыспайды']],2,[
'Возбуждение запускает кальциевый сигнал, но сила зависит от доступности Ca²⁺ и состояния миофиламентов. «Всё или ничего» не означает постоянную силу сердца.',
'Excitation triggers calcium signaling, but force depends on Ca²⁺ availability and myofilaments. All-or-none excitation does not imply constant cardiac force.',
'Қозу кальцийлік сигналды бастайды, ал күш Ca²⁺ қолжетімділігі мен миофиламенттерге тәуелді. «Бәрі не ештеңе» жүрек күші тұрақты деген сөз емес.']),
c('CV3-08','conduction-versus-automaticity',[
'Изолированная клетка генерирует импульсы, но они не достигают соседнего участка ткани. Какие свойства нужно различать?',
'An isolated cell generates impulses, but they do not reach neighboring tissue. Which properties must be distinguished?',
'Оқшауланған жасуша импульс жасайды, бірақ ол көрші тінге жетпейді. Қандай қасиеттерді ажырату керек?'],[
['Цвет и массу','Только сократимость','Только эластичность','Автоматию и проводимость'],['Color and mass','Contractility alone','Elasticity alone','Automaticity and conduction'],['Түс пен массаны','Тек жиырылғыштықты','Тек серпімділікті','Автоматия мен өткізгіштікті']],3,[
'Автоматия — генерация импульса, проводимость — его распространение. Сохранность одного свойства не гарантирует сохранности другого.',
'Automaticity generates an impulse; conduction propagates it. Preservation of one does not guarantee the other.',
'Автоматия импульсті түзеді, өткізгіштік оны таратады. Бір қасиеттің сақталуы екіншісінің сақталуына кепіл емес.']),
c('CV3-09','first-stannius-ligature',[
'В виртуальном сердце лягушки первая лигатура отделила венозный синус. Синус сокращается, предсердия временно остановились. Что показывает опыт?',
'In a virtual frog heart, the first ligature isolates the venous sinus. The sinus beats while atria pause. What does this demonstrate?',
'Бақаның виртуалды жүрегінде бірінші лигатура веналық синусты бөлді. Синус жиырылады, жүрекшелер уақытша тоқтады. Бұл нені көрсетеді?'],[
['Ведущая импульсация исходно приходила из синуса','Нормальные предсердия не имеют клеток','Все камеры имеют одинаковую собственную частоту','Кровь создаёт каждый импульс'],
['The sinus initially supplied the leading impulses','Normal atria contain no cells','All chambers have identical intrinsic rates','Blood generates each impulse'],
['Бастапқы жетекші импульс синустан келген','Қалыпты жүрекшелерде жасуша жоқ','Барлық камераның меншікті жиілігі тең','Әр импульсті қан түзеді']],0,[
'Изоляция ведущего источника временно устраняет навязываемый ритм нижних отделов. Результат животной модели нельзя прямо переносить на анатомию человека.',
'Isolating the leading source temporarily removes imposed pacing downstream. This animal-model result is not human cardiac anatomy.',
'Жетекші көзді бөлу төменгі бөлімдерге берілетін ырғақты уақытша жояды. Жануар моделі нәтижесі адам жүрегінің анатомиясына тікелей теңестірілмейді.']),
c('CV3-10','latent-pacemaker-delay',[
'После изоляции ведущего пейсмекера сначала возникла пауза, затем редкие самостоятельные сокращения. Почему пауза не доказывает гибель ткани?',
'After isolating a leading pacemaker, a pause is followed by slow spontaneous beats. Why does the pause not prove tissue death?',
'Жетекші пейсмекер бөлінген соң үзіліс болып, кейін сирек өздігінен жиырылулар басталды. Үзіліс неге тін өлімін дәлелдемейді?'],[
['Мёртвая ткань всегда сокращается','Может проявиться ранее подавленный нижний пейсмекер','Пауза всегда является тетанусом','Проводимость определяется цветом крови'],
['Dead tissue always contracts','A previously suppressed lower pacemaker can emerge','A pause always means tetanus','Blood color determines conduction'],
['Өлі тін әрдайым жиырылады','Бұрын тежелген төменгі пейсмекер белсенуі мүмкін','Үзіліс әрдайым тетанус','Өткізгіштікті қан түсі анықтайды']],1,[
'Нижележащему источнику требуется время для достижения порога после прекращения навязанного ритма. Сохранность ткани оценивается дополнительными признаками.',
'A lower pacemaker needs time to reach threshold after imposed pacing stops. Tissue viability requires additional evidence.',
'Мәжбүрлі ырғақ тоқтағанда төменгі көзге табалдырыққа жетуге уақыт керек. Тін өміршеңдігі қосымша белгілермен бағаланады.']),
c('CV3-11','premature-beat-filling',[
'Ранний желудочковый импульс появился после восстановления возбудимости, но выброс мал. Какое объяснение возможно?',
'An early ventricular impulse occurs after excitability recovers, but ejection is small. What is a possible explanation?',
'Қозғыштық қалпына келген соң ерте қарыншалық импульс пайда болды, бірақ айдау аз. Қандай түсіндірме мүмкін?'],[
['Любое возбуждение обязательно даёт полный УО','Из сердца исчез весь кальций','Укороченное наполнение и неполное восстановление сокращения','Число клапанов уменьшилось'],
['Every excitation guarantees full stroke volume','All calcium has disappeared','Short filling and incomplete contractile recovery','The valve count decreased'],
['Әр қозу толық соққылық көлем береді','Барлық кальций жоғалған','Толу қысқа және жиырылу толық қалпына келмеген','Қақпақша саны азайған']],2,[
'Электрическое восстановление и механическая эффективность различаются. Ранний удар может иметь меньшую преднагрузку и иной кальциевый ответ.',
'Electrical recovery and mechanical effectiveness differ. An early beat may have reduced preload and a different calcium response.',
'Электрлік қалпына келу мен механикалық тиімділік әртүрлі. Ерте соққыда алдыңғы жүктеме азайып, кальцийлік жауап өзгеруі мүмкін.']),
c('CV3-12','postextrasystolic-potentiation',[
'После экстрасистолы и паузы следующее сокращение сильнее при сопоставимом наполнении. Какой механизм следует исследовать?',
'After a premature beat and pause, the next contraction is stronger at comparable filling. Which mechanism should be examined?',
'Экстрасистола мен үзілістен кейін толу ұқсас болса да келесі жиырылу күштірек. Қандай механизмді зерттеу керек?'],[
['Только изменение цвета крови','Создание нового SA-узла','Отсутствие АТФ','Изменение загрузки и высвобождения Ca²⁺ из SR'],
['Blood color alone','Formation of a new SA node','ATP absence','Altered SR Ca²⁺ loading and release'],
['Тек қан түсі','Жаңа SA түйінінің түзілуі','АТФ болмауы','SR-дегі Ca²⁺ жүктелуі мен босап шығуының өзгеруі']],3,[
'Постэкстрасистолическое усиление связано с кальциевым циклом. Сопоставимое наполнение помогает отделить его от одного лишь механизма Франка—Старлинга.',
'Postextrasystolic potentiation involves calcium cycling. Comparable filling helps distinguish it from a purely Frank–Starling effect.',
'Постэкстрасистолалық күшею кальций циклімен байланысты. Ұқсас толу оны тек Франк—Старлинг әсерінен ажыратуға көмектеседі.']),
c('CV3-13','pacemaker-versus-neural-drive',[
'Изолированное жизнеспособное сердце продолжает ритмически сокращаться без нервных связей. Какое заключение допустимо?',
'A viable isolated heart continues rhythmic beating without neural connections. Which conclusion is justified?',
'Өміршең оқшауланған жүрек жүйкелік байланыссыз ырғақты соғады. Қандай қорытынды дұрыс?'],[
['Сердце имеет миогенную автоматию','Нервы никогда не влияют на сердце','Все клетки сердца одинаково автоматичны','Кровообращение не требует энергии'],
['The heart has myogenic automaticity','Nerves never affect the heart','All heart cells are equally automatic','Circulation requires no energy'],
['Жүректе миогендік автоматия бар','Жүйкелер жүрекке ешқашан әсер етпейді','Барлық жүрек жасушасының автоматиясы бірдей','Қанайналым энергия қажет етпейді']],0,[
'Пейсмекерные клетки способны сами генерировать импульсы. Нервная регуляция при этом изменяет частоту, проведение и силу в целом организме.',
'Pacemaker cells can generate impulses intrinsically. Neural regulation still modifies rate, conduction and force in the intact organism.',
'Пейсмекер жасушалар импульсті өздігінен түзеді. Тұтас ағзада жүйкелік реттелу жиілікті, өткізуді және күшті өзгертеді.']),
c('CV3-14','functional-refractory-safety',[
'Участок ткани ещё не способен провести второй импульс, хотя небольшой локальный ответ уже есть. Что важно для эффективной рефрактерности?',
'Tissue shows a small local response but cannot yet conduct a second impulse. What matters for effective refractoriness?',
'Тінде кіші жергілікті жауап бар, бірақ екінші импульсті өткізе алмайды. Тиімді рефрактерлік үшін не маңызды?'],[
['Только высота рисунка','Способность вызвать распространяющееся возбуждение','Наличие пульса на запястье','Число эритроцитов'],
['Diagram height alone','Ability to generate propagated excitation','Presence of a wrist pulse','Red-cell count'],
['Тек сурет биіктігі','Таралатын қозу тудыру қабілеті','Білектегі пульстің болуы','Эритроцит саны']],1,[
'Локальная электрическая реакция ещё не доказывает восстановление проведения. Эффективная рефрактерность определяется отсутствием эффективного распространяющегося ответа.',
'A local electrical response does not prove conduction recovery. Effective refractoriness concerns failure of an effective propagated response.',
'Жергілікті электрлік жауап өткізудің қалпына келгенін дәлелдемейді. Тиімді рефрактерлікте тиімді таралатын жауап болмайды.']),
c('CV3-15','load-contractility',[
'У одного мышечного препарата при большей нагрузке укорочение меньше, хотя активация сохранена. Доказывает ли это снижение сократимости?',
'A muscle preparation shortens less under greater load despite preserved activation. Does this prove reduced contractility?',
'Бұлшықет препаратында белсену сақталғанымен, жүктеме артқанда қысқару азайды. Бұл жиырылғыштық төмендегенін дәлелдей ме?'],[
['Да, всегда','Да, электричество исчезло','Нет: нужно сопоставить условия нагрузки','Нет: нагрузка не влияет на укорочение'],
['Yes, always','Yes, electricity disappeared','No: loading conditions must be compared','No: load never affects shortening'],
['Иә, әрдайым','Иә, электрлік құбылыс жоғалған','Жоқ: жүктеме жағдайларын салыстыру керек','Жоқ: жүктеме қысқаруға әсер етпейді']],2,[
'Наблюдаемое укорочение зависит и от нагрузки. Оценка сократимости требует сопоставимых преднагрузки, постнагрузки и условий активации.',
'Observed shortening also depends on load. Contractility assessment requires comparable preload, afterload and activation conditions.',
'Бақыланған қысқару жүктемеге де тәуелді. Жиырылғыштықты бағалау үшін алдыңғы, кейінгі жүктеме және белсену жағдайлары салыстырмалы болуы керек.']),
c('CV3-16','electromechanical-delay',[
'На совмещённой записи начало электрического ПД предшествует нарастанию силы. Что заполняет эту задержку?',
'On simultaneous recordings, the action potential precedes force development. What processes occupy this delay?',
'Бірлескен жазбада электрлік ӘП күш өсуінен бұрын басталады. Осы кідірісте қандай үдерістер жүреді?'],[
['Образование новых клеток','Перемещение всего объёма крови через лёгкие','Исчезновение саркомеров','Кальциевый сигнал и активация мостиков'],
['Formation of new cells','Transit of all blood through the lungs','Disappearance of sarcomeres','Calcium signaling and cross-bridge activation'],
['Жаңа жасушалар түзілуі','Бүкіл қанның өкпе арқылы өтуі','Саркомерлердің жоғалуы','Кальцийлік сигнал және көпіршелердің белсенуі']],3,[
'После деполяризации Ca²⁺ должен повыситься в цитозоле и связаться с тропонином C. Механическая сила не возникает мгновенно в момент начала ПД.',
'After depolarization, cytosolic Ca²⁺ must rise and bind troponin C. Mechanical force does not appear instantaneously at action-potential onset.',
'Деполяризациядан соң цитозоль Ca²⁺ артып, тропонин C-мен байланысуы керек. Күш ӘП басталған мезетте бірден пайда болмайды.']),
c('CV3-17','frequency-species',[
'В двух препаратах разных видов повышение частоты меняет силу неодинаково. Как следует обобщать результат?',
'Increasing stimulation rate affects force differently in preparations from two species. How should the result be generalized?',
'Екі түрдің препаратында стимуляция жиілігі артқанда күш әртүрлі өзгереді. Нәтижені қалай жалпылау керек?'],[
['Указать вид, диапазон частоты и условия','Объявить единую реакцию для всех сердец','Считать один препарат безжизненным без проверки','Игнорировать кальциевый цикл'],
['State species, rate range and conditions','Assume one response for all hearts','Declare one preparation dead without testing','Ignore calcium cycling'],
['Түрін, жиілік ауқымын және жағдайын көрсету','Барлық жүрекке бір жауап жариялау','Тексермей бір препаратты өлі деу','Кальций циклін елемеу']],0,[
'Сила-частотная зависимость связана с кальциевым обменом и зависит от вида и состояния. Качественный закон не задаёт универсальные численные значения.',
'Force–frequency behavior involves calcium handling and depends on species and state. A qualitative principle does not supply universal numerical values.',
'Күш-жиілік тәуелділігі кальций алмасуына, түрге және күйге байланысты. Сапалық қағида әмбебап сандық мән бермейді.']),
c('CV3-18','energy-relaxation',[
'При дефиците АТФ сокращение ослабевает, а расслабление затрудняется. Почему эти эффекты могут сочетаться?',
'ATP depletion weakens contraction and impairs relaxation. Why can both occur together?',
'АТФ тапшылығында жиырылу әлсіреп, босаңсу қиындайды. Бұл әсерлер неге қатар жүреді?'],[
['Расслабление всегда полностью пассивно','АТФ нужен мостикам и удалению Ca²⁺','АТФ нужен только клапанам','Кальций является источником АТФ'],
['Relaxation is always entirely passive','ATP supports cross-bridges and Ca²⁺ removal','ATP is needed only by valves','Calcium itself supplies ATP'],
['Босаңсу әрдайым толық пассивті','АТФ көпіршелерге және Ca²⁺ әкетуге қажет','АТФ тек қақпақшаға қажет','Кальцийдің өзі АТФ көзі']],1,[
'АТФ обеспечивает цикл актин-миозиновых мостиков и работу SERCA. Поэтому энергетический дефицит нарушает и развитие силы, и расслабление.',
'ATP supports actin–myosin cycling and SERCA activity. Energy failure can therefore impair both force development and relaxation.',
'АТФ актин-миозин циклін және SERCA жұмысын қамтамасыз етеді. Энергия тапшылығы күш дамуын да, босаңсуды да бұзады.']),
c('CV3-19','pacemaker-capture',[
'Два соединённых пейсмекерных участка имеют собственные частоты 70 и 40/мин. При сохранённом проведении оба сокращаются 70/мин. Почему?',
'Two connected pacemaker regions have intrinsic rates 70 and 40/min. With intact conduction both beat at 70/min. Why?',
'Байланысқан екі пейсмекер аймағының меншікті жиілігі 70 және 40/мин. Өткізу сақталғанда екеуі де 70/мин соғады. Неге?'],[
['Частоты сложились','Медленный участок задаёт 110/мин','Более быстрый источник захватывает медленный','Все клетки утратили возбудимость'],
['The rates were added','The slower region sets 110/min','The faster source captures the slower region','All cells lost excitability'],
['Жиіліктер қосылды','Баяу аймақ 110/мин береді','Жылдам көз баяу аймаққа ырғақ таңады','Барлық жасуша қозғыштығын жоғалтты']],2,[
'При эффективном проведении более ранние импульсы достигают нижнего источника до его собственного разряда. Это не арифметическое усреднение частот.',
'With effective conduction, earlier impulses reach the slower source before its own discharge. Rates are not arithmetically averaged.',
'Тиімді өткізуде ертерек импульстер баяу көзге оның өз разрядына дейін жетеді. Жиіліктер арифметикалық орташаланбайды.']),
c('CV3-20','measurement-limits',[
'После опыта зарегистрирована пульсовая волна, но электрическая запись отсутствует. Можно ли точно определить фазу клеточной рефрактерности?',
'A pulse wave is recorded after an experiment, but no electrical trace is available. Can cellular refractory phase be determined precisely?',
'Тәжірибеден кейін пульстік толқын жазылды, бірақ электрлік жазба жоқ. Жасушаның рефрактерлік кезеңін дәл анықтауға бола ма?'],[
['Да: пульс равен ПД','Да: только по амплитуде пульса','Да: любой пульс определяет мембранный потенциал','Нет: нужен соответствующий электрический протокол'],
['Yes: pulse equals action potential','Yes: from pulse amplitude alone','Yes: every pulse specifies membrane voltage','No: an appropriate electrical protocol is needed'],
['Иә: пульс ӘП-ке тең','Иә: тек пульс амплитудасынан','Иә: әр пульс мембрана потенциалын береді','Жоқ: тиісті электрлік хаттама қажет']],3,[
'Пульс отражает механическое распространение давления с задержками. Возбудимость исследуют электрической стимуляцией и регистрацией ответа, а не одним пульсом.',
'Pulse reflects delayed mechanical pressure propagation. Excitability requires electrical stimulation and response recording, not a pulse alone.',
'Пульс қысымның кідірісті механикалық таралуын көрсетеді. Қозғыштық тек пульспен емес, электрлік стимуляция және жауапты тіркеумен зерттеледі.'])
];
