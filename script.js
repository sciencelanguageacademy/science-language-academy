document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const languageToggle = $('#languageToggle'), menuToggle = $('#menuToggle'), mainNav = $('#mainNav');

  const translations = {
    en: {
      navHome:'Home',navAbout:'About',navPrograms:'Programs',navMethod:'Our Method',navPlatform:'SCIENCE PLATFORM',navContact:'Contact',joinUs:'Join Us',
      eyebrow:"ONLINE LANGUAGE EDUCATION · SANA'A, YEMEN",heroTitle:'Where Language<br><em>Meets Knowledge.</em>',heroDescription:'A new way to learn languages with clarity, confidence, and purpose. Begin your journey with English.',startLearning:'Start Learning',discoverMore:'Discover More',onlineNote:'Flexible learning. Meaningful progress.',brandPromise:'Learn. Communicate. Explore the World.',heroBottom:"LANGUAGE IS A BRIDGE TO WHAT'S NEXT.",
      aboutKicker:'THE ACADEMY',aboutOverline:'A PLACE TO BEGIN',aboutTitle:'Knowledge grows when<br><em>communication opens doors.</em>',aboutText:"SCIENCE LANGUAGE ACADEMY is an online language education academy based in Sana'a, Yemen. We begin with English, creating a clear and supportive learning experience.",explorePrograms:'Explore our programs',asideText:'One language at a time. A wider world ahead.',
      principlesOverline:'OUR FOUNDATION',principlesTitle:'Learning with <em>purpose.</em>',principlesIntro:'A thoughtful learning experience built around the learner, the language, and real communication.',valueOneTitle:'Clarity',valueOneText:'Simple explanations and structured steps make learning easier.',valueTwoTitle:'Communication',valueTwoText:'Practice that helps learners use language with confidence.',valueThreeTitle:'Progress',valueThreeText:'A step-by-step approach that values consistency and growth.',
      programKicker:'WHAT WE TEACH',programOverline:'OUR FIRST LEARNING PATH',programTitle:'Start with<br><em>English.</em>',programText:'Our current learning focus is English language education, delivered online with an emphasis on understanding, practice, and communication.',askAboutCourse:'Ask About Learning',programLabel:'CURRENT PROGRAM',englishTitle:'English Language',englishDesc:'Build your foundation. Grow your voice.',
      methodKicker:'THE EXPERIENCE',methodOverline:'LEARNING, REIMAGINED',methodTitle:'Designed for learning.<br><em>Made for real life.</em>',methodIntro:'Online learning gives you the flexibility to build your skills wherever you are, with a clear path and purposeful practice.',stepOneTitle:'Learn',stepOneText:'Understand new language concepts through organized materials.',stepTwoTitle:'Practice',stepTwoText:'Strengthen your skills through activities and guided practice.',stepThreeTitle:'Communicate',stepThreeText:'Put what you learn into use and develop your confidence.',
      platformKicker:'DIGITAL LEARNING',platformOverline:'YOUR LEARNING SPACE',platformTitle:'SCIENCE <em>PLATFORM</em>',platformIntro:'Explore English lessons by level. Study key language, listen to pronunciation, practise, and check your understanding.',courseContents:'COURSE CONTENTS',welcomePlatform:'WELCOME TO SCIENCE PLATFORM',chooseLesson:'Choose a lesson to begin',chooseLessonText:'Select a topic from the lesson list to open its learning activities.',platformNote:'Learning materials are being developed progressively. Audio pronunciation uses the speech voices available on your device.',
      contactKicker:'GET IN TOUCH',contactOverline:'YOUR NEXT STEP STARTS HERE',contactTitle:"Let's start a<br><em>conversation.</em>",contactText:'For inquiries and information about learning with the academy, contact us through our official channels.',whatsappUs:'Chat on WhatsApp',phoneLabel:'PHONE',emailLabel:'EMAIL',locationLabel:'LOCATION',locationValue:"Sana'a, Yemen",footerTagline:'Where Language Meets Knowledge.',footerRights:'All rights reserved.',footerLocation:"Sana'a, Yemen · Online Language Education",
      lesson:'Lesson',lessons:'lessons',objectives:'Learning objectives',keyLanguage:'Key language',listen:'Listen',checkAnswer:'Check answer',correct:'Correct! Well done.',incorrect:'Not quite. Review the lesson and try again.',previous:'Previous lesson',next:'Next lesson',question:'Quick check',chooseAnswer:'Choose the best answer:',levelBeginner:'Beginner',levelIntermediate:'Intermediate',levelAdvanced:'Advanced',noSpeech:'Speech playback is not supported by this browser.'
    },
    ar: {
      navHome:'الرئيسية',navAbout:'من نحن',navPrograms:'برامجنا',navMethod:'منهجيتنا',navPlatform:'منصة ساينس',navContact:'تواصل معنا',joinUs:'انضم إلينا',
      eyebrow:'تعليم اللغات عبر الإنترنت · صنعاء، اليمن',heroTitle:'حيث تلتقي اللغة<br><em>بالمعرفة.</em>',heroDescription:'طريقة جديدة لتعلّم اللغات بوضوح وثقة وهدف. ابدأ رحلتك مع اللغة الإنجليزية.',startLearning:'ابدأ التعلّم',discoverMore:'اكتشف الأكاديمية',onlineNote:'تعلّم مرن. وتقدّم حقيقي.',brandPromise:'تعلّم. تواصل. اكتشف العالم.',heroBottom:'اللغة جسر نحو آفاق جديدة.',
      aboutKicker:'الأكاديمية',aboutOverline:'بداية رحلتك',aboutTitle:'تنمو المعرفة عندما<br><em>يفتح التواصل آفاقًا جديدة.</em>',aboutText:'أكاديمية ساينس للغات أكاديمية متخصصة في تعليم اللغات عن بُعد، مقرها صنعاء، الجمهورية اليمنية. نبدأ باللغة الإنجليزية، ونقدم تجربة تعليمية واضحة وداعمة للمتعلم.',explorePrograms:'استكشف برامجنا',asideText:'لغة واحدة في كل خطوة، وعالم أوسع ينتظرك.',
      principlesOverline:'أساسنا',principlesTitle:'تعلّم <em>بهدف.</em>',principlesIntro:'تجربة تعليمية مدروسة تتمحور حول المتعلم واللغة والتواصل الحقيقي.',valueOneTitle:'الوضوح',valueOneText:'شروحات مبسطة وخطوات منظمة تجعل التعلّم أكثر سهولة.',valueTwoTitle:'التواصل',valueTwoText:'ممارسة تساعد المتعلمين على استخدام اللغة بثقة.',valueThreeTitle:'التقدّم',valueThreeText:'نهج تدريجي يقدّر الاستمرارية والتطور.',
      programKicker:'ماذا نعلّم؟',programOverline:'مسارنا التعليمي الحالي',programTitle:'ابدأ باللغة<br><em>الإنجليزية.</em>',programText:'ينصب تركيزنا التعليمي الحالي على تعليم اللغة الإنجليزية عن بُعد، مع الاهتمام بالفهم والممارسة والتواصل.',askAboutCourse:'استفسر عن التعلّم',programLabel:'البرنامج الحالي',englishTitle:'اللغة الإنجليزية',englishDesc:'ابنِ أساسك. وطوّر قدرتك على التعبير.',
      methodKicker:'التجربة التعليمية',methodOverline:'تعلّم بطريقة متجددة',methodTitle:'مصممة للتعلّم.<br><em>ومرتبطة بالحياة.</em>',methodIntro:'يمنحك التعلّم عن بُعد مرونة تطوير مهاراتك أينما كنت، من خلال مسار واضح وممارسة هادفة.',stepOneTitle:'تعلّم',stepOneText:'افهم المفاهيم اللغوية الجديدة من خلال مواد تعليمية منظمة.',stepTwoTitle:'مارس',stepTwoText:'عزّز مهاراتك من خلال الأنشطة والتدريبات الموجّهة.',stepThreeTitle:'تواصل',stepThreeText:'استخدم ما تتعلمه وطوّر ثقتك في التواصل.',
      platformKicker:'التعلّم الرقمي',platformOverline:'مساحتك التعليمية',platformTitle:'منصة <em>ساينس</em>',platformIntro:'استكشف دروس اللغة الإنجليزية حسب المستوى. تعلّم المفردات والتراكيب، واستمع إلى النطق، وتدرّب، ثم اختبر فهمك.',courseContents:'محتويات المستوى',welcomePlatform:'مرحبًا بك في منصة ساينس',chooseLesson:'اختر درسًا للبدء',chooseLessonText:'اختر موضوعًا من قائمة الدروس لعرض محتواه وأنشطته التعليمية.',platformNote:'يجري إعداد المواد التعليمية وإضافتها تدريجيًا. تعتمد خاصية النطق الصوتي على الأصوات المتاحة في جهازك ومتصفحك.',
      contactKicker:'تواصل معنا',contactOverline:'خطوتك التالية تبدأ هنا',contactTitle:'لنبدأ<br><em>حوارًا مثمرًا.</em>',contactText:'للاستفسارات ومعرفة المزيد عن التعلّم في الأكاديمية، تواصل معنا عبر قنواتنا الرسمية.',whatsappUs:'تواصل عبر واتساب',phoneLabel:'الهاتف',emailLabel:'البريد الإلكتروني',locationLabel:'الموقع',locationValue:'صنعاء، اليمن',footerTagline:'حيث تلتقي اللغة بالمعرفة.',footerRights:'جميع الحقوق محفوظة.',footerLocation:'صنعاء، اليمن · تعليم اللغات عن بُعد',
      lesson:'الدرس',lessons:'دروس',objectives:'أهداف التعلّم',keyLanguage:'اللغة الأساسية',listen:'استمع إلى النطق',checkAnswer:'تحقّق من الإجابة',correct:'إجابة صحيحة! أحسنت.',incorrect:'ليست الإجابة الصحيحة. راجع الدرس وحاول مجددًا.',previous:'الدرس السابق',next:'الدرس التالي',question:'اختبر فهمك',chooseAnswer:'اختر الإجابة الأنسب:',levelBeginner:'المبتدئ',levelIntermediate:'المتوسط',levelAdvanced:'المتقدم',noSpeech:'ميزة النطق الصوتي غير مدعومة في هذا المتصفح.'
    }
  };

  const courses = {
    beginner:{label:{en:'Beginner',ar:'المبتدئ'},lessons:[
      ['English Alphabet','الحروف الإنجليزية','Recognise the 26 letters and distinguish letter names from their sounds.','A a · B b · C c','What is the first letter of the English alphabet?',['A','B','C'],0,'The alphabet has 26 letters. Each letter has an uppercase and a lowercase form.'],
      ['Greetings and Introductions','التحيات والتعارف','Use common greetings and introduce yourself politely.','Hello · Good morning · My name is…','Which phrase introduces your name?',['My name is Ali.','Good night.','Thank you.'],0,'Use “Hello” to greet someone. Say “My name is…” when introducing yourself.'],
      ['Personal Information','المعلومات الشخصية','Ask for and give basic personal details.','What is your name? · I am… · I live in…','Which question asks about someone’s name?',['How old are you?','What is your name?','Where do you live?'],1,'Useful questions include “What is your name?”, “How old are you?” and “Where do you live?”'],
      ['Countries and Nationalities','الدول والجنسيات','Name countries and talk about nationality.','Yemen — Yemeni · Egypt — Egyptian','A person from Egypt is…',['Egyptian','English','Yemeni'],0,'Country names and nationality words are different: Yemen / Yemeni; Egypt / Egyptian.'],
      ['Numbers, Dates and Time','الأرقام والتواريخ والوقت','Use basic numbers and ask about time and dates.','One, two, three · What time is it?','Which word means the number 3?',['Two','Three','Four'],1,'Learn numbers first, then practise dates and clock times in short sentences.'],
      ['Family and Friends','العائلة والأصدقاء','Describe close family members and friends.','mother · father · sister · brother','Your mother’s son is your…',['brother','uncle','grandfather'],0,'Use “my” to show relationship: my mother, my brother, my friend.'],
      ['Jobs and Professions','الأعمال والمهن','Name common jobs and describe what people do.','teacher · doctor · engineer · student','A person who teaches is a…',['doctor','teacher','driver'],1,'Use “He is a…” or “She is a…” to talk about someone’s job.'],
      ['Daily Routines','الروتين اليومي','Talk about everyday activities using the present simple.','wake up · study · work · sleep','“I ___ English every day.”',['study','studies','studying'],0,'Use the present simple for routines: “I study every day.” With he or she, the verb often takes -s.'],
      ['Food and Drinks','الطعام والشراب','Identify common foods and express simple preferences.','water · bread · rice · I like…','Which one is a drink?',['Bread','Rice','Water'],2,'Use “I like…” for preferences and “I would like…” to make a polite request.'],
      ['Places and Directions','الأماكن والاتجاهات','Ask where places are and understand simple directions.','Where is…? · left · right · straight','Which word means the opposite of left?',['Right','Behind','Near'],0,'Useful direction words include left, right, straight ahead, near and opposite.']
    ]},
    intermediate:{label:{en:'Intermediate',ar:'المتوسط'},lessons:[
      ['Present Perfect','المضارع التام','Connect past experiences with the present.','have / has + past participle · I have visited…','Choose the correct form: “She ___ finished.”',['have','has','having'],1,'Form: subject + have/has + past participle. Example: “She has finished her work.”'],
      ['Past Experiences','التجارب الماضية','Describe completed experiences and events in the past.','I went · I saw · I have never…','Which is the past form of “go”?',['goed','gone','went'],2,'Use past simple for finished events at a definite time: “We visited Aden last year.”'],
      ['Future Plans and Predictions','الخطط والتوقعات المستقبلية','Talk about intentions, plans and predictions.','going to · will · present continuous','“Look at those clouds! It ___ rain.”',['is going to','was','has'],0,'Use “going to” for predictions based on present evidence and plans already decided.'],
      ['Comparatives and Superlatives','المقارنة والتفضيل','Compare people, places and things accurately.','faster than · more useful · the best','The opposite of “better” is…',['best','worse','good'],1,'Use comparative forms to compare two things and superlatives to identify the highest degree.'],
      ['Modal Verbs','الأفعال الناقصة','Use modal verbs for ability, advice, permission and obligation.','can · could · should · must','Which modal gives advice?',['should','mustn’t','can’t'],0,'“Should” gives advice. “Must” expresses strong obligation. “Can” expresses ability or permission.'],
      ['Travel and Transportation','السفر ووسائل النقل','Discuss journeys, transport and travel arrangements.','journey · ticket · platform · departure','Where do you usually catch a train?',['At a station','At a pharmacy','At a library'],0,'Practise asking about tickets, departure times, destinations and travel facilities.'],
      ['Education and Learning','التعليم والتعلّم','Discuss study habits, courses and educational goals.','assignment · research · improve · revise','A task given by a teacher is an…',['appointment','assignment','argument'],1,'Use academic verbs such as analyse, explain, compare, revise and submit.'],
      ['Health and Lifestyle','الصحة ونمط الحياة','Describe habits and give general lifestyle advice.','balanced diet · exercise · routine','Which phrase recommends something?',['You should exercise.','I exercised yesterday.','I am exercising now.'],0,'Use “should” and “shouldn’t” to offer general advice about healthy habits.'],
      ['Technology and Communication','التكنولوجيا والتواصل','Explain how technology supports communication.','device · access · upload · reliable','To send a file to a website is to…',['download','upload','delete'],1,'Distinguish “upload” (send to a service) from “download” (receive from a service).'],
      ['Opinions and Discussions','الآراء والنقاشات','Express opinions, agree, disagree and support ideas.','I believe · in my view · however','Which phrase introduces an opinion?',['In my view…','As soon as…','By the time…'],0,'Support an opinion with a reason or example. Use “however” to introduce a contrast.']
    ]},
    advanced:{label:{en:'Advanced',ar:'المتقدم'},lessons:[
      ['Advanced Grammar Structures','تراكيب نحوية متقدمة','Review complex structures and select forms for precise meaning.','inversion · cleft sentences · emphasis','Which structure adds emphasis?',['What I need is more time.','I need time yesterday.','Need I time.'],0,'Cleft sentences can focus attention: “What I need is more time.”'],
      ['Complex Sentence Construction','بناء الجمل المركبة','Combine clauses to express relationships between ideas.','although · whereas · provided that','Which conjunction signals contrast?',['because','although','therefore'],1,'Use subordinating conjunctions to show contrast, cause, condition and time relationships.'],
      ['Academic Vocabulary','المفردات الأكاديمية','Use precise academic vocabulary in formal contexts.','evaluate · significant · establish · evidence','Which verb means “judge the value or quality”?',['evaluate','imitate','postpone'],0,'Choose precise words and avoid informal expressions in academic writing.'],
      ['Critical Thinking and Arguments','التفكير النقدي والحجج','Evaluate claims and construct evidence-based arguments.','claim · evidence · assumption · counterargument','A reason or information supporting a claim is…',['evidence','decoration','greeting'],0,'A strong argument makes a clear claim, supports it with evidence and considers counterarguments.'],
      ['Advanced Listening','الاستماع المتقدم','Identify main ideas, implied meaning and speaker attitude.','gist · inference · tone · context','Understanding an unstated meaning is making an…',['inference','translation','announcement'],0,'Listen for signposting, stress, tone and context rather than relying on individual words alone.'],
      ['Professional Communication','التواصل المهني','Communicate clearly and appropriately in professional settings.','agenda · follow-up · proposal · deadline','A list of topics for a meeting is an…',['agenda','invoice','interviewee'],0,'Professional communication is concise, audience-aware and appropriately formal.'],
      ['Academic Writing','الكتابة الأكاديمية','Organise a formal text with a clear argument and coherent paragraphs.','thesis statement · cohesion · citation','The main argument of an essay is its…',['thesis statement','footnote','title page'],0,'A clear thesis guides the essay. Each paragraph should develop one relevant supporting point.'],
      ['Idioms and Expressions','التعابير الاصطلاحية','Interpret common idioms from context and use them appropriately.','break the ice · on the same page · once in a blue moon','“Break the ice” means…',['start a friendly conversation','damage something','finish a task'],0,'Idioms are expressions whose meanings may not be understood from the individual words.'],
      ['Debates and Discussions','المناظرات والنقاشات','Present balanced arguments and respond constructively.','I take the view · nevertheless · to some extent','Which phrase signals a concession?',['Nevertheless','For example','First of all'],0,'Acknowledge an opposing point before explaining why your position remains persuasive.'],
      ['Presentations and Public Speaking','العروض والتحدث أمام الجمهور','Plan and deliver structured presentations with confident signposting.','to begin with · moving on to · in conclusion','Which phrase is suitable for ending a presentation?',['In conclusion','By the way','At the same time'],0,'Structure a presentation with an opening, clear sections, transitions and a concise conclusion.']
    ]}
  };

  let currentLanguage = 'en', currentLevel = 'beginner', currentLesson = 0;
  const t = key => translations[currentLanguage][key] || translations.en[key] || key;
  function setLanguage(lang) {
    currentLanguage = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('arabic', currentLanguage === 'ar');
    $$('[data-i18n]').forEach(el => { const value = t(el.dataset.i18n); if (value) el.innerHTML = value; });
    languageToggle.textContent = currentLanguage === 'ar' ? 'English' : 'العربية';
    languageToggle.setAttribute('aria-label', currentLanguage === 'ar' ? 'Switch to English' : 'التبديل إلى الإنجليزية');
    document.title = currentLanguage === 'ar' ? 'أكاديمية ساينس للغات | SCIENCE LANGUAGE ACADEMY' : 'SCIENCE LANGUAGE ACADEMY | Where Language Meets Knowledge';
    try { localStorage.setItem('sla-language', currentLanguage); } catch (_) {}
    renderLevels(); renderLessonList(); renderLesson();
  }
  try { const saved = localStorage.getItem('sla-language'); if (saved === 'ar') currentLanguage = 'ar'; } catch (_) {}

  function renderLevels() {
    $$('.level-tab').forEach(btn => {
      const level = btn.dataset.level;
      btn.classList.toggle('active', level === currentLevel);
      btn.textContent = courses[level].label[currentLanguage];
      btn.setAttribute('aria-selected', String(level === currentLevel));
    });
    $('#lessonCount').textContent = `10 ${t('lessons')}`;
  }
  function renderLessonList() {
    const list = $('#lessonList');
    list.innerHTML = '';
    courses[currentLevel].lessons.forEach((lesson, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'lesson-link' + (index === currentLesson ? ' active' : '');
      button.innerHTML = `<span class="lesson-index">${String(index + 1).padStart(2,'0')}</span><span>${lesson[currentLanguage === 'ar' ? 1 : 0]}</span><span class="lesson-chevron">${currentLanguage === 'ar' ? '‹' : '›'}</span>`;
      button.addEventListener('click', () => { currentLesson = index; renderLessonList(); renderLesson(); });
      list.appendChild(button);
    });
  }
  function speak(text) {
    if (!('speechSynthesis' in window)) { alert(t('noSpeech')); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US'; utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  }
  function renderLesson() {
    const lesson = courses[currentLevel].lessons[currentLesson];
    const title = lesson[currentLanguage === 'ar' ? 1 : 0];
    const explanation = lesson[7];
    const example = lesson[3];
    const view = $('#lessonView');
    view.innerHTML = `<div class="lesson-topline"><span>${courses[currentLevel].label[currentLanguage]}</span><span>${t('lesson')} ${currentLesson + 1} / 10</span></div>
      <div class="lesson-title-row"><div><p class="overline">SCIENCE LANGUAGE ACADEMY · ENGLISH</p><h3>${escapeHTML(title)}</h3></div><div class="lesson-visual" aria-hidden="true">${currentLevel === 'beginner' ? 'A' : currentLevel === 'intermediate' ? 'B' : 'C'}<span>+</span></div></div>
      <section class="lesson-block"><h4>${t('objectives')}</h4><p>${escapeHTML(lesson[2])}</p></section>
      <section class="lesson-block key-language"><h4>${t('keyLanguage')}</h4><div class="phrase-box"><span>${escapeHTML(example)}</span><button class="listen-button" id="listenButton" type="button">▶ ${t('listen')}</button></div><p>${escapeHTML(explanation)}</p></section>
      <section class="lesson-block quiz-block"><h4>${t('question')}</h4><p>${t('chooseAnswer')}</p><p class="quiz-question">${escapeHTML(lesson[4])}</p><div class="quiz-options">${lesson[5].map((option,i)=>`<label class="quiz-option"><input type="radio" name="lessonQuiz" value="${i}"><span>${escapeHTML(option)}</span></label>`).join('')}</div><button class="button button-gold check-answer" id="checkAnswer" type="button">${t('checkAnswer')}</button><p class="quiz-feedback" id="quizFeedback" aria-live="polite"></p></section>
      <div class="lesson-navigation"><button class="button button-outline" id="previousLesson" type="button" ${currentLesson === 0 ? 'disabled' : ''}>${currentLanguage === 'ar' ? '→ ' : '← '}${t('previous')}</button><button class="button button-gold" id="nextLesson" type="button" ${currentLesson === 9 ? 'disabled' : ''}>${t('next')}${currentLanguage === 'ar' ? ' ←' : ' →'}</button></div>`;
    $('#listenButton').addEventListener('click', () => speak(example));
    $('#checkAnswer').addEventListener('click', () => {
      const selected = $('input[name="lessonQuiz"]:checked', view);
      const feedback = $('#quizFeedback');
      if (!selected) { feedback.textContent = currentLanguage === 'ar' ? 'اختر إجابة أولًا.' : 'Please select an answer first.'; feedback.className = 'quiz-feedback'; return; }
      const correct = Number(selected.value) === lesson[6];
      feedback.textContent = correct ? t('correct') : t('incorrect');
      feedback.className = 'quiz-feedback ' + (correct ? 'success' : 'error');
    });
    $('#previousLesson').addEventListener('click', () => { if (currentLesson > 0) { currentLesson--; renderLessonList(); renderLesson(); } });
    $('#nextLesson').addEventListener('click', () => { if (currentLesson < 9) { currentLesson++; renderLessonList(); renderLesson(); } });
  }
  function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }

  languageToggle.addEventListener('click', () => setLanguage(currentLanguage === 'ar' ? 'en' : 'ar'));
  $$('.level-tab').forEach(btn => btn.addEventListener('click', () => { currentLevel = btn.dataset.level; currentLesson = 0; renderLevels(); renderLessonList(); renderLesson(); }));
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => { const open = mainNav.classList.toggle('active'); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.innerHTML = open ? '×' : '<span></span><span></span><span></span>'; });
    $$('#mainNav a').forEach(link => link.addEventListener('click', () => { mainNav.classList.remove('active'); menuToggle.setAttribute('aria-expanded','false'); menuToggle.innerHTML = '<span></span><span></span><span></span>'; }));
    document.addEventListener('click', event => { if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) { mainNav.classList.remove('active'); menuToggle.setAttribute('aria-expanded','false'); menuToggle.innerHTML = '<span></span><span></span><span></span>'; } });
  }
  $('#year').textContent = new Date().getFullYear();
  renderLevels(); renderLessonList(); renderLesson();
  setLanguage(currentLanguage);
});
