import {c} from './schema.js';
export default [
c('CV4-05','pump-versus-channel',[
'Na⁺/K⁺-АТФаза кратко подавлена. Почему это не равнозначно мгновенному закрытию всех Na⁺-каналов?',
'Na⁺/K⁺-ATPase is briefly inhibited. Why is this not equivalent to instantly closing all Na⁺ channels?',
'Na⁺/K⁺-АТФаза қысқа уақыт тежелді. Бұл неге барлық Na⁺ арнасын бірден жабумен тең емес?'],[
['Насос поддерживает градиенты, каналы проводят быстрый ток','Насос и канал — одна структура','Na⁺ не влияет на ПД','Насос работает без АТФ'],
['The pump maintains gradients; channels carry rapid current','Pump and channel are one structure','Na⁺ has no action-potential role','The pump needs no ATP'],
['Сорғы градиентті сақтайды, арна жылдам ток өткізеді','Сорғы мен арна бір құрылым','Na⁺ ӘП-ке әсер етпейді','Сорғыға АТФ қажет емес']],0,[
'Существующие градиенты не исчезают мгновенно. Длительное подавление насоса изменяет ионный состав и электрическую активность, но механизм отличается от блокады канала.',
'Existing gradients do not disappear instantly. Prolonged pump inhibition alters ions and electrical activity through a mechanism distinct from channel block.',
'Бар градиенттер бірден жойылмайды. Сорғының ұзақ тежелуі иондар мен электрлік белсенділікті өзгертеді, бірақ механизмі арна блокадасынан бөлек.']),
c('CV4-06','potassium-resting-gradient',[
'В модели повысили внеклеточный K⁺. При сохранённой калиевой проницаемости куда обычно смещается потенциал покоя?',
'Extracellular K⁺ is raised in a model. With maintained K⁺ permeability, how does resting potential usually shift?',
'Модельде жасушадан тыс K⁺ артты. Калий өткізгіштігі сақталса, тыныштық потенциалы әдетте қалай ығысады?'],[
['Всегда к более отрицательным значениям','К менее отрицательным значениям','Обязательно до +100 мВ','Не зависит от K⁺'],
['Always more negative','Less negative','Necessarily to +100 mV','Independent of K⁺'],
['Әрдайым терісірек мәнге','Терістігі азырақ мәнге','Міндетті +100 мВ-қа','K⁺-ке тәуелсіз']],1,[
'Уменьшение калиевого градиента делает EK менее отрицательным. Выраженная деполяризация может инактивировать Na⁺-каналы и ухудшить проведение.',
'A reduced K⁺ gradient makes EK less negative. Marked depolarization can inactivate Na⁺ channels and impair conduction.',
'Калий градиенті азайғанда EK терістігі төмендейді. Айқын деполяризация Na⁺ арналарын инактивациялап, өткізуді нашарлатуы мүмкін.']),
c('CV4-07','sodium-availability',[
'Рабочий миокард долго остаётся деполяризованным. Почему подъём следующего ПД может стать медленнее?',
'Working myocardium remains depolarized for a prolonged period. Why may the next action-potential upstroke slow?',
'Жұмыс миокарды ұзақ деполяризацияланған күйде қалды. Келесі ӘП көтерілуі неге баяулауы мүмкін?'],[
['Все клапаны открыты','Кальций исчез из крови','Часть быстрых Na⁺-каналов остаётся инактивированной','HCN-каналы стали хордой'],
['All valves are open','Blood calcium disappeared','Some fast Na⁺ channels remain inactivated','HCN channels became chordae'],
['Барлық қақпақша ашық','Қандағы кальций жоғалды','Жылдам Na⁺ арналарының бір бөлігі инактивацияда қалды','HCN арналары хордаға айналды']],2,[
'Восстановление доступности Na⁺-каналов зависит от мембранного потенциала и времени. Их меньшая доступность снижает скорость фазы 0.',
'Recovery of Na⁺-channel availability depends on voltage and time. Reduced availability lowers phase-0 upstroke velocity.',
'Na⁺ арналарының қалпына келуі кернеу мен уақытқа тәуелді. Қолжетімділік азайса, 0-фазаның көтерілу жылдамдығы төмендейді.']),
c('CV4-08','current-balance',[
'На плато мембранный потенциал почти постоянен. Доказывает ли это отсутствие ионных токов?',
'Membrane voltage is nearly constant during the plateau. Does this prove ionic currents are absent?',
'Платода мембрана кернеуі шамамен тұрақты. Бұл иондық токтар жоқ екенін дәлелдей ме?'],[
['Да: мембрана непроницаема для всего','Да: насосы остановлены','Да: ионы неподвижны','Нет: входящие и выходящие токи могут уравновешиваться'],
['Yes: the membrane is impermeable to everything','Yes: pumps have stopped','Yes: ions are motionless','No: inward and outward currents can balance'],
['Иә: мембрана бәріне өткізбейді','Иә: сорғылар тоқтаған','Иә: иондар қозғалмайды','Жоқ: ішке және сыртқа токтар теңесуі мүмкін']],3,[
'Почти нулевой суммарный ток не означает нулевые отдельные токи. На плато Ca²⁺- и K⁺-токи могут компенсировать друг друга.',
'Near-zero net current does not mean every current is zero. Plateau Ca²⁺ and K⁺ currents can offset one another.',
'Жиынтық токтың нөлге жуық болуы әр ток нөл деген емес. Платода Ca²⁺ және K⁺ токтары бірін-бірі теңестіре алады.']),
c('CV4-09','funny-current',[
'В пейсмекерной клетке зарегистрировали HCN-ток при гиперполяризации. Какой ответ лучше описывает If?',
'A pacemaker cell shows an HCN current during hyperpolarization. Which description best fits If?',
'Пейсмекер жасушада гиперполяризация кезінде HCN тогы тіркелді. If-ті қай сипаттама дұрыс береді?'],[
['Смешанный катионный ток, участвующий в фазе 4','Чистый кальциевый ток фазы 0 желудочка','Работа митрального клапана','Исключительно выходящий хлорный ток'],
['Mixed cation current contributing to phase 4','Pure calcium current of ventricular phase 0','Mitral-valve activity','Exclusively outward chloride current'],
['4-фазаға қатысатын аралас катиондық ток','Қарыншаның 0-фазасындағы таза кальций тогы','Митралдық қақпақша жұмысы','Тек сыртқа хлор тогы']],0,[
'HCN-каналы проводят Na⁺ и K⁺; при диастолических потенциалах суммарный ток способствует деполяризации. If — не единственный механизм автоматии.',
'HCN channels carry Na⁺ and K⁺; the net current supports depolarization at diastolic voltages. If is not the sole automaticity mechanism.',
'HCN арналары Na⁺ және K⁺ өткізеді; диастолалық кернеуде жиынтық ток деполяризацияға көмектеседі. If автоматияның жалғыз механизмі емес.']),
c('CV4-10','voltage-unit-conversion',[
'На записи потенциал покоя −0,09 В. Как правильно представить его в милливольтах?',
'A recording gives resting potential −0.09 V. How should it be expressed in millivolts?',
'Жазбада тыныштық потенциалы −0,09 В. Оны милливольтпен қалай көрсету керек?'],[
['−0,09 мВ','−90 мВ','+90 мВ','−900 мВ'],['−0.09 mV','−90 mV','+90 mV','−900 mV'],['−0,09 мВ','−90 мВ','+90 мВ','−900 мВ']],1,[
'1 В=1000 мВ, поэтому −0,09 В=−90 мВ. Знак отражает потенциал внутри клетки относительно выбранной внешней точки.',
'1 V=1000 mV, so −0.09 V=−90 mV. The sign describes intracellular voltage relative to the external reference.',
'1 В=1000 мВ, сондықтан −0,09 В=−90 мВ. Таңба жасуша ішінің сыртқы нүктеге қатысты потенциалын көрсетеді.']),
c('CV4-11','cell-versus-surface-ecg',[
'Исследователь сопоставляет один внутриклеточный ПД и поверхностный QRS. Почему их нельзя считать одной и той же кривой?',
'A researcher compares one intracellular action potential with surface QRS. Why are these not the same waveform?',
'Зерттеуші бір жасушаішілік ӘП пен беткейлік QRS-ті салыстырады. Неге олар бір қисық емес?'],[
['ЭКГ не связана с электричеством','ПД измеряет только поток крови','ЭКГ суммирует пространственную активность многих клеток','QRS является записью митрального давления'],
['ECG is unrelated to electricity','An action potential measures blood flow only','ECG sums spatial activity of many cells','QRS records mitral pressure'],
['ЭКГ электрлік құбылыс емес','ӘП тек қан ағымын өлшейді','ЭКГ көптеген жасушаның кеңістіктік белсенділігін жинақтайды','QRS митралдық қысымды жазады']],2,[
'Внутриклеточная запись измеряет трансмембранный потенциал одной клетки. ЭКГ регистрирует разности потенциалов между внешними электродами.',
'An intracellular trace measures one cell’s transmembrane voltage. ECG records potential differences between external electrodes.',
'Жасушаішілік жазба бір жасушаның трансмембраналық кернеуін өлшейді. ЭКГ сыртқы электродтар арасындағы потенциал айырмасын тіркейді.']),
c('CV4-12','calcium-trigger-versus-binding',[
'Вход Ca²⁺ через L-каналы сохранён, но RyR2 подавлен. Как изменится кальциевый сигнал сокращения?',
'L-type Ca²⁺ entry persists, but RyR2 is inhibited. What happens to the contractile calcium signal?',
'L арналары арқылы Ca²⁺ кіруі сақталған, бірақ RyR2 тежелген. Жиырылудың кальцийлік сигналы қалай өзгереді?'],[
['Обязательно удвоится','Не зависит от SR','Кальций начинает связывать гемоглобин','Может уменьшиться из-за ослабления выброса из SR'],
['Necessarily doubles','Independent of SR','Calcium starts binding hemoglobin','May fall because SR release is reduced'],
['Міндетті екі еселенеді','SR-ге тәуелсіз','Кальций гемоглобинмен байланысады','SR-ден босау азайғандықтан төмендеуі мүмкін']],3,[
'Триггерный вход Ca²⁺ и усиление сигнала из SR — последовательные этапы CICR. Сохранность первого не гарантирует нормального второго.',
'Trigger Ca²⁺ entry and SR amplification are successive CICR steps. An intact first step does not guarantee a normal second step.',
'Триггерлік Ca²⁺ кіруі мен SR арқылы күшею — CICR-дің дәйекті сатылары. Біріншісінің сақталуы екіншісінің қалыптылығына кепіл емес.']),
c('CV4-13','potassium-gradient-direction',[
'В фазе 3 положительный заряд преимущественно выходит из рабочей клетки через K⁺-каналы. Каков электрический результат?',
'During phase 3, positive charge mainly leaves a working cell through K⁺ channels. What is the electrical result?',
'3-фазада оң заряд жұмыс жасушасынан негізінен K⁺ арналары арқылы шығады. Электрлік нәтиже қандай?'],[
['Реполяризация','Обязательная новая фаза 0','Превращение ПД в пульс','Открытие аорты независимо от давления'],
['Repolarization','An obligatory new phase 0','Conversion of action potential into pulse','Aortic opening independent of pressure'],
['Реполяризация','Міндетті жаңа 0-фаза','ӘП-тің пульске айналуы','Қысымға тәуелсіз аорта ашылуы']],0,[
'Преобладание выходящего положительного тока делает внутреннюю сторону более отрицательной. Это электрический процесс, не непосредственное движение створок.',
'A dominant outward positive current makes the cell interior more negative. This is electrical activity, not direct leaflet movement.',
'Оң зарядтың сыртқа шығуы басым болса, жасуша іші терісірек болады. Бұл жарма қозғалысы емес, электрлік үдеріс.']),
c('CV4-14','slope-versus-duration',[
'Два ПД имеют одинаковую длительность, но разную крутизну фазы 0. Какой вывод следует избегать?',
'Two action potentials have equal duration but different phase-0 slopes. Which conclusion should be avoided?',
'Екі ӘП ұзақтығы тең, бірақ 0-фаза көлбеулігі әртүрлі. Қай қорытындыдан сақтану керек?'],[
['Скорость подъёма может различаться','Одинаковая длительность доказывает одинаковое проведение','Ионные механизмы следует учитывать','Длительность и крутизна — разные параметры'],
['Upstroke velocity can differ','Equal duration proves equal conduction','Ionic mechanisms matter','Duration and slope are different measures'],
['Көтерілу жылдамдығы әртүрлі болуы мүмкін','Тең ұзақтық өткізудің теңдігін дәлелдейді','Иондық механизмдерді ескеру керек','Ұзақтық пен көлбеулік бөлек өлшемдер']],1,[
'Проведение зависит от доступности каналов, межклеточной связи и геометрии ткани. Одна длительность ПД не описывает все электрические свойства.',
'Conduction depends on channel availability, coupling and tissue geometry. Action-potential duration alone does not describe every electrical property.',
'Өткізу арналардың қолжетімділігіне, жасушааралық байланыс пен геометрияға тәуелді. ӘП ұзақтығы барлық электрлік қасиетті сипаттамайды.']),
c('CV4-15','recording-reference',[
'Поменяли местами внутриклеточный и внеклеточный электроды усилителя. Кривая сменила знак. Обязательно ли клетка изменила физиологию?',
'Intracellular and extracellular amplifier inputs are swapped. The trace reverses sign. Must cell physiology have changed?',
'Күшейткіштің жасушаішілік және сыртқы кірістері ауыстырылды. Қисық таңбасы өзгерді. Жасуша физиологиясы міндетті өзгерді ме?'],[
['Да: Na⁺ стал отрицательным','Да: наступила реполяризация всей ткани','Нет: изменилось направление измерения разности потенциалов','Да: клапаны закрылись'],
['Yes: Na⁺ became negative','Yes: all tissue repolarized','No: the voltage-reference direction changed','Yes: valves closed'],
['Иә: Na⁺ теріс болды','Иә: барлық тін реполяризацияланды','Жоқ: потенциал айырмасын өлшеу бағыты өзгерді','Иә: қақпақшалар жабылды']],2,[
'Напряжение — разность двух потенциалов. Перестановка входов меняет знак сигнала без обязательного изменения мембранного процесса.',
'Voltage is a difference between two potentials. Swapping inputs reverses the signal without necessarily changing the membrane process.',
'Кернеу — екі потенциалдың айырмасы. Кірістерді ауыстыру мембраналық үдерісті өзгертпей-ақ сигнал таңбасын өзгертеді.']),
c('CV4-16','calcium-removal-timing',[
'После ПД цитозольный Ca²⁺ остаётся повышенным дольше. Какой механический эффект возможен?',
'Cytosolic Ca²⁺ remains elevated longer after an action potential. Which mechanical effect is possible?',
'ӘП-тен кейін цитозоль Ca²⁺ ұзағырақ жоғары қалды. Қандай механикалық әсер болуы мүмкін?'],[
['Обязательное мгновенное расслабление','Отмена потребности в АТФ','Прямое открытие всех клапанов','Замедление расслабления'],
['Obligatory immediate relaxation','Elimination of ATP demand','Direct opening of all valves','Delayed relaxation'],
['Міндетті лезде босаңсу','АТФ қажеттілігінің жойылуы','Барлық қақпақшаның тікелей ашылуы','Босаңсудың баяулауы']],3,[
'Снижение Ca²⁺ и его отсоединение от тропонина C способствуют расслаблению. Электрическая реполяризация и полное механическое расслабление не совпадают мгновенно.',
'Ca²⁺ decline and dissociation from troponin C support relaxation. Electrical repolarization does not instantly complete mechanical relaxation.',
'Ca²⁺ азаюы және тропонин C-ден ажырауы босаңсуға көмектеседі. Электрлік реполяризация механикалық босаңсуды бірден аяқтамайды.']),
c('CV4-17','simulator-limits',[
'Симулятор показывает одинаковые ПД у всех клеток желудочка. Какое ограничение нужно отметить?',
'A simulator displays identical action potentials in every ventricular cell. Which limitation should be stated?',
'Симулятор қарыншаның барлық жасушасында бірдей ӘП көрсетеді. Қандай шектеуді айту керек?'],[
['Реальная ткань электрически неоднородна','Все клетки всегда полностью одинаковы','ПД не имеет ионной основы','Гетерогенность бывает только в венах'],
['Real tissue is electrically heterogeneous','All cells are always identical','Action potentials have no ionic basis','Heterogeneity exists only in veins'],
['Нақты тін электрлік тұрғыдан әркелкі','Барлық жасуша әрдайым бірдей','ӘП-тің иондық негізі жоқ','Әркелкілік тек веналарда болады']],0,[
'Форма и длительность ПД зависят от типа клетки и условий. Единая кривая полезна для обучения фазам, но не отражает всю пространственную неоднородность.',
'Action-potential shape and duration depend on cell type and conditions. One trace teaches phases but omits spatial heterogeneity.',
'ӘП пішіні мен ұзақтығы жасуша түрі мен жағдайына тәуелді. Бір қисық фазаларды үйретеді, бірақ кеңістіктік әркелкілікті толық бермейді.']),
c('CV4-18','plateau-refractoriness',[
'В виртуальном эксперименте потенциал действия удлинился при сохранённой общей форме. Почему нельзя автоматически считать это полезным усилением сердца?',
'A virtual experiment prolongs the action potential while preserving its general shape. Why is this not automatically beneficial cardiac strengthening?',
'Виртуалды тәжірибеде ӘП жалпы пішіні сақталып, ұзарды. Неге мұны жүректің міндетті пайдалы күшеюі деуге болмайды?'],[
['ПД вообще не связан с Ca²⁺','Меняются реполяризация, рефрактерность и электрическая устойчивость','Длительность прямо равна CO','Удлинение создаёт новые саркомеры'],
['Action potentials are unrelated to Ca²⁺','Repolarization, refractoriness and electrical stability change','Duration directly equals CO','Prolongation creates new sarcomeres'],
['ӘП Ca²⁺-ке қатыссыз','Реполяризация, рефрактерлік және электрлік тұрақтылық өзгереді','Ұзақтық тікелей CO-ға тең','Ұзару жаңа саркомер түзеді']],1,[
'Электрическая длительность не является прямой мерой силы. Изменённая реполяризация может влиять на аритмогенность; результат зависит от механизма и ткани.',
'Electrical duration is not a direct force measure. Altered repolarization can affect arrhythmia susceptibility depending on mechanism and tissue.',
'Электрлік ұзақтық күштің тікелей өлшемі емес. Өзгерген реполяризация механизм мен тінге қарай аритмияға бейімділікке әсер етуі мүмкін.']),
c('CV4-19','isolated-current-design',[
'Для проверки роли K⁺-тока одновременно изменили температуру, Ca²⁺ и K⁺-проводимость. Как улучшить опыт?',
'To test a K⁺ current, temperature, Ca²⁺ and K⁺ conductance are changed simultaneously. How should the experiment be improved?',
'K⁺ тогын тексергенде температура, Ca²⁺ және K⁺ өткізгіштігі бір уақытта өзгертілді. Тәжірибені қалай жақсартуға болады?'],[
['Менять больше параметров','Не регистрировать ПД','Изменять целевой фактор при контроле остальных','Сравнивать только цвет раствора'],
['Change more variables','Do not record action potentials','Vary the target factor while controlling others','Compare solution color only'],
['Көбірек параметр өзгерту','ӘП тіркемеу','Қалғанын бақылап, нысаналы факторды өзгерту','Тек ерітінді түсін салыстыру']],2,[
'Одновременные вмешательства затрудняют причинную интерпретацию. Контроль условий помогает связать изменение ПД с конкретным ионным механизмом.',
'Simultaneous interventions confound causality. Controlled conditions help attribute action-potential changes to a specific ionic mechanism.',
'Бір мезгілдегі әсерлер себепті анықтауды қиындатады. Жағдайларды бақылау ӘП өзгерісін нақты иондық механизммен байланыстырады.']),
c('CV4-20','calcium-versus-potassium-labels',[
'На учебной схеме фазы 0 SA-узла и фазы 0 желудочка подписаны одним «быстрым Na⁺-током». Что исправить?',
'A diagram labels phase 0 in both SA node and ventricle as the same fast Na⁺ current. What needs correction?',
'Сызбада SA түйіні мен қарыншаның 0-фазасы бірдей «жылдам Na⁺ тогы» деп берілген. Нені түзету керек?'],[
['Оба подъёма всегда калиевые','У желудочка нет фазы 0','У SA-узла нет ионов','У центральных SA-клеток подъём преимущественно Ca²⁺-зависим'],
['Both upstrokes are always potassium-mediated','Ventricles have no phase 0','SA cells contain no ions','Central SA-cell upstroke is mainly Ca²⁺-dependent'],
['Екі көтерілу де тек калийлік','Қарыншаның 0-фазасы жоқ','SA жасушасында ион жоқ','Орталық SA жасушаларының көтерілуі негізінен Ca²⁺-тәуелді']],3,[
'Типичные центральные узловые клетки и рабочий желудочковый миокард имеют разные наборы токов. Одинаковый номер фазы не означает одинаковый главный ион.',
'Typical central nodal and working ventricular cells use different current patterns. The same phase number does not imply the same dominant ion.',
'Орталық түйіндік және жұмыс қарыншалық жасушалардың токтары әртүрлі. Фаза нөмірінің бірдейлігі негізгі ион бірдей деген сөз емес.'])
];
