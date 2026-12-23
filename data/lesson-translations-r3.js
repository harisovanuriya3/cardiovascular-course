import translated13 from './lesson-translations-module-13.js';
import translated15 from './lesson-translations-module-15.js';
import translated9 from './lesson-translations-module-09.js';
import translated11 from './lesson-translations-module-11.js';
// Complete EN/KZ versions of objectives, theory and summary for modules 7–9, 11, 13 and 15.
// RU remains the preserved source supplied by completeModule.
export const lessonTranslations={
7:{
EN:{
objectives:['List the phases of the cardiac cycle and the associated valve events.','Relate changes in pressure, volume and heart sounds to the ECG.','Calculate stroke volume and ejection fraction.','Explain how heart rate affects diastolic filling.','Predict changes in filling and ejection when loading conditions change.'],
theory:[
{h:'1. Phases of the cardiac cycle',p:'The cardiac cycle consists of sequential changes in pressure, ventricular volume, blood flow and valve state. As heart rate increases, diastole usually shortens more than systole.'},
{h:'2. Atrial systole',p:'At the end of diastole, atrial contraction adds blood to ventricles that have already filled substantially. The contribution of atrial systole can become more important when ventricular relaxation is impaired or filling time is shortened; its size depends on the physiological setting.'},
{h:'3. Isovolumic contraction',p:'After the atrioventricular valves close, ventricular pressure rises while volume remains nearly constant. All valves are closed during this phase; ejection has not yet begun.'},
{h:'4. Rapid and reduced ejection',p:'When ventricular pressure exceeds pressure in the aorta or pulmonary trunk, the corresponding semilunar valve opens and ejection begins. Flow is faster early in ejection and slows toward the end of systole.'},
{h:'5. Isovolumic relaxation',p:'After the semilunar valves close, ventricular pressure falls while volume remains unchanged for a short interval. The atrioventricular valves are still closed.'},
{h:'6. Rapid ventricular filling',p:'When ventricular pressure falls below atrial pressure, the atrioventricular valves open. Early in diastole, blood enters the ventricles rapidly because of the pressure gradient and the elastic properties of the myocardium.'},
{h:'7. Diastasis',p:'Following early rapid filling, the rate of blood entry decreases. At high heart rates, diastasis becomes shorter or nearly disappears.'},
{h:'8. Volumes and ejection fraction',p:'End-diastolic volume (EDV) is the volume at the end of filling. End-systolic volume (ESV) is the blood remaining after ejection. Stroke volume (SV) = EDV − ESV; ejection fraction (EF) = SV/EDV × 100%. EF describes the fraction ejected and is not, by itself, a measure of contractility.'},
{h:'9. Heart sounds and valve events',p:'The first heart sound is associated mainly with the onset of systole and closure of the atrioventricular valves. The second is associated with closure of the aortic and pulmonary valves. Sounds result from vibrations of blood and tissues, rather than simply from leaflets striking one another.'},
{h:'10. Linking ECG, pressure and volume',p:'The P wave represents atrial depolarization, QRS represents ventricular depolarization, and the T wave represents ventricular repolarization. Electrical activation precedes the corresponding mechanical events. A Wiggers diagram aligns ECG, pressures, volume and heart sounds on a common time axis.'}
],
summary:['The cardiac cycle comprises sequential phases of pressure, volume and flow change.','Pressure gradients determine valve opening and closure.','All valves are closed during the idealized isovolumic phases.','SV = EDV − ESV; EF = SV/EDV × 100%.','Electrical events on the ECG precede the associated mechanical events.']
},
KZ:{
objectives:['Жүрек циклінің фазаларын және оларға сәйкес қақпақша оқиғаларын атау.','Қысым, көлем және жүрек тондарының өзгерісін ЭКГ-мен байланыстыру.','Соққылық көлем мен лақтыру фракциясын есептеу.','Жүрек соғу жиілігінің диастолалық толуға әсерін түсіндіру.','Жүктеме жағдайы өзгергенде толу мен қанды айдаудың өзгерісін болжау.'],
theory:[
{h:'1. Жүрек циклінің фазалары',p:'Жүрек циклі қысымның, қарынша көлемінің, қан ағысының және қақпақшалар күйінің бірізді өзгерістерінен тұрады. Жүрек соғу жиілігі артқанда диастола әдетте систолаға қарағанда көбірек қысқарады.'},
{h:'2. Жүрекшелер систоласы',p:'Диастоланың соңында жүрекшелердің жиырылуы едәуір толып тұрған қарыншаларға қосымша қан жібереді. Қарыншалардың босаңсуы бұзылғанда немесе толу уақыты қысқарғанда жүрекшелер систоласының үлесі маңыздырақ болуы мүмкін; оның шамасы физиологиялық жағдайға тәуелді.'},
{h:'3. Изоволюметриялық жиырылу',p:'Атриовентрикулярлық қақпақшалар жабылғаннан кейін қарыншалардағы қысым көлем дерлік өзгермеген күйде өседі. Бұл фазада барлық қақпақшалар жабық; қанды айдау әлі басталған жоқ.'},
{h:'4. Қанды жылдам және баяу айдау',p:'Қарыншадағы қысым қолқадағы немесе өкпе сабауындағы қысымнан асқанда тиісті жарты ай тәрізді қақпақша ашылып, қанды айдау басталады. Ағыс айдаудың басында жылдамырақ болып, систола соңына қарай баяулайды.'},
{h:'5. Изоволюметриялық босаңсу',p:'Жарты ай тәрізді қақпақшалар жабылғаннан кейін қарынша қысымы төмендейді, ал көлем біраз уақыт өзгермейді. Атриовентрикулярлық қақпақшалар әлі жабық болады.'},
{h:'6. Қарыншалардың жылдам толуы',p:'Қарынша қысымы жүрекше қысымынан төмендегенде атриовентрикулярлық қақпақшалар ашылады. Диастола басында қысым градиенті мен миокардтың серпімді қасиеттері қанның қарыншаларға жылдам түсуіне жағдай жасайды.'},
{h:'7. Диастаз',p:'Бастапқы жылдам толудан кейін қанның түсу жылдамдығы азаяды. Жүрек соғу жиілігі жоғары болғанда диастаз қысқарады немесе дерлік жоғалады.'},
{h:'8. Көлемдер және лақтыру фракциясы',p:'Соңғы диастолалық көлем (СДК) — толу соңындағы көлем. Соңғы систолалық көлем (ССК) — қанды айдаудан кейін қалған қан көлемі. Соққылық көлем (СК) = СДК − ССК; лақтыру фракциясы (ЛФ) = СК/СДК × 100%. ЛФ айдалған қан үлесін сипаттайды, бірақ өздігінен жиырылғыштықтың өлшемі емес.'},
{h:'9. Жүрек тондары және қақпақша оқиғалары',p:'Бірінші тон негізінен систоланың басталуымен және атриовентрикулярлық қақпақшалардың жабылуымен, екінші тон қолқа мен өкпе қақпақшаларының жабылуымен байланысты. Тондар тек жармалардың соғылуынан емес, қан мен тіндердің тербелістерінен пайда болады.'},
{h:'10. ЭКГ, қысым және көлемнің байланысы',p:'P тісшесі жүрекшелердің деполяризациясын, QRS кешені қарыншалардың деполяризациясын, T тісшесі олардың реполяризациясын көрсетеді. Электрлік белсену сәйкес механикалық оқиғалардан бұрын жүреді. Виггерс диаграммасы ЭКГ, қысым, көлем және жүрек тондарын ортақ уақыт осінде салыстырады.'}
],
summary:['Жүрек циклі қысым, көлем және ағыс өзгеретін бірізді фазалардан тұрады.','Қақпақшалардың ашылуы мен жабылуын қысым градиенттері анықтайды.','Идеалдандырылған изоволюметриялық фазаларда барлық қақпақшалар жабық.','СК = СДК − ССК; ЛФ = СК/СДК × 100%.','ЭКГ-дағы электрлік оқиғалар сәйкес механикалық оқиғалардан бұрын жүреді.']
}},
8:{
EN:{
objectives:['Calculate stroke volume, cardiac output and ejection fraction.','Explain preload, afterload and contractility.','Explain the Frank–Starling mechanism.','Relate venous return to cardiac output.','Explain why very high heart rates can limit cardiac output.'],
theory:[
{h:'1. Cardiac output',p:'Cardiac output (CO) is the volume of blood ejected by one ventricle per minute. CO = stroke volume × heart rate. In a steady state, the volumes pumped by the right and left ventricles are equal on average.'},
{h:'2. Stroke volume and ejection fraction',p:'Stroke volume (SV) equals end-diastolic volume (EDV) minus end-systolic volume (ESV). Ejection fraction (EF) = SV/EDV × 100%. These quantities describe different aspects of pump function; EF also depends on loading conditions.'},
{h:'3. Preload',p:'Preload reflects cardiomyocyte stretch before contraction. End-diastolic filling measurements provide approximate clinical indicators, but pressure and volume are not identical to myocardial fiber stretch.'},
{h:'4. The Frank–Starling mechanism',p:'Within physiological limits, increased venous return and cardiac filling increase stroke volume through the dependence of contraction strength on initial sarcomere length. This intrinsic regulation helps match the outputs of the two ventricles.'},
{h:'5. Afterload',p:'Afterload is the mechanical load the ventricle overcomes during ejection. It depends on pressure, chamber dimensions and vascular properties. With other factors held constant, increased afterload can reduce stroke volume.'},
{h:'6. Contractility',p:'Contractility, or inotropic state, is the ability of the myocardium to develop force under specified loading conditions. Sympathetic β1 stimulation usually increases intracellular Ca²⁺ availability and enhances contractility.'},
{h:'7. Heart rate and diastolic filling',p:'Increasing heart rate increases cardiac output only while ventricular filling remains adequate. At excessive rates, marked shortening of diastole can reduce stroke volume and limit further increases in cardiac output.'},
{h:'8. Venous return and pump function',p:'In the closed circulation, average venous return equals cardiac output in a steady state. Changes in circulating blood volume, venous tone and the skeletal muscle pump alter filling conditions.'},
{h:'9. Cardiac work and oxygen demand',p:'The mechanical work of the heart depends on ejected volume and developed pressure; changes in work affect myocardial oxygen demand. Energy is also required for relaxation and maintenance of ionic gradients.'},
{h:'10. Physiological assessment methods',p:'Echocardiography can assess volumes, ejection fraction and flow-related measurements. Different methods of estimating cardiac output have specific limitations. Calculating CO as SV × heart rate is an educational model and does not independently establish a clinical diagnosis.'}
],
summary:['CO = SV × heart rate.','SV = EDV − ESV; EF = SV/EDV × 100%.','Preload and the Frank–Starling mechanism link filling to ejection.','Afterload and contractility affect end-systolic volume.','At very high heart rates, limited diastolic filling can restrict cardiac output.']
},
KZ:{
objectives:['Соққылық көлемді, жүректің минуттық көлемін және лақтыру фракциясын есептеу.','Алдын ала жүктемені, кейінгі жүктемені және жиырылғыштықты түсіндіру.','Франк–Старлинг механизмін түсіндіру.','Веналық қайтуды жүректің минуттық көлемімен байланыстыру.','Өте жоғары жүрек соғу жиілігінің минуттық көлемді неліктен шектейтінін түсіндіру.'],
theory:[
{h:'1. Жүректің минуттық көлемі',p:'Жүректің минуттық көлемі (ЖМК) — бір қарыншаның бір минутта айдайтын қан көлемі. ЖМК = соққылық көлем × жүрек соғу жиілігі. Тұрақты күйде оң және сол қарыншалар айдайтын қан көлемдері орта есеппен тең болады.'},
{h:'2. Соққылық көлем және лақтыру фракциясы',p:'Соққылық көлем (СК) соңғы диастолалық көлем (СДК) мен соңғы систолалық көлемнің (ССК) айырмасына тең. Лақтыру фракциясы (ЛФ) = СК/СДК × 100%. Бұл шамалар сорғылық қызметтің әртүрлі жақтарын сипаттайды; ЛФ жүктеме жағдайларына да тәуелді.'},
{h:'3. Алдын ала жүктеме',p:'Алдын ала жүктеме кардиомиоциттердің жиырылу алдындағы созылуын сипаттайды. Клиникада оны соңғы диастолалық толу көрсеткіштері арқылы жуықтап бағалайды, бірақ қысым мен көлем миокард талшықтарының созылуына толықтай тең емес.'},
{h:'4. Франк–Старлинг механизмі',p:'Физиологиялық шектерде веналық қайту мен жүректің толуы артқанда соққылық көлем өседі. Бұл жиырылу күшінің саркомерлердің бастапқы ұзындығына тәуелді болуымен түсіндіріледі. Осындай ішкі реттелу екі қарыншаның шығымын сәйкестендіруге көмектеседі.'},
{h:'5. Кейінгі жүктеме',p:'Кейінгі жүктеме — қанды айдау кезінде қарынша жеңетін механикалық жүктеме. Ол қысымға, камера өлшемдеріне және тамыр жүйесінің қасиеттеріне тәуелді. Басқа жағдайлар бірдей болғанда кейінгі жүктеменің артуы соққылық көлемді азайтуы мүмкін.'},
{h:'6. Жиырылғыштық',p:'Жиырылғыштық, яғни инотроптық күй — миокардтың берілген жүктеме жағдайларында күш дамыту қабілеті. Симпатикалық β1-стимуляция әдетте жасушаішілік Ca²⁺ қолжетімділігін арттырып, жиырылғыштықты күшейтеді.'},
{h:'7. Жүрек соғу жиілігі және диастолалық толу',p:'Жүрек соғу жиілігінің артуы қарыншалар жеткілікті толғанша ғана минуттық көлемді өсіреді. Жиілік шамадан тыс жоғарылағанда диастоланың айқын қысқаруы соққылық көлемді азайтып, минуттық көлемнің әрі қарай өсуін шектеуі мүмкін.'},
{h:'8. Веналық қайту және сорғылық қызмет',p:'Тұйық қанайналым жүйесінің тұрақты күйінде орташа веналық қайту жүректің минуттық көлеміне тең. Айналымдағы қан көлемінің, веналар тонусының және қаңқа бұлшықеттері сорғысының өзгеруі толу жағдайларын өзгертеді.'},
{h:'9. Жүрек жұмысы және оттегі қажеттілігі',p:'Жүректің механикалық жұмысы айдалған көлем мен дамытылған қысымға тәуелді; жұмыстың өзгеруі миокардтың оттегі қажеттілігіне әсер етеді. Босаңсуға және иондық градиенттерді сақтауға да энергия жұмсалады.'},
{h:'10. Физиологиялық бағалау әдістері',p:'Эхокардиография көлемдерді, лақтыру фракциясын және қан ағысына қатысты көрсеткіштерді бағалауға мүмкіндік береді. Жүректің минуттық көлемін бағалаудың әр әдісінің өз шектеулері бар. ЖМК-ні СК × ЖСЖ арқылы есептеу — оқу моделі; ол өздігінен клиникалық диагноз қоймайды.'}
],
summary:['ЖМК = СК × ЖСЖ.','СК = СДК − ССК; ЛФ = СК/СДК × 100%.','Алдын ала жүктеме мен Франк–Старлинг механизмі толуды қанды айдаумен байланыстырады.','Кейінгі жүктеме мен жиырылғыштық соңғы систолалық көлемге әсер етеді.','Өте жоғары ЖСЖ кезінде диастолалық толудың шектелуі минуттық көлемді шектеуі мүмкін.']
}},
9:translated9,
11:translated11,
13:translated13,
15:translated15
};
