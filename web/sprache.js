const PAGE_TEXT = {
  de: {
    name: 'Deutsch', modus1: 'Fragen stellen', modus1_kurz: 'Fragen', modus2: 'Antrag ausfüllen', modus2_kurz: 'Antrag', menue: 'Menü',
    startseite: 'Startseite', so_gehts: 'So geht’s', hinweise: 'Datenschutz &amp; Hinweise', entwickler: 'Qualität &amp; Technik', impressum: 'Impressum', projekte: 'Alle Projekte',
    leiste_start: 'Start', leiste_wichtig: 'Wichtig',
    marke_name: "Mehrsprachiger Antragshelfer <small>(inoffiziell)</small>", tour_sprache: "Wählen Sie hier Ihre Sprache. Die ganze Seite wechselt mit.", tour_fragen: "Modus 1: Stellen Sie Ihre Frage. Die Antwort kommt mit der Stelle aus Gesetz oder Merkblatt.", tour_antrag: "Modus 2: Ihre Begleiterin führt Sie Frage für Frage durch das echte Antragsformular.", tour_menue: "Im Menü finden Sie Datenschutz, Hinweise und das Impressum.", tour_weiter: "Weiter", tour_fertig: "Los geht’s", tour_ueberspringen: "Überspringen", tour_von: "von", tour_erneut: "Einführung erneut zeigen", app_installieren: "App herunterladen", app_hinweis: "Öffnen Sie im Browser das Menü (drei Punkte) und wählen Sie „App installieren“ oder „Zum Startbildschirm hinzufügen“.", farbe_wahl: "Farbe wählen", app_ios: "Tippen Sie unten auf „Teilen“ und dann auf „Zum Home-Bildschirm“.", app_ok: "Verstanden",
    vorzeile: 'Inoffizielle Hilfe zum Grundsicherungsgeld',
    h1: 'Fragen und Anträge zum Grund&shy;sicherungs&shy;geld – <u>Schritt für Schritt</u>, in Ihrer Sprache.',
    unter: 'Stellen Sie einfach Ihre Frage, oder lassen Sie sich durch die <u>echten Antragsformulare</u> führen. Alles stützt sich auf amtliche Texte.',
    kostenlos: 'Kostenlos', ki_antworten: 'Antworten von einer KI', inoffiziell: 'Inoffiziell – kein Angebot des Jobcenters',
    karte1: 'Sie fragen, der Chatbot antwortet mit der Stelle aus Gesetz oder Merkblatt.', karte1_los: 'Zum Chat',
    karte2: 'Ihre Begleiterin führt Sie Frage für Frage durch das amtliche Formular.', karte2_los: 'Antrag starten',
    begruessung: 'Guten Tag! Ich helfe Ihnen beim Grundsicherungsgeld – mit Fragen und beim Ausfüllen.', bild_ki: 'Die Begleiterin ist ein KI-erzeugtes Bild, keine echte Person.',
    kurz_erklaert: 'Kurz erklärt', so_titel: 'So funktioniert der Antragshelfer', so_unter: 'Sie haben zwei Möglichkeiten. Beide sind kostenlos und brauchen <u>kein Konto</u>.',
    s1a: '<b>Frage eintippen</b>in Ihrer Sprache: Deutsch, Ukrainisch, Russisch, Arabisch, Türkisch oder Englisch. Nachfragen sind möglich.',
    s1b: '<b>Die KI sucht in amtlichen Texten</b>im Zweiten Buch Sozialgesetzbuch, in den Merkblättern und auf den Seiten der Bundesagentur für Arbeit.',
    s1c: '<b>Antwort mit Fundstelle</b>Jede Aussage hat ein <u>wörtliches Zitat</u>. Steht etwas nicht in den Texten, sagt der Chatbot das, statt zu raten.',
    s2a: '<b>Formular wählen</b>Erstantrag oder Weiterbewilligung – oder direkt eine Anlage.',
    s2b: '<b>Frage für Frage</b>Ihre Begleiterin zeigt die Stelle im <u>echten amtlichen Formular</u>, erklärt sie in Ihrer Sprache und nennt den amtlichen Ausfüllhinweis. Welche Anlagen Sie zusätzlich brauchen, merkt sie sich.',
    s2c: '<b>Fertiges PDF herunterladen</b>ausdrucken, <u>unterschreiben</u> und mit den Nachweisen beim Jobcenter abgeben.',
    a_zeigt: 'Die Begleiterin zeigt auf ein Formular', a_titel: 'Antrag ausfüllen – mit Begleitung',
    a_text: 'Ihre Begleiterin geht mit Ihnen <u>jede Frage</u> des amtlichen Formulars durch: Hauptantrag, Weiterbewilligung und alle Anlagen, Stand 10/2026. Auf Arabisch begleitet Sie ein Berater.',
    a_marke1: 'Echte Formulare der Bundesagentur für Arbeit', a_marke2: 'Ihre Eingaben bleiben auf Ihrem Gerät', a_los: 'Antrag jetzt ausfüllen',
    w_vorzeile: 'Bitte lesen', w_titel: 'Wichtig: Datenschutz und Hinweise',
    w1_titel: 'Inoffiziell – keine Behörde',
    w1_a: 'Der Antragshelfer ist ein <u>privates Projekt</u> von Daniel Hütte und <u>kein Angebot</u> der Bundesagentur für Arbeit oder eines Jobcenters.',
    w1_b: 'Er gibt allgemeine Informationen und <u>keine Rechtsberatung</u> im Einzelfall. Ob Ihnen etwas zusteht, entscheidet allein Ihr Jobcenter. Hilfe im Einzelfall bekommen Sie dort oder bei einer Beratungsstelle, zum Beispiel einem Wohlfahrtsverband.',
    w2_titel: 'Sie sprechen mit einer KI',
    w2_a: 'Die Antworten im Chat schreibt eine <u>künstliche Intelligenz</u> (Gemini von Google, bei Zweifeln Claude von Anthropic), nicht ein Mensch. Die Tipps im Formular-Modus hat eine KI vorab geschrieben.',
    w2_b: 'Programmcode prüft, dass jede Aussage <u>wörtlich in einem amtlichen Text</u> steht. Fehler sind trotzdem möglich – prüfen Sie wichtige Angaben.',
    w2_c: 'Hinweis nach Artikel 50 der KI-Verordnung (EU) 2024/1689. Die Begleiter-Bilder sind KI-erzeugt und zeigen keine echten Personen.',
    w3_titel: 'Datenschutz',
    w3_a: '<b>Fragen stellen:</b> Ihre Frage geht verschlüsselt an diesen Server und zur Beantwortung über den Vermittler OpenRouter an Google sowie an Anthropic (beide USA). Ihre Frage selbst wird <u>nicht gespeichert</u>. Damit gleiche Fragen günstiger beantwortet werden, speichert der Helfer eine allgemeine Kurzfassung der Frage ohne persönliche Angaben und die belegte Antwort; Fragen zum eigenen Einzelfall nie. Dieser Speicher wird jeden Monat geleert. Außerdem wird gespeichert, was eine Anfrage gekostet hat.',
    w3_b: '<b>Antrag ausfüllen:</b> Ihre Eingaben <u>verlassen Ihr Gerät nicht</u>. Das ausgefüllte PDF entsteht in Ihrem Browser.',
    w3_c: 'Kein Konto, keine Cookies, keine Werbung, keine Besucheranalyse, keine fremden Schriften oder Dienste im Browser.',
    w3_d: 'Fragen mit Kontonummer, E-Mail-Adresse oder Telefonnummer werden abgewiesen.',
    w4_titel: 'Rechtliches',
    w4_a: 'Verarbeitet wird nur, was zur Antwort nötig ist, und nur so lange, bis sie da ist (Datenschutz-Grundverordnung, Artikel 5 und 6). Sie haben die Rechte aus den Artikeln 15 bis 21, etwa auf Auskunft.',
    w4_b: 'Die Formulare sind die <u>unveränderten amtlichen Vordrucke</u> der Bundesagentur für Arbeit, Stand 10/2026, mit Quellenlink.',
    w4_c: 'Die Antworten sind allgemeine Informationen, keine Rechtsdienstleistung im Sinne des Rechtsdienstleistungsgesetzes.',
    w4_d: 'Verantwortlich', w4_anthropic: 'Datenschutzhinweise von Anthropic', w4_verarbeitung: 'Datenverarbeitung durch OpenRouter, Google und Anthropic', w4_openrouter: 'Datenschutzhinweise von OpenRouter', w4_google: 'Datenschutzhinweise von Google',
    c_text: 'Schreiben Sie Ihre Frage in das Feld. Die Antwort kommt nur aus <u>amtlichen Texten</u>, und Sie sehen jedes Mal, wo sie steht.',
    c_hinweis: 'Bitte <u>keine persönlichen Daten</u> eingeben. Hier antwortet eine <u>KI</u>; verbindlich entscheidet Ihr Jobcenter.',
    c_kopf: 'KI-Chatbot · Auskunft aus Gesetz und Merkblättern', c_feld: 'Ihre Frage …', c_feld_name: 'Ihre Frage', c_senden: 'Senden',
    c_person: 'Ihre Begleiterin im Chat, ein KI-erzeugtes Bild',
    v1: ['Dazuverdienen', 'Wenn ich etwas dazuverdiene, bekomme ich dann weniger Grundsicherungsgeld?'],
    v2: ['Nebenkosten', 'Wer übernimmt die Nebenkosten meiner Wohnung?'],
    v3: ['Kindergeld', 'Bekomme ich Kindergeld, wenn ich Grundsicherungsgeld beziehe?'],
    antwort_ki: 'Antwort einer KI · keine Rechtsberatung',
    h_answered: 'Antwort aus den amtlichen Texten', h_not_covered: 'Dazu steht nichts in den amtlichen Texten', h_individual_case: 'Das hängt von Ihrem Fall ab',
    gruss: 'Guten Tag. Ich bin ein KI-Chatbot. Was möchten Sie zum Grundsicherungsgeld wissen? Schreiben Sie Ihre Frage unten hinein oder tippen Sie auf ein Beispiel.',
    zu_kurz: 'Bitte schreiben Sie eine etwas längere Frage.', warte: 'Antwort wird gesucht', fehler_antwort: 'Die Frage konnte gerade nicht beantwortet werden. Bitte versuchen Sie es noch einmal.', nicht_erreichbar: 'Der Antragshelfer ist gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.', sprache_wahl: 'Sprache wählen',
  },
  en: {
    name: 'English', modus1: 'Ask questions', modus1_kurz: 'Ask', modus2: 'Fill in a form', modus2_kurz: 'Form', menue: 'Menu',
    startseite: 'Home', so_gehts: 'How it works', hinweise: 'Privacy &amp; notes', entwickler: 'Quality &amp; technology', impressum: 'Legal notice', projekte: 'All projects',
    leiste_start: 'Start', leiste_wichtig: 'Important',
    marke_name: "Multilingual application helper <small>(unofficial)</small>", tour_sprache: "Choose your language here. The whole page switches with it.", tour_fragen: "Mode 1: Ask your question. The answer comes with the passage from the law or leaflet.", tour_antrag: "Mode 2: Your guide takes you question by question through the real application form.", tour_menue: "In the menu you find privacy, notes and the legal notice.", tour_weiter: "Next", tour_fertig: "Let’s go", tour_ueberspringen: "Skip", tour_von: "of", tour_erneut: "Show the introduction again", app_installieren: "Get the app", app_hinweis: "Open the browser menu (three dots) and choose “Install app” or “Add to Home screen”.", farbe_wahl: "Choose colour", app_ios: "Tap “Share” at the bottom, then “Add to Home Screen”.", app_ok: "Got it",
    vorzeile: 'Unofficial help with Grundsicherungsgeld (basic income support)',
    h1: 'Questions and applications for Grund&shy;sicherungs&shy;geld – <u>step by step</u>, in your language.',
    unter: 'Just ask your question, or let us guide you through the <u>real application forms</u>. Everything is based on official texts.',
    kostenlos: 'Free of charge', ki_antworten: 'Answers from an AI', inoffiziell: 'Unofficial – not a Jobcenter service',
    karte1: 'You ask, the chatbot answers and shows the passage from the law or leaflet.', karte1_los: 'Open the chat',
    karte2: 'Your guide takes you through the official form question by question.', karte2_los: 'Start the form',
    begruessung: 'Hello! I help you with Grundsicherungsgeld – with questions and with filling in forms.', bild_ki: 'The guide is an AI-generated image, not a real person.',
    kurz_erklaert: 'In short', so_titel: 'How the application helper works', so_unter: 'You have two options. Both are free and need <u>no account</u>.',
    s1a: '<b>Type your question</b>in your language: German, Ukrainian, Russian, Arabic, Turkish or English. Follow-up questions are possible.',
    s1b: '<b>The AI searches official texts</b>the Social Code Book II, the official leaflets and the pages of the Federal Employment Agency.',
    s1c: '<b>Answer with source</b>Every statement comes with a <u>word-for-word quote</u>. If something is not in the texts, the chatbot says so instead of guessing.',
    s2a: '<b>Choose a form</b>first application or continued payment – or one supplementary form (Anlage).',
    s2b: '<b>Question by question</b>Your guide shows the spot in the <u>real official form</u>, explains it in your language and gives the official filling hint. She keeps track of the extra forms you need.',
    s2c: '<b>Download the finished PDF</b>print it, <u>sign it</u> and hand it in at the Jobcenter together with your documents.',
    a_zeigt: 'The guide points at a form', a_titel: 'Fill in your application – with a guide',
    a_text: 'Your guide goes through <u>every question</u> of the official form with you: main application, continued payment and all supplementary forms, version 10/2026. In Arabic, a male adviser guides you.',
    a_marke1: 'Real forms of the Federal Employment Agency', a_marke2: 'Your entries stay on your device', a_los: 'Fill in the form now',
    w_vorzeile: 'Please read', w_titel: 'Important: privacy and notes',
    w1_titel: 'Unofficial – not an authority',
    w1_a: 'The application helper is a <u>private project</u> by Daniel Hütte and <u>not a service</u> of the Federal Employment Agency or any Jobcenter.',
    w1_b: 'It gives general information and <u>no legal advice</u> on individual cases. Only your Jobcenter decides what you are entitled to. Help with your own case is available there or at an advice centre, for example a welfare organisation.',
    w2_titel: 'You are talking to an AI',
    w2_a: 'The chat answers are written by <u>artificial intelligence</u> (Gemini by Google, and Claude by Anthropic when in doubt), not by a person. The tips in the form mode were written in advance by an AI.',
    w2_b: 'Program code checks that every statement appears <u>word for word in an official text</u>. Mistakes are still possible – check important details.',
    w2_c: 'Notice under Article 50 of the EU AI Act (Regulation 2024/1689). The guide images are AI-generated and do not show real people.',
    w3_titel: 'Privacy',
    w3_a: '<b>Asking questions:</b> your question is sent encrypted to this server and, to be answered, through the intermediary OpenRouter to Google and to Anthropic (both USA). Your question itself is <u>not stored</u>. So that identical questions can be answered more cheaply, the helper stores a general short version of the question without personal details, together with the sourced answer; questions about your own individual case never. This store is emptied every month. The cost of each request is also stored.',
    w3_b: '<b>Filling in forms:</b> your entries <u>never leave your device</u>. The completed PDF is created in your browser.',
    w3_c: 'No account, no cookies, no advertising, no visitor tracking, no third-party fonts or services in the browser.',
    w3_d: 'Questions containing an account number, e-mail address or phone number are rejected.',
    w4_titel: 'Legal',
    w4_a: 'Only what is needed for the answer is processed, and only until the answer is ready (General Data Protection Regulation, Articles 5 and 6). You have the rights under Articles 15 to 21, for example the right of access.',
    w4_b: 'The forms are the <u>unchanged official forms</u> of the Federal Employment Agency, version 10/2026, with a link to the source.',
    w4_c: 'The answers are general information, not a legal service within the meaning of the German Legal Services Act.',
    w4_d: 'Responsible', w4_anthropic: 'Anthropic privacy notice', w4_verarbeitung: 'Data processing by OpenRouter, Google and Anthropic', w4_openrouter: 'OpenRouter privacy notice', w4_google: 'Google privacy notice',
    c_text: 'Type your question into the box. The answer comes only from <u>official texts</u>, and you always see where it is written.',
    c_hinweis: 'Please do <u>not enter personal data</u>. An <u>AI</u> answers here; your Jobcenter makes the binding decision.',
    c_kopf: 'AI chatbot · information from law and leaflets', c_feld: 'Your question …', c_feld_name: 'Your question', c_senden: 'Send',
    c_person: 'Your guide in the chat, an AI-generated image',
    v1: ['Earning extra', 'If I earn some extra money, will I get less Grundsicherungsgeld?'],
    v2: ['Service charges', 'Who pays the service charges (Nebenkosten) for my flat?'],
    v3: ['Child benefit', 'Do I get child benefit (Kindergeld) if I receive Grundsicherungsgeld?'],
    antwort_ki: 'Answer from an AI · no legal advice',
    h_answered: 'Answer from the official texts', h_not_covered: 'The official texts say nothing about this', h_individual_case: 'This depends on your own case',
    gruss: 'Hello. I am an AI chatbot. What would you like to know about Grundsicherungsgeld? Type your question below or tap an example.',
    zu_kurz: 'Please write a slightly longer question.', warte: 'Searching for an answer', fehler_antwort: 'The question could not be answered just now. Please try again.', nicht_erreichbar: 'The application helper cannot be reached right now. Please try again shortly.', sprache_wahl: 'Choose language',
  },
  uk: {
    name: 'Українська', modus1: 'Поставити питання', modus1_kurz: 'Питання', modus2: 'Заповнити заяву', modus2_kurz: 'Заява', menue: 'Меню',
    startseite: 'Головна', so_gehts: 'Як це працює', hinweise: 'Захист даних і примітки', entwickler: 'Якість і техніка', impressum: 'Вихідні дані', projekte: 'Усі проєкти',
    leiste_start: 'Початок', leiste_wichtig: 'Важливо',
    marke_name: "Багатомовний помічник із заяв <small>(неофіційний)</small>", tour_sprache: "Оберіть тут свою мову. Уся сторінка зміниться разом із нею.", tour_fragen: "Режим 1: поставте своє питання. Відповідь надійде з місцем у законі чи пам’ятці.", tour_antrag: "Режим 2: ваша супровідниця проведе вас питання за питанням через справжній бланк заяви.", tour_menue: "У меню ви знайдете захист даних, примітки та вихідні дані.", tour_weiter: "Далі", tour_fertig: "Почнімо", tour_ueberspringen: "Пропустити", tour_von: "з", tour_erneut: "Показати вступ знову", app_installieren: "Завантажити застосунок", app_hinweis: "Відкрийте меню браузера (три крапки) і виберіть «Установити застосунок» або «Додати на головний екран».", farbe_wahl: "Вибрати колір", app_ios: "Торкніться внизу «Поділитися», а потім «На екран „Додому“».", app_ok: "Зрозуміло",
    vorzeile: 'Неофіційна допомога щодо Grundsicherungsgeld (базова соціальна допомога)',
    h1: 'Питання та заяви щодо Grund&shy;sicherungs&shy;geld – <u>крок за кроком</u>, вашою мовою.',
    unter: 'Просто поставте своє питання або пройдіть разом із нами <u>справжні бланки заяв</u>. Усе ґрунтується на офіційних текстах.',
    kostenlos: 'Безкоштовно', ki_antworten: 'Відповіді від ШІ', inoffiziell: 'Неофіційно – не послуга Jobcenter',
    karte1: 'Ви питаєте, чат-бот відповідає і показує місце із закону чи пам’ятки.', karte1_los: 'До чату',
    karte2: 'Ваша супровідниця веде вас офіційним бланком питання за питанням.', karte2_los: 'Почати заяву',
    begruessung: 'Добрий день! Я допоможу вам із Grundsicherungsgeld – з питаннями та із заповненням.', bild_ki: 'Супровідниця – зображення, створене ШІ, а не реальна особа.',
    kurz_erklaert: 'Коротко', so_titel: 'Як працює помічник із заяв', so_unter: 'У вас є два варіанти. Обидва безкоштовні й <u>не потребують облікового запису</u>.',
    s1a: '<b>Введіть питання</b>вашою мовою: німецькою, українською, російською, арабською, турецькою чи англійською. Можна ставити уточнювальні питання.',
    s1b: '<b>ШІ шукає в офіційних текстах</b>у Другій книзі Соціального кодексу, у пам’ятках і на сторінках Федерального агентства зайнятості.',
    s1c: '<b>Відповідь із джерелом</b>Кожне твердження має <u>дослівну цитату</u>. Якщо чогось немає в текстах, чат-бот так і каже, а не вгадує.',
    s2a: '<b>Виберіть бланк</b>перша заява чи продовження виплат – або одразу додаток (Anlage).',
    s2b: '<b>Питання за питанням</b>Супровідниця показує місце у <u>справжньому офіційному бланку</u>, пояснює його вашою мовою і наводить офіційну підказку. Вона запам’ятовує, які додатки вам ще потрібні.',
    s2c: '<b>Завантажте готовий PDF</b>роздрукуйте, <u>підпишіть</u> і подайте до Jobcenter разом із підтвердними документами.',
    a_zeigt: 'Супровідниця показує на бланк', a_titel: 'Заповнити заяву – із супроводом',
    a_text: 'Супровідниця проходить із вами <u>кожне питання</u> офіційного бланка: основну заяву, продовження виплат і всі додатки, редакція 10/2026. Арабською вас супроводжує консультант.',
    a_marke1: 'Справжні бланки Федерального агентства зайнятості', a_marke2: 'Ваші дані залишаються на вашому пристрої', a_los: 'Заповнити заяву зараз',
    w_vorzeile: 'Будь ласка, прочитайте', w_titel: 'Важливо: захист даних і примітки',
    w1_titel: 'Неофіційно – не державний орган',
    w1_a: 'Помічник із заяв – це <u>приватний проєкт</u> Даніеля Гютте, а <u>не послуга</u> Федерального агентства зайнятості чи Jobcenter.',
    w1_b: 'Він дає загальну інформацію і <u>не надає юридичних консультацій</u> щодо окремих випадків. Чи маєте ви право на виплату, вирішує лише ваш Jobcenter. Допомогу у вашій ситуації можна отримати там або в консультаційному центрі, наприклад у благодійній організації.',
    w2_titel: 'Ви спілкуєтеся зі ШІ',
    w2_a: 'Відповіді в чаті пише <u>штучний інтелект</u> (Gemini від Google, у разі сумнівів Claude від Anthropic), а не людина. Підказки в режимі бланків ШІ написав заздалегідь.',
    w2_b: 'Програмний код перевіряє, що кожне твердження <u>дослівно є в офіційному тексті</u>. Помилки все одно можливі – перевіряйте важливі дані.',
    w2_c: 'Повідомлення згідно зі статтею 50 Регламенту ЄС про ШІ 2024/1689. Зображення супровідників створені ШІ і не показують реальних людей.',
    w3_titel: 'Захист даних',
    w3_a: '<b>Питання:</b> ваше питання зашифровано надходить на цей сервер і для відповіді через посередника OpenRouter до Google та до Anthropic (обидві – США). Саме ваше питання <u>не зберігається</u>. Щоб однакові питання коштували дешевше, помічник зберігає загальне коротке формулювання питання без особистих даних і відповідь із джерелами; питання про ваш особистий випадок – ніколи. Це сховище очищується щомісяця. Також зберігається вартість запиту.',
    w3_b: '<b>Заповнення заяви:</b> ваші дані <u>не залишають вашого пристрою</u>. Заповнений PDF створюється у вашому браузері.',
    w3_c: 'Без облікового запису, без cookie, без реклами, без аналізу відвідувачів, без сторонніх шрифтів чи сервісів у браузері.',
    w3_d: 'Питання з номером рахунку, адресою електронної пошти чи номером телефону відхиляються.',
    w4_titel: 'Правова інформація',
    w4_a: 'Обробляється лише те, що потрібно для відповіді, і лише доки її не буде готово (Загальний регламент захисту даних, статті 5 і 6). Ви маєте права за статтями 15–21, наприклад право на інформацію.',
    w4_b: 'Бланки – це <u>незмінені офіційні бланки</u> Федерального агентства зайнятості, редакція 10/2026, з посиланням на джерело.',
    w4_c: 'Відповіді – це загальна інформація, а не юридична послуга в розумінні німецького Закону про юридичні послуги.',
    w4_d: 'Відповідальний', w4_anthropic: 'Політика конфіденційності Anthropic', w4_verarbeitung: 'Обробка даних OpenRouter, Google та Anthropic', w4_openrouter: 'Політика конфіденційності OpenRouter', w4_google: 'Політика конфіденційності Google',
    c_text: 'Напишіть своє питання в поле. Відповідь береться лише з <u>офіційних текстів</u>, і ви щоразу бачите, де саме це написано.',
    c_hinweis: 'Будь ласка, <u>не вводьте особисті дані</u>. Тут відповідає <u>ШІ</u>; обов’язкове рішення ухвалює ваш Jobcenter.',
    c_kopf: 'Чат-бот ШІ · інформація із закону і пам’яток', c_feld: 'Ваше питання …', c_feld_name: 'Ваше питання', c_senden: 'Надіслати',
    c_person: 'Ваша супровідниця в чаті, зображення створене ШІ',
    v1: ['Підробіток', 'Якщо я трохи підзароблю, чи отримуватиму я менше Grundsicherungsgeld?'],
    v2: ['Комунальні', 'Хто оплачує комунальні платежі (Nebenkosten) за квартиру?'],
    v3: ['Kindergeld', 'Чи отримую я Kindergeld, якщо отримую Grundsicherungsgeld?'],
    antwort_ki: 'Відповідь ШІ · не юридична консультація',
    h_answered: 'Відповідь з офіційних текстів', h_not_covered: 'В офіційних текстах про це нічого немає', h_individual_case: 'Це залежить від вашої ситуації',
    gruss: 'Добрий день. Я чат-бот зі штучним інтелектом. Що ви хочете дізнатися про Grundsicherungsgeld? Напишіть питання внизу або натисніть на приклад.',
    zu_kurz: 'Будь ласка, напишіть трохи довше питання.', warte: 'Шукаю відповідь', fehler_antwort: 'Зараз не вдалося відповісти на питання. Будь ласка, спробуйте ще раз.', nicht_erreichbar: 'Помічник зараз недоступний. Будь ласка, спробуйте трохи пізніше.', sprache_wahl: 'Вибрати мову',
  },
  ru: {
    name: 'Русский', modus1: 'Задать вопрос', modus1_kurz: 'Вопросы', modus2: 'Заполнить заявление', modus2_kurz: 'Заявление', menue: 'Меню',
    startseite: 'Главная', so_gehts: 'Как это работает', hinweise: 'Защита данных и примечания', entwickler: 'Качество и техника', impressum: 'Выходные данные', projekte: 'Все проекты',
    leiste_start: 'Начало', leiste_wichtig: 'Важно',
    marke_name: "Многоязычный помощник по заявлениям <small>(неофициальный)</small>", tour_sprache: "Выберите здесь свой язык. Вся страница переключится вместе с ним.", tour_fragen: "Режим 1: задайте свой вопрос. Ответ придёт с местом в законе или памятке.", tour_antrag: "Режим 2: ваша помощница проведёт вас вопрос за вопросом по настоящему бланку заявления.", tour_menue: "В меню вы найдёте защиту данных, примечания и выходные данные.", tour_weiter: "Далее", tour_fertig: "Начнём", tour_ueberspringen: "Пропустить", tour_von: "из", tour_erneut: "Показать введение снова", app_installieren: "Скачать приложение", app_hinweis: "Откройте меню браузера (три точки) и выберите «Установить приложение» или «Добавить на главный экран».", farbe_wahl: "Выбрать цвет", app_ios: "Нажмите внизу «Поделиться», а затем «На экран „Домой“».", app_ok: "Понятно",
    vorzeile: 'Неофициальная помощь по Grundsicherungsgeld (базовое социальное пособие)',
    h1: 'Вопросы и заявления по Grund&shy;sicherungs&shy;geld – <u>шаг за шагом</u>, на вашем языке.',
    unter: 'Просто задайте свой вопрос или пройдите вместе с нами <u>настоящие бланки заявлений</u>. Всё основано на официальных текстах.',
    kostenlos: 'Бесплатно', ki_antworten: 'Ответы от ИИ', inoffiziell: 'Неофициально – не услуга Jobcenter',
    karte1: 'Вы спрашиваете, чат-бот отвечает и показывает место из закона или памятки.', karte1_los: 'В чат',
    karte2: 'Ваша помощница проведёт вас по официальному бланку вопрос за вопросом.', karte2_los: 'Начать заявление',
    begruessung: 'Здравствуйте! Я помогу вам с Grundsicherungsgeld – с вопросами и с заполнением.', bild_ki: 'Помощница – изображение, созданное ИИ, а не реальный человек.',
    kurz_erklaert: 'Коротко', so_titel: 'Как работает помощник по заявлениям', so_unter: 'У вас есть две возможности. Обе бесплатны и <u>не требуют учётной записи</u>.',
    s1a: '<b>Введите вопрос</b>на вашем языке: немецком, украинском, русском, арабском, турецком или английском. Можно задавать уточняющие вопросы.',
    s1b: '<b>ИИ ищет в официальных текстах</b>во Второй книге Социального кодекса, в памятках и на страницах Федерального агентства по труду.',
    s1c: '<b>Ответ с источником</b>Каждое утверждение подкреплено <u>дословной цитатой</u>. Если чего-то нет в текстах, чат-бот так и говорит, а не гадает.',
    s2a: '<b>Выберите бланк</b>первое заявление или продление выплат – или сразу приложение (Anlage).',
    s2b: '<b>Вопрос за вопросом</b>Помощница показывает место в <u>настоящем официальном бланке</u>, объясняет его на вашем языке и приводит официальную подсказку. Она запоминает, какие приложения вам ещё нужны.',
    s2c: '<b>Скачайте готовый PDF</b>распечатайте, <u>подпишите</u> и сдайте в Jobcenter вместе с подтверждающими документами.',
    a_zeigt: 'Помощница показывает на бланк', a_titel: 'Заполнить заявление – с сопровождением',
    a_text: 'Помощница проходит с вами <u>каждый вопрос</u> официального бланка: основное заявление, продление выплат и все приложения, редакция 10/2026. На арабском вас сопровождает консультант.',
    a_marke1: 'Настоящие бланки Федерального агентства по труду', a_marke2: 'Ваши данные остаются на вашем устройстве', a_los: 'Заполнить заявление сейчас',
    w_vorzeile: 'Пожалуйста, прочитайте', w_titel: 'Важно: защита данных и примечания',
    w1_titel: 'Неофициально – не государственный орган',
    w1_a: 'Помощник по заявлениям – это <u>частный проект</u> Даниэля Хютте, а <u>не услуга</u> Федерального агентства по труду или Jobcenter.',
    w1_b: 'Он даёт общую информацию и <u>не является юридической консультацией</u> по отдельным случаям. Имеете ли вы право на выплату, решает только ваш Jobcenter. Помощь в вашей ситуации можно получить там или в консультационном центре, например в благотворительной организации.',
    w2_titel: 'Вы общаетесь с ИИ',
    w2_a: 'Ответы в чате пишет <u>искусственный интеллект</u> (Gemini от Google, при сомнениях Claude от Anthropic), а не человек. Подсказки в режиме бланков ИИ написал заранее.',
    w2_b: 'Программный код проверяет, что каждое утверждение <u>дословно есть в официальном тексте</u>. Ошибки всё равно возможны – проверяйте важные сведения.',
    w2_c: 'Уведомление согласно статье 50 Регламента ЕС об ИИ 2024/1689. Изображения помощников созданы ИИ и не показывают реальных людей.',
    w3_titel: 'Защита данных',
    w3_a: '<b>Вопросы:</b> ваш вопрос в зашифрованном виде поступает на этот сервер и для ответа через посредника OpenRouter в Google и в Anthropic (обе – США). Сам ваш вопрос <u>не сохраняется</u>. Чтобы одинаковые вопросы обходились дешевле, помощник сохраняет общую краткую формулировку вопроса без личных данных и ответ с источниками; вопросы о вашем личном случае – никогда. Это хранилище очищается каждый месяц. Также сохраняется стоимость запроса.',
    w3_b: '<b>Заполнение заявления:</b> ваши данные <u>не покидают вашего устройства</u>. Заполненный PDF создаётся в вашем браузере.',
    w3_c: 'Без учётной записи, без cookie, без рекламы, без анализа посетителей, без сторонних шрифтов и сервисов в браузере.',
    w3_d: 'Вопросы с номером счёта, адресом электронной почты или номером телефона отклоняются.',
    w4_titel: 'Правовая информация',
    w4_a: 'Обрабатывается только то, что нужно для ответа, и только пока он не готов (Общий регламент по защите данных, статьи 5 и 6). У вас есть права по статьям 15–21, например право на информацию.',
    w4_b: 'Бланки – это <u>неизменённые официальные бланки</u> Федерального агентства по труду, редакция 10/2026, со ссылкой на источник.',
    w4_c: 'Ответы – это общая информация, а не юридическая услуга в смысле немецкого Закона о юридических услугах.',
    w4_d: 'Ответственный', w4_anthropic: 'Политика конфиденциальности Anthropic', w4_verarbeitung: 'Обработка данных OpenRouter, Google и Anthropic', w4_openrouter: 'Политика конфиденциальности OpenRouter', w4_google: 'Политика конфиденциальности Google',
    c_text: 'Напишите свой вопрос в поле. Ответ берётся только из <u>официальных текстов</u>, и вы каждый раз видите, где именно это написано.',
    c_hinweis: 'Пожалуйста, <u>не вводите личные данные</u>. Здесь отвечает <u>ИИ</u>; обязательное решение принимает ваш Jobcenter.',
    c_kopf: 'Чат-бот ИИ · сведения из закона и памяток', c_feld: 'Ваш вопрос …', c_feld_name: 'Ваш вопрос', c_senden: 'Отправить',
    c_person: 'Ваша помощница в чате, изображение создано ИИ',
    v1: ['Подработка', 'Если я немного подработаю, буду ли я получать меньше Grundsicherungsgeld?'],
    v2: ['Коммунальные', 'Кто оплачивает коммунальные расходы (Nebenkosten) за квартиру?'],
    v3: ['Kindergeld', 'Получаю ли я Kindergeld, если получаю Grundsicherungsgeld?'],
    antwort_ki: 'Ответ ИИ · не юридическая консультация',
    h_answered: 'Ответ из официальных текстов', h_not_covered: 'В официальных текстах об этом ничего нет', h_individual_case: 'Это зависит от вашей ситуации',
    gruss: 'Здравствуйте. Я чат-бот с искусственным интеллектом. Что вы хотите узнать о Grundsicherungsgeld? Напишите вопрос внизу или нажмите на пример.',
    zu_kurz: 'Пожалуйста, напишите вопрос чуть подробнее.', warte: 'Ищу ответ', fehler_antwort: 'Сейчас не удалось ответить на вопрос. Пожалуйста, попробуйте ещё раз.', nicht_erreichbar: 'Помощник сейчас недоступен. Пожалуйста, попробуйте чуть позже.', sprache_wahl: 'Выбрать язык',
  },
  ar: {
    name: 'العربية', modus1: 'طرح الأسئلة', modus1_kurz: 'أسئلة', modus2: 'تعبئة الطلب', modus2_kurz: 'الطلب', menue: 'القائمة',
    startseite: 'الرئيسية', so_gehts: 'طريقة العمل', hinweise: 'حماية البيانات وملاحظات', entwickler: 'الجودة والتقنية', impressum: 'بيانات الناشر', projekte: 'كل المشاريع',
    leiste_start: 'البداية', leiste_wichtig: 'مهم',
    marke_name: "مساعد الطلبات متعدد اللغات <small>(غير رسمي)</small>", tour_sprache: "اختر لغتك من هنا. تتغير الصفحة كلها معها.", tour_fragen: "الوضع 1: اطرح سؤالك. تأتي الإجابة مع الموضع من القانون أو النشرة.", tour_antrag: "الوضع 2: يرافقك مرشدك سؤالاً بسؤال خلال استمارة الطلب الحقيقية.", tour_menue: "في القائمة تجد حماية البيانات والملاحظات وبيانات الناشر.", tour_weiter: "التالي", tour_fertig: "هيا نبدأ", tour_ueberspringen: "تخطٍّ", tour_von: "من", tour_erneut: "عرض المقدمة مرة أخرى", app_installieren: "تنزيل التطبيق", app_hinweis: "افتح قائمة المتصفح (النقاط الثلاث) واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».", farbe_wahl: "اختيار اللون", app_ios: "اضغط في الأسفل على «مشاركة» ثم على «إضافة إلى الشاشة الرئيسية».", app_ok: "فهمت",
    vorzeile: 'مساعدة غير رسمية حول Grundsicherungsgeld (إعانة الضمان الأساسي)',
    h1: 'أسئلة وطلبات حول Grund&shy;sicherungs&shy;geld – <u>خطوة بخطوة</u>، بلغتك.',
    unter: 'اطرح سؤالك ببساطة، أو دعنا نرشدك خلال <u>استمارات الطلب الحقيقية</u>. كل شيء مبني على نصوص رسمية.',
    kostenlos: 'مجاناً', ki_antworten: 'إجابات من ذكاء اصطناعي', inoffiziell: 'غير رسمي – ليس خدمة من Jobcenter',
    karte1: 'تسأل، فيجيب برنامج المحادثة ويعرض الموضع من القانون أو النشرة.', karte1_los: 'إلى المحادثة',
    karte2: 'يرشدك مرافقك خلال الاستمارة الرسمية سؤالاً بعد سؤال.', karte2_los: 'ابدأ الطلب',
    begruessung: 'مرحباً! أساعدك في Grundsicherungsgeld – في الأسئلة وفي تعبئة الاستمارات.', bild_ki: 'المرافق صورة مولّدة بالذكاء الاصطناعي، وليس شخصاً حقيقياً.',
    kurz_erklaert: 'باختصار', so_titel: 'كيف يعمل مساعد الطلبات', so_unter: 'لديك خياران. كلاهما مجاني و<u>لا يحتاج إلى حساب</u>.',
    s1a: '<b>اكتب سؤالك</b>بلغتك: الألمانية أو الأوكرانية أو الروسية أو العربية أو التركية أو الإنجليزية. يمكنك طرح أسئلة متابعة.',
    s1b: '<b>يبحث الذكاء الاصطناعي في النصوص الرسمية</b>في الكتاب الثاني من قانون الضمان الاجتماعي وفي النشرات وفي صفحات الوكالة الاتحادية للعمل.',
    s1c: '<b>إجابة مع المصدر</b>كل معلومة مرفقة <u>باقتباس حرفي</u>. إذا لم يكن الأمر في النصوص، يقول برنامج المحادثة ذلك بدلاً من التخمين.',
    s2a: '<b>اختر الاستمارة</b>طلب أول أو طلب استمرار الصرف – أو ملحقاً (Anlage) مباشرة.',
    s2b: '<b>سؤالاً بعد سؤال</b>يعرض مرافقك الموضع في <u>الاستمارة الرسمية الحقيقية</u>، ويشرحه بلغتك ويذكر إرشاد التعبئة الرسمي، ويتذكر الملحقات الإضافية التي تحتاجها.',
    s2c: '<b>نزّل ملف PDF الجاهز</b>اطبعه و<u>وقّعه</u> وسلّمه مع المستندات إلى Jobcenter.',
    a_zeigt: 'المرافقة تشير إلى استمارة', a_titel: 'تعبئة الطلب – مع مرافق',
    a_text: 'يمر مرافقك معك على <u>كل سؤال</u> في الاستمارة الرسمية: الطلب الرئيسي وطلب الاستمرار وكل الملحقات، إصدار 10/2026. بالعربية يرافقك مستشار.',
    a_marke1: 'استمارات حقيقية من الوكالة الاتحادية للعمل', a_marke2: 'تبقى بياناتك على جهازك', a_los: 'املأ الطلب الآن',
    w_vorzeile: 'يرجى القراءة', w_titel: 'مهم: حماية البيانات وملاحظات',
    w1_titel: 'غير رسمي – ليس جهة حكومية',
    w1_a: 'مساعد الطلبات <u>مشروع خاص</u> لدانيال هوته، و<u>ليس خدمة</u> من الوكالة الاتحادية للعمل أو من أي Jobcenter.',
    w1_b: 'يقدم معلومات عامة و<u>ليس استشارة قانونية</u> في الحالات الفردية. وحده Jobcenter الخاص بك يقرر ما تستحقه. تجد المساعدة في حالتك هناك أو لدى مركز استشارات، مثل جمعية خيرية.',
    w2_titel: 'أنت تتحدث مع ذكاء اصطناعي',
    w2_a: 'يكتب إجابات المحادثة <u>ذكاء اصطناعي</u> (Gemini من Google، وعند الشك Claude من Anthropic) وليس إنساناً. النصائح في وضع الاستمارات كتبها ذكاء اصطناعي مسبقاً.',
    w2_b: 'يتحقق برنامج من أن كل معلومة موجودة <u>حرفياً في نص رسمي</u>. ومع ذلك قد تحدث أخطاء – تحقق من المعلومات المهمة.',
    w2_c: 'إشعار وفق المادة 50 من لائحة الاتحاد الأوروبي للذكاء الاصطناعي 2024/1689. صور المرافقين مولّدة بالذكاء الاصطناعي ولا تُظهر أشخاصاً حقيقيين.',
    w3_titel: 'حماية البيانات',
    w3_a: '<b>طرح الأسئلة:</b> يُرسَل سؤالك مشفّراً إلى هذا الخادم، وللإجابة عنه عبر الوسيط OpenRouter إلى Google وإلى Anthropic (كلاهما في الولايات المتحدة). سؤالك نفسه <u>لا يُحفَظ</u>. لكي تكون الإجابة عن الأسئلة المتطابقة أرخص، يحفظ المساعد صيغة عامة مختصرة للسؤال بدون بيانات شخصية مع الإجابة الموثقة بالمصادر؛ أما الأسئلة عن حالتك الشخصية فلا تُحفَظ أبداً. يُفرَّغ هذا المخزن كل شهر. وتُحفَظ أيضاً تكلفة كل طلب.',
    w3_b: '<b>تعبئة الطلب:</b> بياناتك <u>لا تغادر جهازك</u>. يُنشأ ملف PDF المعبأ في متصفحك.',
    w3_c: 'لا حساب، لا ملفات تعريف الارتباط، لا إعلانات، لا تحليل للزوار، لا خطوط أو خدمات خارجية في المتصفح.',
    w3_d: 'تُرفض الأسئلة التي تحتوي على رقم حساب أو بريد إلكتروني أو رقم هاتف.',
    w4_titel: 'معلومات قانونية',
    w4_a: 'لا يُعالَج إلا ما يلزم للإجابة، وفقط حتى تجهز (اللائحة العامة لحماية البيانات، المادتان 5 و6). لك الحقوق الواردة في المواد 15 إلى 21، مثل الحق في الاطلاع.',
    w4_b: 'الاستمارات هي <u>النماذج الرسمية دون تعديل</u> من الوكالة الاتحادية للعمل، إصدار 10/2026، مع رابط المصدر.',
    w4_c: 'الإجابات معلومات عامة، وليست خدمة قانونية بمعنى قانون الخدمات القانونية الألماني.',
    w4_d: 'المسؤول', w4_anthropic: 'سياسة الخصوصية لدى Anthropic', w4_verarbeitung: 'معالجة البيانات من قبل OpenRouter وGoogle وAnthropic', w4_openrouter: 'سياسة الخصوصية لدى OpenRouter', w4_google: 'سياسة الخصوصية لدى Google',
    c_text: 'اكتب سؤالك في الحقل. تأتي الإجابة فقط من <u>نصوص رسمية</u>، وترى في كل مرة أين ورد ذلك.',
    c_hinweis: 'يرجى <u>عدم إدخال بيانات شخصية</u>. يجيب هنا <u>ذكاء اصطناعي</u>؛ القرار الملزم يتخذه Jobcenter الخاص بك.',
    c_kopf: 'برنامج محادثة بالذكاء الاصطناعي · معلومات من القانون والنشرات', c_feld: 'سؤالك …', c_feld_name: 'سؤالك', c_senden: 'إرسال',
    c_person: 'مرافقك في المحادثة، صورة مولّدة بالذكاء الاصطناعي',
    v1: ['دخل إضافي', 'إذا كسبت بعض المال الإضافي، هل سأحصل على Grundsicherungsgeld أقل؟'],
    v2: ['تكاليف إضافية', 'من يدفع التكاليف الإضافية (Nebenkosten) للشقة؟'],
    v3: ['Kindergeld', 'هل أحصل على Kindergeld إذا كنت أتلقى Grundsicherungsgeld؟'],
    antwort_ki: 'إجابة من ذكاء اصطناعي · ليست استشارة قانونية',
    h_answered: 'إجابة من النصوص الرسمية', h_not_covered: 'لا تذكر النصوص الرسمية شيئاً عن هذا', h_individual_case: 'هذا يعتمد على حالتك',
    gruss: 'مرحباً. أنا برنامج محادثة بالذكاء الاصطناعي. ماذا تريد أن تعرف عن Grundsicherungsgeld؟ اكتب سؤالك في الأسفل أو اضغط على مثال.',
    zu_kurz: 'يرجى كتابة سؤال أطول قليلاً.', warte: 'جارٍ البحث عن إجابة', fehler_antwort: 'تعذّرت الإجابة عن السؤال الآن. يرجى المحاولة مرة أخرى.', nicht_erreichbar: 'المساعد غير متاح حالياً. يرجى المحاولة بعد قليل.', sprache_wahl: 'اختر اللغة',
  },
  tr: {
    name: 'Türkçe', modus1: 'Soru sor', modus1_kurz: 'Soru', modus2: 'Başvuru doldur', modus2_kurz: 'Başvuru', menue: 'Menü',
    startseite: 'Ana sayfa', so_gehts: 'Nasıl çalışır', hinweise: 'Veri koruma ve notlar', entwickler: 'Kalite ve teknik', impressum: 'Künye', projekte: 'Tüm projeler',
    leiste_start: 'Başlangıç', leiste_wichtig: 'Önemli',
    marke_name: "Çok dilli başvuru yardımcısı <small>(gayri resmî)</small>", tour_sprache: "Dilinizi buradan seçin. Tüm sayfa onunla birlikte değişir.", tour_fragen: "Mod 1: Sorunuzu sorun. Yanıt, kanun veya broşürdeki yeriyle birlikte gelir.", tour_antrag: "Mod 2: Rehberiniz sizi gerçek başvuru formunda soru soru yönlendirir.", tour_menue: "Menüde veri koruma, notlar ve künye bilgilerini bulursunuz.", tour_weiter: "İleri", tour_fertig: "Başlayalım", tour_ueberspringen: "Atla", tour_von: "/", tour_erneut: "Tanıtımı yeniden göster", app_installieren: "Uygulamayı indir", app_hinweis: "Tarayıcı menüsünü (üç nokta) açın ve “Uygulamayı yükle” veya “Ana ekrana ekle”yi seçin.", farbe_wahl: "Renk seç", app_ios: "Alttaki “Paylaş”a, ardından “Ana Ekrana Ekle”ye dokunun.", app_ok: "Anladım",
    vorzeile: 'Grundsicherungsgeld (temel güvence yardımı) için gayri resmî yardım',
    h1: 'Grund&shy;sicherungs&shy;geld ile ilgili sorular ve başvurular – <u>adım adım</u>, kendi dilinizde.',
    unter: 'Sorunuzu sorun ya da <u>gerçek başvuru formlarında</u> size eşlik edelim. Her şey resmî metinlere dayanır.',
    kostenlos: 'Ücretsiz', ki_antworten: 'Yapay zekâdan yanıtlar', inoffiziell: 'Gayri resmî – Jobcenter hizmeti değildir',
    karte1: 'Siz sorarsınız, sohbet botu yanıtlar ve kanun ya da broşürdeki yeri gösterir.', karte1_los: 'Sohbete git',
    karte2: 'Rehberiniz resmî formda sizi soru soru yönlendirir.', karte2_los: 'Başvuruyu başlat',
    begruessung: 'Merhaba! Grundsicherungsgeld konusunda size yardım ediyorum – sorularda ve form doldurmada.', bild_ki: 'Rehber yapay zekâ ile üretilmiş bir görseldir, gerçek bir kişi değildir.',
    kurz_erklaert: 'Kısaca', so_titel: 'Başvuru yardımcısı nasıl çalışır', so_unter: 'İki seçeneğiniz var. İkisi de ücretsizdir ve <u>hesap gerektirmez</u>.',
    s1a: '<b>Sorunuzu yazın</b>kendi dilinizde: Almanca, Ukraynaca, Rusça, Arapça, Türkçe veya İngilizce. Ek sorular sorabilirsiniz.',
    s1b: '<b>Yapay zekâ resmî metinlerde arar</b>Sosyal Kanun’un İkinci Kitabı’nda, broşürlerde ve Federal İş Ajansı’nın sayfalarında.',
    s1c: '<b>Kaynaklı yanıt</b>Her ifadenin <u>birebir bir alıntısı</u> vardır. Bir şey metinlerde yoksa sohbet botu tahmin etmek yerine bunu söyler.',
    s2a: '<b>Form seçin</b>ilk başvuru veya devam başvurusu – ya da doğrudan bir ek form (Anlage).',
    s2b: '<b>Soru soru</b>Rehberiniz <u>gerçek resmî formdaki</u> yeri gösterir, kendi dilinizde açıklar ve resmî doldurma notunu verir. Ek olarak hangi formlara ihtiyacınız olduğunu not eder.',
    s2c: '<b>Hazır PDF’yi indirin</b>yazdırın, <u>imzalayın</u> ve belgelerinizle birlikte Jobcenter’e teslim edin.',
    a_zeigt: 'Rehber bir formu gösteriyor', a_titel: 'Başvuru doldurma – rehberle',
    a_text: 'Rehberiniz resmî formun <u>her sorusunu</u> sizinle birlikte geçer: ana başvuru, devam başvurusu ve tüm ek formlar, sürüm 10/2026. Arapçada size bir danışman eşlik eder.',
    a_marke1: 'Federal İş Ajansı’nın gerçek formları', a_marke2: 'Girdileriniz cihazınızda kalır', a_los: 'Başvuruyu şimdi doldur',
    w_vorzeile: 'Lütfen okuyun', w_titel: 'Önemli: veri koruma ve notlar',
    w1_titel: 'Gayri resmî – resmî kurum değildir',
    w1_a: 'Başvuru yardımcısı Daniel Hütte’nin <u>özel bir projesidir</u>; Federal İş Ajansı’nın veya herhangi bir Jobcenter’in <u>hizmeti değildir</u>.',
    w1_b: 'Genel bilgi verir, bireysel durumlar için <u>hukuki danışmanlık vermez</u>. Neye hakkınız olduğuna yalnızca Jobcenter’iniz karar verir. Kendi durumunuz için yardımı orada veya bir danışma merkezinde, örneğin bir yardım kuruluşunda alabilirsiniz.',
    w2_titel: 'Bir yapay zekâ ile konuşuyorsunuz',
    w2_a: 'Sohbetteki yanıtları bir insan değil, <u>yapay zekâ</u> (Google’ın Gemini’si, şüphe durumunda Anthropic’in Claude’u) yazar. Form modundaki ipuçlarını önceden bir yapay zekâ yazdı.',
    w2_b: 'Program kodu her ifadenin <u>resmî bir metinde birebir</u> geçtiğini kontrol eder. Yine de hatalar olabilir – önemli bilgileri kontrol edin.',
    w2_c: 'AB Yapay Zekâ Tüzüğü 2024/1689 Madde 50 uyarınca bildirim. Rehber görselleri yapay zekâ ile üretilmiştir ve gerçek kişileri göstermez.',
    w3_titel: 'Veri koruma',
    w3_a: '<b>Soru sorma:</b> sorunuz şifreli olarak bu sunucuya ve yanıtlanmak üzere aracı OpenRouter üzerinden Google’a ve Anthropic’e (ikisi de ABD) gider. Sorunuzun kendisi <u>saklanmaz</u>. Aynı soruların daha ucuza yanıtlanması için yardımcı, sorunun kişisel bilgi içermeyen genel bir kısa hâlini ve kaynaklı yanıtı saklar; kendi bireysel durumunuzla ilgili sorular asla saklanmaz. Bu depo her ay boşaltılır. Ayrıca her isteğin maliyeti saklanır.',
    w3_b: '<b>Başvuru doldurma:</b> girdileriniz <u>cihazınızdan çıkmaz</u>. Doldurulmuş PDF tarayıcınızda oluşturulur.',
    w3_c: 'Hesap yok, çerez yok, reklam yok, ziyaretçi analizi yok, tarayıcıda yabancı yazı tipi veya hizmet yok.',
    w3_d: 'Hesap numarası, e-posta adresi veya telefon numarası içeren sorular reddedilir.',
    w4_titel: 'Hukuki bilgiler',
    w4_a: 'Yalnızca yanıt için gerekli olan ve yalnızca yanıt hazır olana kadar işlenir (Genel Veri Koruma Tüzüğü, Madde 5 ve 6). Madde 15–21’deki haklara, örneğin bilgi alma hakkına sahipsiniz.',
    w4_b: 'Formlar Federal İş Ajansı’nın <u>değiştirilmemiş resmî formlarıdır</u>, sürüm 10/2026, kaynak bağlantısıyla.',
    w4_c: 'Yanıtlar genel bilgidir; Alman Hukuki Hizmetler Kanunu anlamında hukuki hizmet değildir.',
    w4_d: 'Sorumlu', w4_anthropic: 'Anthropic gizlilik bildirimi', w4_verarbeitung: 'OpenRouter, Google ve Anthropic tarafından veri işleme', w4_openrouter: 'OpenRouter gizlilik bildirimi', w4_google: 'Google gizlilik bildirimi',
    c_text: 'Sorunuzu alana yazın. Yanıt yalnızca <u>resmî metinlerden</u> gelir ve her seferinde nerede yazdığını görürsünüz.',
    c_hinweis: 'Lütfen <u>kişisel veri girmeyin</u>. Burada bir <u>yapay zekâ</u> yanıt verir; bağlayıcı kararı Jobcenter’iniz verir.',
    c_kopf: 'Yapay zekâ sohbet botu · kanun ve broşürlerden bilgi', c_feld: 'Sorunuz …', c_feld_name: 'Sorunuz', c_senden: 'Gönder',
    c_person: 'Sohbetteki rehberiniz, yapay zekâ ile üretilmiş görsel',
    v1: ['Ek kazanç', 'Biraz ek para kazanırsam daha az Grundsicherungsgeld mi alırım?'],
    v2: ['Yan giderler', 'Dairenin yan giderlerini (Nebenkosten) kim öder?'],
    v3: ['Kindergeld', 'Grundsicherungsgeld alırken Kindergeld alır mıyım?'],
    antwort_ki: 'Yapay zekâ yanıtı · hukuki danışmanlık değildir',
    h_answered: 'Resmî metinlerden yanıt', h_not_covered: 'Resmî metinlerde bununla ilgili bir şey yok', h_individual_case: 'Bu sizin durumunuza bağlıdır',
    gruss: 'Merhaba. Ben bir yapay zekâ sohbet botuyum. Grundsicherungsgeld hakkında ne öğrenmek istersiniz? Sorunuzu aşağıya yazın veya bir örneğe dokunun.',
    zu_kurz: 'Lütfen biraz daha uzun bir soru yazın.', warte: 'Yanıt aranıyor', fehler_antwort: 'Soru şu anda yanıtlanamadı. Lütfen tekrar deneyin.', nicht_erreichbar: 'Başvuru yardımcısına şu anda ulaşılamıyor. Lütfen birazdan tekrar deneyin.', sprache_wahl: 'Dil seçin',
  },
};

const STORAGE_KEY = 'antragshelfer-sprache';
const LANGUAGES = Object.keys(PAGE_TEXT);
const RIGHT_TO_LEFT = new Set(['ar']);

function stored() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function remember(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    return;
  }
}

function initialLanguage() {
  const wanted = [new URLSearchParams(location.search).get('sprache'), stored(), (navigator.language || 'de').slice(0, 2)];
  return wanted.find((code) => LANGUAGES.includes(code)) || 'de';
}

let current = initialLanguage();

export const language = () => current;
export const direction = (code = current) => (RIGHT_TO_LEFT.has(code) ? 'rtl' : 'ltr');
export const text = (key) => PAGE_TEXT[current][key] ?? PAGE_TEXT.de[key];

function apply() {
  document.documentElement.lang = current;
  document.querySelectorAll('[data-i]').forEach((node) => { node.innerHTML = text(node.dataset.i); });
  document.querySelectorAll('[data-i-attr]').forEach((node) => {
    node.dataset.iAttr.split(';').forEach((pair) => {
      const [attribute, key] = pair.split(':');
      node.setAttribute(attribute, text(key));
    });
  });
  document.querySelectorAll('[data-suggestion]').forEach((button) => {
    const [label, question] = text(button.dataset.suggestion);
    button.textContent = label;
    button.dataset.question = question;
  });
  document.querySelectorAll('[data-direction]').forEach((node) => { node.dir = direction(); });
  document.querySelectorAll('.sprachwahl select').forEach((select) => { select.value = current; });
  window.dispatchEvent(new CustomEvent('pagelanguage', { detail: current }));
}

export function choose(code) {
  if (!LANGUAGES.includes(code)) return;
  current = code;
  remember(code);
  apply();
}

document.querySelectorAll('.sprachwahl select').forEach((select) => {
  select.replaceChildren(...LANGUAGES.map((code) => {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = PAGE_TEXT[code].name;
    option.lang = code;
    return option;
  }));
  select.addEventListener('change', (event) => choose(event.target.value));
});
apply();
