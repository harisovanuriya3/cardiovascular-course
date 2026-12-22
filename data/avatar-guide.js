// Original cardiovascular guidance; not a translation of the complete Russian textbook.
export const topics=[
["кровообращение, градиент давления и сердечный выброс","circulation, pressure gradients and cardiac output","қанайналым, қысым айырмасы және жүректің минуттық көлемі"],
["камеры сердца, клапаны и направление кровотока","heart chambers, valves and blood flow direction","жүрек қуыстары, қақпақшалар және қан ағымының бағыты"],
["возбудимость, сократимость и рефрактерность миокарда","myocardial excitability, contractility and refractoriness","миокардтың қозғыштығы, жиырылғыштығы және рефрактерлігі"],
["ионные токи и потенциалы действия кардиомиоцитов","ionic currents and cardiomyocyte action potentials","иондық токтар және кардиомиоциттердің әрекет потенциалдары"],
["автоматия и последовательность проведения возбуждения","pacemaker activity and cardiac conduction","жүрек автоматиясы және қозудың өткізілуі"],
["кальциевый цикл и сопряжение возбуждения с сокращением","the calcium cycle and excitation–contraction coupling","кальций айналымы және қозу мен жиырылудың байланысы"],
["фазы сердечного цикла, клапаны, давление и объём","cardiac cycle phases, valves, pressure and volume","жүрек циклінің фазалары, қақпақшалар, қысым және көлем"],
["ударный и минутный объёмы, фракция выброса","stroke volume, cardiac output and ejection fraction","соққылық және минуттық көлемдер, айдау фракциясы"],
["зубцы, интервалы и отведения ЭКГ","ECG waves, intervals and leads","ЭКГ тісшелері, аралықтары және тіркемелері"],
["тоны сердца и механические события","heart sounds and mechanical events","жүрек тондары және механикалық құбылыстар"],
["эхокардиография и допплеровские измерения","echocardiography and Doppler measurements","эхокардиография және Допплер өлшемдері"],
["функциональные типы сосудов и их сопротивление","functional vessel types and vascular resistance","тамырлардың қызметтік түрлері және кедергісі"],
["давление, поток и сопротивление сосудов","pressure, flow and vascular resistance","қысым, ағын және тамырлық кедергі"],
["артериальное и пульсовое давление","arterial blood pressure and pulse pressure","артериялық және пульстік қысым"],
["капиллярный обмен, гликокаликс и лимфоотток","capillary exchange, glycocalyx and lymphatic drainage","капиллярлық алмасу, гликокаликс және лимфа ағысы"],
["венозный возврат и мышечная помпа","venous return and the skeletal muscle pump","веналық қайтарым және бұлшықет сорғысы"],
["механизм Франка — Старлинга и регуляция сердца","the Frank–Starling mechanism and cardiac regulation","Франк — Старлинг механизмі және жүрек қызметінің реттелуі"],
["автономная нервная система и барорефлекс","autonomic control and the baroreflex","вегетативтік жүйке жүйесі және барорефлекс"],
["сосудистый тонус и эндотелиальные медиаторы","vascular tone and endothelial mediators","тамыр тонусы және эндотелий медиаторлары"],
["нервная и почечная регуляция артериального давления","neural and renal regulation of blood pressure","артериялық қысымның жүйкелік және бүйректік реттелуі"],
["коронарный кровоток и потребность миокарда в кислороде","coronary flow and myocardial oxygen demand","коронарлық қан ағымы және миокардтың оттегіге қажеттілігі"],
["мозговая и почечная ауторегуляция","cerebral and renal autoregulation","ми және бүйрек қанайналымының аутореттелуі"],
["лёгочное, печёночное и кожное кровообращение","pulmonary, hepatic and cutaneous circulation","өкпелік, бауырлық және терілік қанайналым"],
["адаптация к нагрузке, ортостазу и температуре","adaptation to exercise, standing and temperature","дене жүктемесіне, ортостазға және температураға бейімделу"],
["интеграция сердечного выброса, давления и доставки кислорода","integration of cardiac output, blood pressure and oxygen delivery","жүректің минуттық көлемі, қысым және оттегі жеткізілуінің байланысы"]
];
const sections=[
["Сформулируйте учебные цели и отметьте, какие механизмы необходимо объяснить.","Review the objectives and identify the mechanisms you need to explain.","Оқу мақсаттарын қарап, түсіндіруге тиісті механизмдерді анықтаңыз."],
["Ответьте на вопросы самостоятельно, прежде чем раскрыть подсказки.","Answer independently before revealing the hints.","Көмекші жауаптарды ашпас бұрын өзіңіз жауап беріңіз."],
["Изучите причинно-следственные связи, сопоставьте их с рисунками и формулами.","Study the mechanisms and relate them to the figures and equations.","Механизмдерді зерттеп, оларды суреттермен және формулалармен салыстырыңыз."],
["Повторите ключевые понятия и попробуйте изложить их своими словами.","Review the key ideas and explain them in your own words.","Негізгі ұғымдарды қайталап, өз сөзіңізбен түсіндіріңіз."],
["Примените физиологические закономерности к учебной клинической ситуации.","Apply physiological principles to the educational clinical scenario.","Физиологиялық заңдылықтарды оқу клиникалық жағдайында қолданыңыз."],
["Проследите схему и объясните, что изменяется при выборе нового параметра.","Follow the diagram and explain how changing a parameter changes the result.","Сызбаны қарап, параметр өзгергенде нәтиже қалай өзгеретінін түсіндіріңіз."],
["Решите задания, обязательно записывая формулы, единицы измерения и выводы.","Solve the tasks, including formulas, units and conclusions.","Есептерді формулаларымен, өлшем бірліктерімен және қорытындысымен шешіңіз."],
["Выберите наиболее обоснованный ответ и объясните физиологический механизм.","Choose the best-supported answer and explain the physiological mechanism.","Ең негізді жауапты таңдап, физиологиялық механизмді түсіндіріңіз."],
["Выполните тест без подсказок и после завершения разберите ошибки.","Complete the test without hints, then review your mistakes.","Тесті көмексіз орындап, аяқтаған соң қателеріңізді талдаңыз."],
["Проверьте себя, дав устный ответ до открытия объяснения.","Check your understanding by answering aloud before opening the explanation.","Түсіндірмені ашпас бұрын ауызша жауап беріп, өзіңізді тексеріңіз."],
["Рассмотрите учебного виртуального пациента. Следуйте этапам и обоснуйте решения; это не диагностика.","Review the simulated patient. Reason through each stage; this is not a clinical diagnosis.","Оқу виртуалды пациентін қарастырыңыз. Әр кезеңді негіздеңіз; бұл диагноз қою емес."],
["Сначала предскажите результат, затем измените один параметр и объясните наблюдение. Модель учебная.","Predict the outcome, change one parameter, and explain the observation. This is a teaching model.","Алдымен нәтижені болжаңыз, кейін бір параметрді өзгертіп, бақылауды түсіндіріңіз. Бұл оқу моделі."],
["Просмотрите иллюстрации и научные материалы, связывая их с теорией.","Explore the illustrations and scientific resources and relate them to the theory.","Көрнекі және ғылыми материалдарды теориямен байланыстырыңыз."],
["Повторите термины и попробуйте дать каждому определение.","Review the terms and try defining each one.","Терминдерді қайталап, әрқайсысына анықтама беріңіз."],
["Нарисуйте свою схему связей и подпишите основные физиологические величины.","Draw your own diagram and label the key physiological variables.","Байланыстардың сызбасын салып, негізгі физиологиялық шамаларды белгілеңіз."],
["Оцените свой прогресс по учебным целям и вернитесь к трудным вопросам.","Assess your progress against the objectives and revisit difficult points.","Оқу мақсаттарына сай ілгерілеуіңізді бағалап, қиын сұрақтарға оралыңыз."],
["Сопоставьте выводы с указанными научными источниками.","Compare your conclusions with the listed scientific sources.","Қорытындыларыңызды көрсетілген ғылыми дереккөздермен салыстырыңыз."]
];
export const welcome=[
"Здравствуйте, уважаемые студенты! Добро пожаловать в электронный учебник по физиологии сердечно-сосудистой системы. Мы изучим работу сердца, кровеносных сосудов и механизмы регуляции кровообращения. В каждом модуле изучайте теорию, решайте задачи, проводите виртуальные эксперименты и проверяйте свои знания. Желаю вам успехов в освоении нормальной физиологии!",
"Dear students, welcome to this interactive textbook of cardiovascular physiology. We will explore how the heart and blood vessels work and how circulation is regulated. Study the theory, solve problems, perform virtual experiments and check your understanding in each module. I wish you every success in studying human physiology!",
"Құрметті студенттер, жүрек-қантамыр жүйесінің физиологиясы бойынша интерактивті оқулығымызға қош келдіңіздер! Біз жүректің, қан тамырларының қызметін және қанайналымның реттелу механизмдерін зерттейміз. Әр модульде теорияны оқып, есептер шығарып, виртуалды тәжірибелер орындап, біліміңізді тексеріңіз. Қалыпты физиологияны меңгеруде сәттілік тілеймін!"
];
export function guide(m,s){if(!m)return welcome;return topics[m-1].map((topic,i)=>[ "В этом модуле изучаем "+topic+". ", "In this module we study "+topic+". ", "Бұл модульде "+topic+" тақырыбын зерттейміз. "][i]+sections[s-1][i]);}
