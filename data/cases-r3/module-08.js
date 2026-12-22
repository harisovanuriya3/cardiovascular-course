import {c} from './schema.js';
export default [
c("CV8-01",
"rate-volume-cancellation",
[
 "В модели ЧСС удвоилась, а УО уменьшился вдвое. Как изменился минутный выброс?",
 "In a model, heart rate doubles while stroke volume halves. How does cardiac output change?",
 "Модельде ЖСЖ екі есе артып, соққылық көлем екі есе азайды. Минуттық шығым қалай өзгереді?"
],
[
 [
  "Уменьшился вдвое",
  "Удвоился",
  "Не изменился",
  "Стал нулевым"
 ],
 [
  "Halved",
  "Doubled",
  "Unchanged",
  "Became zero"
 ],
 [
  "Екі есе азайды",
  "Екі есе артты",
  "Өзгермеді",
  "Нөл болды"
 ]
],
2,
[
 "CO=ЧСС×УО. Противоположные относительные изменения компенсируются; одна ЧСС не определяет выброс.",
 "CO=HR×SV. Opposite proportional changes cancel; heart rate alone does not determine output.",
 "CO=ЖСЖ×СК. Қарама-қарсы пропорциялық өзгерістер теңеседі; шығымды тек ЖСЖ анықтамайды."
]),
c("CV8-02",
"same-output-different-pattern",
[
 "У модели A ЧСС 60/мин и УО 100 мл, у B — 100/мин и 60 мл. Какой вывод об их насосной функции обоснован?",
 "Model A has HR 60/min and SV 100 mL; B has 100/min and 60 mL. Which pump-function conclusion is justified?",
 "A моделінде ЖСЖ 60/мин, СК 100 мл; B-де 100/мин және 60 мл. Қандай насос қызметі қорытындысы дұрыс?"
],
[
 [
  "B выбрасывает вдвое больше",
  "CO одинаков, но режимы сокращений различаются",
  "A не имеет диастолы",
  "Одинаковый CO доказывает одинаковую сократимость"
 ],
 [
  "B ejects twice as much",
  "CO is equal, but contraction patterns differ",
  "A has no diastole",
  "Equal CO proves equal contractility"
 ],
 [
  "B екі есе көп айдайды",
  "CO тең, бірақ жиырылу тәртібі бөлек",
  "A-да диастола жоқ",
  "Тең CO тең жиырылғыштықты дәлелдейді"
 ]
],
1,
[
 "Оба произведения дают 6 л/мин. Из равенства CO не следуют одинаковые нагрузки, энергетика или сократимость.",
 "Both products give 6 L/min. Equal CO does not establish equal loading, energy use or contractility.",
 "Екі көбейтінді де 6 л/мин. CO теңдігі жүктеме, энергия шығыны немесе жиырылғыштық теңдігін білдірмейді."
]),
c("CV8-03",
"preload-controlled-comparison",
[
 "После увеличения наполнения вырос УО. Исследователь заявил о доказанной β1-стимуляции. Какой альтернативный механизм нужно учесть?",
 "SV rises after filling increases. A researcher claims β1 stimulation is proven. Which alternative mechanism must be considered?",
 "Толу артқан соң СК өсті. Зерттеуші β1 стимуляция дәлелденді деді. Қандай балама механизм ескеріледі?"
],
[
 [
  "Длина-зависимая активация Франка—Старлинга",
  "Исчезновение постнагрузки всегда",
  "Только повышение Hb",
  "Создание новых клапанов"
 ],
 [
  "Frank–Starling length-dependent activation",
  "Afterload always disappeared",
  "Higher Hb alone",
  "Formation of new valves"
 ],
 [
  "Франк—Старлинг ұзындыққа тәуелді белсенуі",
  "Кейінгі жүктеме әрдайым жойылды",
  "Тек Hb өсуі",
  "Жаңа қақпақшалар түзілуі"
 ]
],
0,
[
 "Повышение преднагрузки может увеличить УО без самостоятельного изменения инотропии. Для различения механизмов нужны контролируемые условия.",
 "Higher preload can raise SV without an independent inotropic change. Controlled loading is needed to distinguish mechanisms.",
 "Алдыңғы жүктеме СК-ні дербес инотроптық өзгеріссіз арттыра алады. Механизмдерді ажыратуға бақыланатын жүктеме қажет."
]),
c("CV8-04",
"acute-afterload-esv",
[
 "На первом ударе после повышения аортального давления КДО прежний, изгнание уменьшилось. Что произойдёт с КСО?",
 "On the first beat after aortic pressure rises, EDV is unchanged and ejection decreases. What happens to ESV?",
 "Аорта қысымы артқаннан кейінгі алғашқы соққыда СДК өзгермей, айдау азайды. ССК қалай өзгереді?"
],
[
 [
  "Обязательно снизится",
  "Станет равным ЧСС",
  "Увеличится",
  "Не связан с изгнанием"
 ],
 [
  "Must decrease",
  "Equals heart rate",
  "Increases",
  "Unrelated to ejection"
 ],
 [
  "Міндетті азаяды",
  "ЖСЖ-ға тең",
  "Артады",
  "Айдауға қатыссыз"
 ]
],
2,
[
 "При УО=КДО−КСО меньший УО при том же КДО означает больший КСО. Это немедленный ответ, а не описание всей последующей адаптации.",
 "Since SV=EDV−ESV, lower SV at fixed EDV means greater ESV. This is the immediate response, not the entire later adaptation.",
 "СК=СДК−ССК болғандықтан, тұрақты СДК-де кіші СК үлкен ССК деген сөз. Бұл кейінгі толық бейімделу емес, бастапқы жауап."
]),
c("CV8-05",
"inotropy-matched-load",
[
 "При одинаковых исходной длине и постнагрузке после вмешательства миокард развивает больше силы. Какое свойство изменилось вероятнее?",
 "At matched initial length and afterload, myocardium develops more force after an intervention. Which property most likely changed?",
 "Бастапқы ұзындық пен кейінгі жүктеме бірдей кезде әсерден соң миокард күштірек жиырылады. Қай қасиет өзгеруі ықтимал?"
],
[
 [
  "Классификация артерий",
  "Только площадь поверхности тела",
  "Только объём вен",
  "Инотропное состояние"
 ],
 [
  "Artery classification",
  "Body surface area alone",
  "Venous volume alone",
  "Inotropic state"
 ],
 [
  "Артерия жіктелуі",
  "Тек дене беті ауданы",
  "Тек веналық көлем",
  "Инотроптық күй"
 ]
],
3,
[
 "Сопоставимые условия нагрузки помогают выделить изменение сократимости. В целом организме наблюдаемая сила зависит от нескольких взаимосвязанных факторов.",
 "Matched loading helps isolate contractility changes. In the intact body, observed force depends on interacting factors.",
 "Ұқсас жүктеме жиырылғыштық өзгерісін бөлуге көмектеседі. Тұтас ағзада күш өзара байланысты бірнеше факторға тәуелді."
]),
c("CV8-06",
"regurgitation-method-disagreement",
[
 "Объёмная ЭхоКГ даёт УО 90 мл, прямой поток LVOT — 60 мл. Что прежде учесть, кроме погрешности методов?",
 "Volumetric echo gives SV 90 mL while forward LVOT flow gives 60 mL. Besides measurement error, what should be considered?",
 "Көлемдік ЭхоКГ СК 90 мл, ал LVOT арқылы алға ағын 60 мл көрсетті. Әдіс қатесінен басқа нені ескереді?"
],
[
 [
  "Потоки всегда обязаны совпадать при любой патологии",
  "LVOT измеряет только электричество",
  "УО не измеряется в мл",
  "Общий и эффективный прямой объёмы могут различаться"
 ],
 [
  "Flows must agree in every disorder",
  "LVOT measures electricity only",
  "SV is not measured in mL",
  "Total and effective forward volumes may differ"
 ],
 [
  "Кез келген патологияда ағындар тең болуы міндетті",
  "LVOT тек электрді өлшейді",
  "СК мл-мен өлшенбейді",
  "Жалпы және тиімді алға көлемдер өзгеше болуы мүмкін"
 ]
],
3,
[
 "Например, при митральной регургитации часть уменьшения объёма ЛЖ приходится на обратный выброс в предсердие, не на поток через LVOT. Нужно проверить методику и клапанную гемодинамику; одно расхождение не устанавливает диагноз.",
 "For example, in mitral regurgitation some LV volume loss is backward ejection into the atrium rather than flow through the LVOT. Technique and valve hemodynamics require assessment; the discrepancy alone is not diagnostic.",
 "Мысалы, митралдық регургитацияда сол қарынша көлемінің азаюының бір бөлігі LVOT ағынына емес, жүрекшеге кері айдалуға тиесілі. Әдістеме мен қақпақша гемодинамикасын тексеру қажет; айырманың өзі диагноз қоймайды."
]),
c("CV8-07",
"fick-flow-units",
[
 "VO₂=240 мл/мин, артериовенозная разность O₂=40 мл/л. По принципу Фика какой CO соответствует устойчивому состоянию?",
 "VO₂=240 mL/min and arteriovenous O₂ difference=40 mL/L. What steady-state CO follows from the Fick principle?",
 "VO₂=240 мл/мин, O₂ артерия-вена айырмасы 40 мл/л. Фик принципімен тұрақты күйдегі CO қандай?"
],
[
 [
  "0,6 л/мин",
  "9,6 л/мин",
  "6 л/мин",
  "600 л/мин"
 ],
 [
  "0.6 L/min",
  "9.6 L/min",
  "6 L/min",
  "600 L/min"
 ],
 [
  "0,6 л/мин",
  "9,6 л/мин",
  "6 л/мин",
  "600 л/мин"
 ]
],
2,
[
 "CO=VO₂/(CaO₂−CvO₂)=240/40=6 л/мин. Для достоверной оценки важны корректные измерения содержания и соответствие устойчивому состоянию.",
 "CO=VO₂/(CaO₂−CvO₂)=240/40=6 L/min. Reliable estimates require correct content measurements and appropriate steady-state conditions.",
 "CO=VO₂/(CaO₂−CvO₂)=240/40=6 л/мин. Сенімді бағаға мөлшердің дұрыс өлшемдері мен тұрақты күй шарты қажет."
]),
c("CV8-08",
"doppler-volume-flow",
[
 "Площадь LVOT 3 см², VTI 20 см за удар. ЧСС 80/мин. Какой CO получается при этих учебных данных?",
 "LVOT area is 3 cm² and VTI 20 cm per beat. HR is 80/min. What CO follows from these teaching data?",
 "LVOT ауданы 3 см², бір соққыдағы VTI 20 см. ЖСЖ 80/мин. Оқу деректері бойынша CO қандай?"
],
[
 [
  "60 л/мин",
  "4,8 л/мин",
  "480 л/мин",
  "1,2 л/мин"
 ],
 [
  "60 L/min",
  "4.8 L/min",
  "480 L/min",
  "1.2 L/min"
 ],
 [
  "60 л/мин",
  "4,8 л/мин",
  "480 л/мин",
  "1,2 л/мин"
 ]
],
1,
[
 "Площадь×VTI=60 см³=60 мл за удар; 60×80/1000=4,8 л/мин. VTI — интеграл скорости по времени, а не сама скорость.",
 "Area×VTI=60 cm³=60 mL per beat; 60×80/1000=4.8 L/min. VTI is a velocity–time integral, not velocity itself.",
 "Аудан×VTI=60 см³=60 мл/соққы; 60×80/1000=4,8 л/мин. VTI — жылдамдықтың уақыттық интегралы, жылдамдықтың өзі емес."
]),
c("CV8-09",
"extreme-rate-filling-limit",
[
 "При ЧСС 75/мин УО 80 мл, при 150/мин — 20 мл. Почему второй CO меньше несмотря на тахикардию?",
 "SV is 80 mL at HR 75/min but 20 mL at 150/min. Why is the second CO lower despite tachycardia?",
 "ЖСЖ 75/мин-де СК 80 мл, 150/мин-де 20 мл. Тахикардияға қарамастан екінші CO неге төмен?"
],
[
 [
  "Падение УО перевешивает учащение: 6 против 3 л/мин",
  "CO всегда равен ЧСС",
  "Оба CO равны 150 л/мин",
  "УО не входит в формулу"
 ],
 [
  "SV reduction outweighs rate rise: 6 versus 3 L/min",
  "CO always equals HR",
  "Both CO values are 150 L/min",
  "SV is absent from the equation"
 ],
 [
  "СК азаюы жиілік өсуінен басым: 6 және 3 л/мин",
  "CO әрдайым ЖСЖ-ға тең",
  "Екі CO да 150 л/мин",
  "СК теңдеуге кірмейді"
 ]
],
0,
[
 "CO=75×80/1000=6 и 150×20/1000=3. Короткая диастола может ограничивать наполнение; данные сами по себе не определяют клиническую причину.",
 "CO values are 6 and 3 L/min. Short diastole may restrict filling; these data alone do not identify a clinical cause.",
 "CO мәндері 6 және 3 л/мин. Қысқа диастола толуды шектеуі мүмкін; деректердің өзі клиникалық себепті анықтамайды."
]),
c("CV8-10",
"closed-loop-conservation",
[
 "Модель заявляет: CO постоянно 6 л/мин, венозный возврат постоянно 4 л/мин, объём нигде не меняется. Что неверно?",
 "A model claims sustained CO 6 L/min, venous return 4 L/min and no volume change anywhere. What is inconsistent?",
 "Модельде CO тұрақты 6 л/мин, веналық қайту 4 л/мин және еш жерде көлем өзгермейді делінген. Қандай сәйкессіздік бар?"
],
[
 [
  "Литры нельзя использовать",
  "Оба потока обязаны стать нулём",
  "Нарушен баланс объёма замкнутой системы",
  "Потоки должны складываться в новый CO"
 ],
 [
  "Liters cannot be used",
  "Both flows must become zero",
  "Closed-system volume balance is violated",
  "Both flows must be added to create CO"
 ],
 [
  "Литр қолдануға болмайды",
  "Екі ағын нөлге түсуі тиіс",
  "Тұйық жүйенің көлем теңгерімі бұзылған",
  "Екі ағын қосылып жаңа CO береді"
 ]
],
2,
[
 "Устойчивое различие притока и оттока требует накопления или потери объёма. Средние CO и венозный возврат в устойчивом состоянии равны.",
 "A sustained inflow–outflow difference requires accumulation or loss. Mean CO and venous return are equal in steady state.",
 "Тұрақты келу–кету айырмасы көлем жиналуын не жоғалуын талап етеді. Тұрақты күйде орташа CO мен веналық қайту тең."
]),
c("CV8-11",
"external-stroke-work",
[
 "Прямоугольная оценка: среднее давление изгнания 100 мм рт. ст., УО 70 мл. Если 1 мм рт. ст.·мл≈0,000133 Дж, какова работа?",
 "For a rectangular estimate, mean ejection pressure is 100 mmHg and SV 70 mL. With 1 mmHg·mL≈0.000133 J, what is the work?",
 "Тікбұрышты бағалауда орташа айдау қысымы 100 мм сын. бағ., СК 70 мл. 1 мм сын. бағ.·мл≈0,000133 Дж болса, жұмыс қандай?"
],
[
 [
  "93 Дж",
  "Около 0,93 Дж",
  "0,093 Дж",
  "7000 Дж"
 ],
 [
  "93 J",
  "About 0.93 J",
  "0.093 J",
  "7000 J"
 ],
 [
  "93 Дж",
  "Шамамен 0,93 Дж",
  "0,093 Дж",
  "7000 Дж"
 ]
],
1,
[
 "100×70×0,000133≈0,93 Дж. Это внешняя механическая оценка, не полный расход метаболической энергии сердца.",
 "100×70×0.000133≈0.93 J. This estimates external mechanical work, not total cardiac metabolic energy use.",
 "100×70×0,000133≈0,93 Дж. Бұл жүректің толық метаболикалық энергиясы емес, сыртқы механикалық жұмыс бағасы."
]),
c("CV8-12",
"filling-pressure-versus-volume",
[
 "У двух камер одинаковое конечнодиастолическое давление, но разная податливость. Обязательно ли одинаков их КДО?",
 "Two chambers have equal end-diastolic pressure but different compliance. Must their EDV be identical?",
 "Екі камерада соңғы диастолалық қысым тең, созылғыштық әртүрлі. СДК міндетті бірдей ме?"
],
[
 [
  "Да: давление равно объёму",
  "Да: давление всегда задаёт фиксированный объём",
  "Да: податливость не влияет",
  "Нет: давление–объёмные отношения различаются"
 ],
 [
  "Yes: pressure equals volume",
  "Yes: pressure fixes one universal volume",
  "Yes: compliance has no role",
  "No: pressure–volume relations differ"
 ],
 [
  "Иә: қысым көлемге тең",
  "Иә: қысым бір әмбебап көлем береді",
  "Иә: созылғыштық әсер етпейді",
  "Жоқ: қысым–көлем қатынастары бөлек"
 ]
],
3,
[
 "Одинаковое давление может соответствовать разным объёмам и растяжению. Преднагрузку нельзя отождествлять с одной цифрой давления без механического контекста.",
 "Equal pressure can correspond to different volume and stretch. Preload cannot be equated with one pressure value without mechanical context.",
 "Тең қысымға әртүрлі көлем мен керілу сәйкес болуы мүмкін. Алдыңғы жүктемені механикалық жағдайсыз бір қысым санына теңестіруге болмайды."
]),
c("CV8-13",
"ef-load-confounding",
[
 "После роста постнагрузки ФВ снизилась. Почему это само по себе не доказывает первичное повреждение сократительных белков?",
 "EF falls after afterload increases. Why does this alone not prove primary damage to contractile proteins?",
 "Кейінгі жүктеме артқанда айдау фракциясы төмендеді. Неге бұл жиырылғыш ақуыздардың бастапқы зақымын өзі дәлелдемейді?"
],
[
 [
  "ФВ зависит и от условий нагрузки",
  "ФВ не связана с объёмами",
  "Постнагрузка всегда повышает ФВ",
  "ЭхоКГ измеряет только нервы"
 ],
 [
  "EF also depends on loading conditions",
  "EF is unrelated to volumes",
  "Afterload always raises EF",
  "Echo measures nerves only"
 ],
 [
  "Фракция жүктеме жағдайларына да тәуелді",
  "Фракция көлемдерге қатыссыз",
  "Кейінгі жүктеме фракцияны әрдайым көтереді",
  "ЭхоКГ тек жүйкені өлшейді"
 ]
],
0,
[
 "Меньшее изгнание против большей нагрузки может снижать ФВ при сохранённом инотропном состоянии. Нужна интегральная оценка, а не вывод по одному отношению.",
 "Reduced ejection against greater load can lower EF with preserved inotropy. Integrated assessment is needed, not inference from one ratio.",
 "Үлкен жүктемеге қарсы аз айдау инотропия сақталғанда да фракцияны төмендетуі мүмкін. Бір қатынас емес, кешенді бағалау қажет."
]),
c("CV8-14",
"maintained-map-low-flow",
[
 "Pra=5. У A CO=5 и TPR=18, у B CO=2,5 и TPR=36 в согласованных единицах. Что показывает MAP=Pra+CO×TPR?",
 "Pra=5. Model A has CO=5 and TPR=18; B has CO=2.5 and TPR=36 in consistent units. What follows from MAP=Pra+CO×TPR?",
 "Pra=5. A-да CO=5 және TPR=18; B-де CO=2,5 және TPR=36, бірліктері сәйкес. MAP=Pra+CO×TPR нені көрсетеді?"
],
[
 [
  "У B MAP всегда вдвое выше",
  "Одинаковый MAP доказывает одинаковую доставку O₂",
  "Одинаковый MAP 95 не означает одинаковый CO",
  "Pra нужно умножить на TPR отдельно"
 ],
 [
  "B always has double MAP",
  "Equal MAP proves equal O₂ delivery",
  "Equal MAP 95 does not imply equal CO",
  "Pra must separately multiply TPR"
 ],
 [
  "B MAP міндетті екі есе жоғары",
  "Тең MAP тең O₂ жеткізілуін дәлелдейді",
  "Бірдей MAP 95 бірдей CO деген емес",
  "Pra TPR-ге бөлек көбейтіледі"
 ]
],
2,
[
 "Оба расчёта: 5+90=95 мм рт. ст. При одинаковом содержании O₂ меньший CO снижает глобальную доставку, несмотря на сохранённое давление.",
 "Both give 5+90=95 mmHg. At equal O₂ content, lower CO reduces global delivery despite preserved pressure.",
 "Екеуі де 5+90=95 мм сын. бағ. O₂ мөлшері тең болса, қысым сақталғанымен төмен CO жалпы жеткізуді азайтады."
]),
c("CV8-15",
"compensatory-flow-versus-treatment",
[
 "В учебной модели содержание O₂ уменьшилось вдвое. Какой CO математически нужен для сохранения прежней DO₂, если остальные условия допускают?",
 "O₂ content halves in a teaching model. What CO is mathematically required to preserve prior DO₂ if other conditions permit?",
 "Оқу моделінде O₂ мөлшері екі есе азайды. Басқа жағдайлар мүмкіндік берсе, бұрынғы DO₂-ні сақтау үшін математикалық қандай CO керек?"
],
[
 [
  "Вдвое больший",
  "Тот же при любой ситуации",
  "Вдвое меньший",
  "Нулевой"
 ],
 [
  "Twice as large",
  "Always unchanged",
  "Half as large",
  "Zero"
 ],
 [
  "Екі есе көп",
  "Кез келген жағдайда өзгермейтін",
  "Екі есе аз",
  "Нөл"
 ]
],
0,
[
 "DO₂ (мл O₂/мин)=CO (л/мин)×CaO₂ (мл O₂/дл)×10. Обратная пропорция — расчётное условие, не утверждение о доступном резерве или способе лечения.",
 "DO₂ (mL O₂/min)=CO (L/min)×CaO₂ (mL O₂/dL)×10. The inverse proportion is a calculation, not a claim of available reserve or a treatment method.",
 "DO₂ (мл O₂/мин)=CO (л/мин)×CaO₂ (мл O₂/дл)×10. Кері пропорция — есептік шарт, қолжетімді қор немесе ем тәсілі туралы тұжырым емес."
]),
c("CV8-16",
"normal-ecg-low-output",
[
 "Условная ЭКГ выглядит обычно, но измеренный CO снижен. Почему нормальный электрический рисунок не опровергает измерение потока?",
 "A model ECG looks ordinary but measured CO is reduced. Why does the electrical trace not refute the flow measurement?",
 "Шартты ЭКГ әдеттегіге ұқсайды, бірақ өлшенген CO төмен. Неге электрлік сурет ағын өлшемін жоққа шығармайды?"
],
[
 [
  "ЭКГ прямо измеряет все объёмы",
  "Поток существует только при изменённом QRS",
  "Нормальная ЭКГ гарантирует любой CO",
  "Электрическая активация не является прямой мерой УО"
 ],
 [
  "ECG directly measures all volumes",
  "Flow exists only with abnormal QRS",
  "A normal ECG guarantees any CO",
  "Electrical activation does not directly measure SV"
 ],
 [
  "ЭКГ барлық көлемді тікелей өлшейді",
  "Ағын тек өзгерген QRS-те бар",
  "Қалыпты ЭКГ кез келген CO-ға кепіл",
  "Электрлік белсену СК-нің тікелей өлшемі емес"
 ]
],
3,
[
 "Насосная функция зависит от наполнения, нагрузки, сократимости и клапанов. Для объёмов и потока нужны соответствующие методы и контроль качества.",
 "Pump function depends on filling, load, contractility and valves. Volumes and flow require appropriate methods and quality checks.",
 "Насос қызметі толуға, жүктемеге, жиырылғыштық пен қақпақшаға тәуелді. Көлем мен ағынға тиісті әдістер және сапа тексеруі қажет."
]),
c("CV8-17",
"inverse-stroke-volume",
[
 "Аппарат сообщил CO=4,8 л/мин и регулярную ЧСС 120/мин. Какой УО следует из этих двух значений?",
 "A device reports CO=4.8 L/min and regular HR 120/min. What SV follows from these values?",
 "Құрылғы CO=4,8 л/мин және тұрақты ЖСЖ 120/мин көрсетті. Осы мәндерден СК қандай болады?"
],
[
 [
  "400 мл",
  "40 мл",
  "0,04 мл",
  "120 мл"
 ],
 [
  "400 mL",
  "40 mL",
  "0.04 mL",
  "120 mL"
 ],
 [
  "400 мл",
  "40 мл",
  "0,04 мл",
  "120 мл"
 ]
],
1,
[
 "4,8 л/мин=4800 мл/мин; 4800/120=40 мл/удар. Этот расчёт проверяет согласованность единиц, а не устанавливает причину изменения.",
 "4.8 L/min=4800 mL/min; 4800/120=40 mL/beat. This checks unit consistency rather than establishing a cause.",
 "4,8 л/мин=4800 мл/мин; 4800/120=40 мл/соққы. Есеп бірліктер сәйкестігін тексереді, өзгеріс себебін анықтамайды."
]),
c("CV8-18",
"measurement-unit-disagreement",
[
 "Один отчёт даёт 5000 мл/мин, другой 5 л/мин при тех же условиях. С чего начать оценку расхождения?",
 "One report gives 5000 mL/min, another 5 L/min under the same conditions. What is the first step in assessing disagreement?",
 "Бір есепте 5000 мл/мин, екіншісінде сол жағдайда 5 л/мин берілген. Айырманы бағалауды неден бастайды?"
],
[
 [
  "Объявить пятикратное изменение",
  "Перевести единицы: значения совпадают",
  "Удалить оба измерения",
  "Сложить их в 5005 л/мин"
 ],
 [
  "Declare a fivefold change",
  "Convert units: the values agree",
  "Discard both measurements",
  "Add them to obtain 5005 L/min"
 ],
 [
  "Бес есе өзгеріс жариялау",
  "Бірліктерді ауыстыру: мәндер тең",
  "Екі өлшемді де жою",
  "5005 л/мин деп қосу"
 ]
],
1,
[
 "1000 мл=1 л. Единицы, усреднение и условия измерения проверяют до физиологического объяснения предполагаемого изменения.",
 "1000 mL=1 L. Units, averaging and measurement conditions should be checked before physiological explanations of an apparent change.",
 "1000 мл=1 л. Болжамды өзгерісті физиологиялық түсіндіруден бұрын бірліктер, орташалау және өлшеу жағдайы тексеріледі."
]),
c("CV8-19",
"irregular-beat-averaging",
[
 "При нерегулярном ритме УО существенно меняется от удара к удару. Почему один выбранный удар не обязательно описывает минутный поток?",
 "In an irregular rhythm SV varies considerably between beats. Why may one selected beat not represent minute flow?",
 "Тұрақсыз ырғақта СК соққыдан соққыға қатты өзгереді. Неге бір таңдалған соққы минуттық ағынды сипаттамауы мүмкін?"
],
[
 [
  "Поток не имеет среднего",
  "УО одинаков по определению",
  "Любой максимальный удар равен среднему",
  "Нужно учитывать последовательность и длительность наблюдения"
 ],
 [
  "Flow has no average",
  "SV is identical by definition",
  "Any largest beat equals the average",
  "Beat sequence and observation duration matter"
 ],
 [
  "Ағынның орташа мәні жоқ",
  "СК анықтама бойынша бірдей",
  "Ең үлкен соққы орташаға тең",
  "Соққы реті мен бақылау ұзақтығын ескеру керек"
 ]
],
3,
[
 "Средний CO связан с суммой выброшенных объёмов за время. Неравные интервалы и наполнение делают произвольный единичный удар непредставительным.",
 "Mean CO reflects total ejected volume over time. Unequal intervals and filling can make an arbitrary single beat unrepresentative.",
 "Орташа CO уақыт ішіндегі жалпы айдалған көлемге байланысты. Әртүрлі аралық пен толу кездейсоқ бір соққыны өкілдіксіз етеді."
]),
c("CV8-20",
"independent-controls-limits",
[
 "Калькулятор позволяет независимо менять ЧСС и УО. Что нельзя заключить из заданной комбинации без дополнительной модели?",
 "A calculator allows HR and SV to vary independently. What cannot be inferred from one input combination without an additional model?",
 "Калькулятор ЖСЖ мен СК-ні тәуелсіз өзгертеді. Қосымша модельсіз бір үйлесімнен нені қорытындылауға болмайды?"
],
[
 [
  "Реализуемость и безопасность такой реакции у конкретного человека",
  "Арифметический CO",
  "Перевод мл в литры",
  "Их произведение в согласованных единицах"
 ],
 [
  "Feasibility and safety of that response in an individual",
  "Arithmetic CO",
  "Conversion of mL to liters",
  "Their product in consistent units"
 ],
 [
  "Осы жауаптың жеке адамда іске асуы мен қауіпсіздігін",
  "Арифметикалық CO-ны",
  "Мл-ді литрге ауыстыруды",
  "Сәйкес бірліктегі көбейтіндіні"
 ]
],
0,
[
 "Арифметическое тождество не моделирует венозный возврат, автономную регуляцию и ограничения наполнения. Оно не является нагрузочной пробой пациента.",
 "An arithmetic identity does not model venous return, autonomic regulation or filling limits. It is not an individual exercise test.",
 "Арифметикалық теңдік веналық қайтуды, автономдық реттелу мен толу шегін модельдемейді. Бұл жеке адамның жүктемелік сынағы емес."
])
];
