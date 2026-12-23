(() => {
  const STORAGE_KEY = "html-css-arcade-progress";
  const NICKNAME_KEY = "html-css-arcade-nickname";
  const MODULES = {
    html: {
      title: "HTML Basics",
      description: "HTML-ით ვქმნით ვებგვერდის სტრუქტურას. აირჩიე სწორი პასუხი:",
      questions: [
        {
          prompt: "რომელი ტეგი აღნიშნავს გვერდის მთავარ სათაურს?",
          answers: ["<h1>", "<head>", "<title>"],
          correctAnswer: 0,
          hint: "<h1> სათაურის ტეგია; <head> მეტამონაცემებისთვის გამოიყენება.",
          explanation: "<h1> გვერდის მთავარი, ყველაზე მაღალი დონის სათაურია.",
        },
        {
          prompt: "რომელი ელემენტის შიგთავსი ჩანს ვებგვერდის მთავარ ნაწილში?",
          answers: ["<head>", "<body>", "<meta>"],
          correctAnswer: 1,
          hint: "იფიქრე HTML დოკუმენტის იმ ნაწილზე, სადაც გვერდის შიგთავსია.",
          explanation: "<body> შეიცავს გვერდზე ნაჩვენებ ძირითად შიგთავსს.",
        },
        {
          prompt: "რომელი ატრიბუტი უთითებს ბმულის მისამართს?",
          answers: ["src", "href", "alt"],
          correctAnswer: 1,
          hint: "ამ ატრიბუტს <a> ელემენტზე ვწერთ.",
          explanation: "<a href=\"...\"> ელემენტი href-ით განსაზღვრავს ბმულის დანიშნულებას.",
        },
        {
          prompt: "რომელი ატრიბუტი აღწერს სურათს ეკრანის წამკითხველისთვის?",
          answers: ["title", "width", "alt"],
          correctAnswer: 2,
          hint: "მისი სახელი alternative text-ს უკავშირდება.",
          explanation: "alt სურათის ტექსტურ აღწერას იძლევა და ხელმისაწვდომობას აუმჯობესებს.",
        },
        {
          prompt: "რომელი ელემენტი ქმნის დალაგებულობის გარეშე ჩამონათვალს?",
          answers: ["<ol>", "<ul>", "<li>"],
          correctAnswer: 1,
          hint: "<li> ერთ პუნქტს აღნიშნავს; მოძებნე სიის კონტეინერი.",
          explanation: "<ul> ქმნის დალაგებულობის გარეშე სიას, ხოლო <li> — მის პუნქტს.",
        },
        {
          prompt: "რომელი ტეგი გამოიყენება ჩვეულებრივი აბზაცისთვის?",
          answers: ["<p>", "<span>", "<br>"],
          correctAnswer: 0,
          hint: "ტეგის სახელი ინგლისურ სიტყვას paragraph უკავშირდება.",
          explanation: "<p> ელემენტი ტექსტურ აბზაცს აღნიშნავს.",
        },
        {
          prompt: "რომელი ელემენტია სწორი არჩევანი ღილაკისთვის?",
          answers: ["<link>", "<button>", "<label>"],
          correctAnswer: 1,
          hint: "ელემენტის სახელიც მის დანიშნულებას გეუბნება.",
          explanation: "<button> ინტერაქტიულ ღილაკს ქმნის; type ატრიბუტით მისი ქცევის დაზუსტება შეიძლება.",
        },
        {
          prompt: "რომელი სემანტიკური ელემენტი აერთიანებს საიტის ნავიგაციის ბმულებს?",
          answers: ["<nav>", "<footer>", "<aside>"],
          correctAnswer: 0,
          hint: "მისი სახელი navigation-ის შემოკლებაა.",
          explanation: "<nav> ნავიგაციისთვის განკუთვნილ ბმულებს აერთიანებს.",
        },
        {
          prompt: "რა არის HTML5 დოკუმენტის სწორი doctype დეკლარაცია?",
          answers: ["<html5>", "<!doctype html>", "<doctype>"],
          correctAnswer: 1,
          hint: "დეკლარაცია დოკუმენტის დასაწყისში იწერება და ! ნიშნით იწყება.",
          explanation: "<!doctype html> ბრაუზერს ეუბნება, რომ დოკუმენტი თანამედროვე HTML რეჟიმში დაამუშაოს.",
        },
        {
          prompt: "რომელი კოდი აკავშირებს გარე CSS ფაილს HTML გვერდთან?",
          answers: [
            "<link rel=\"stylesheet\" href=\"style.css\">",
            "<style src=\"style.css\">",
            "<css href=\"style.css\">",
          ],
          correctAnswer: 0,
          hint: "გარე სტილების ფაილი <head>-ში link ელემენტით ერთდება.",
          explanation: "<link rel=\"stylesheet\" href=\"...\"> გარე CSS ფაილს აკავშირებს გვერდთან.",
        },
      ],
    },
    selectors: {
      title: "CSS Selectors",
      description: "სელექტორი განსაზღვრავს, რომელ ელემენტებს შეეხება CSS წესი.",
      questions: [
        {
          prompt: "რომელი სელექტორი ირჩევს class=\"card\" ელემენტებს?",
          answers: [".card", "#card", "card"],
          correctAnswer: 0,
          hint: "კლასის სელექტორი წერტილით იწყება.",
          explanation: ".card ირჩევს ყველა ელემენტს, რომელსაც card კლასი აქვს.",
        },
        {
          prompt: "რომელი სელექტორი ირჩევს id=\"menu\" ელემენტს?",
          answers: [".menu", "#menu", "menu"],
          correctAnswer: 1,
          hint: "ID სელექტორი # ნიშნით იწყება.",
          explanation: "#menu ირჩევს menu ID-ის მქონე ელემენტს.",
        },
        {
          prompt: "რომელი სელექტორი ირჩევს ყველა <p> ელემენტს?",
          answers: [".p", "#p", "p"],
          correctAnswer: 2,
          hint: "ელემენტის სახელის სელექტორს წინ სიმბოლო არ სჭირდება.",
          explanation: "p ირჩევს ყველა აბზაცის ელემენტს.",
        },
        {
          prompt: "რომელი სელექტორი ირჩევს .nav ელემენტის შიგნით არსებულ ყველა ბმულს?",
          answers: [".nav a", ".nav > a", "a.nav"],
          correctAnswer: 0,
          hint: "შთამომავალი სელექტორი ელემენტებს შორის დაშორებით იწერება.",
          explanation: ".nav a ირჩევს .nav-ის შიგნით არსებულ ყველა a ელემენტს, არა მხოლოდ პირდაპირ შვილებს.",
        },
        {
          prompt: "რომელი სელექტორი ირჩევს .list-ის მხოლოდ პირდაპირ შვილ <li> ელემენტებს?",
          answers: [".list li", ".list > li", ".list + li"],
          correctAnswer: 1,
          hint: "პირდაპირი შვილის კომბინატორი მეტობის ნიშნით იწერება.",
          explanation: ".list > li ირჩევს მხოლოდ .list-ის პირდაპირ შვილ li ელემენტებს.",
        },
        {
          prompt: "რომელი სელექტორი მოქმედებს ბმულზე მაუსის მიტანისას?",
          answers: ["a::hover", "a:hover", "a.hover"],
          correctAnswer: 1,
          hint: "მაუსის მდგომარეობა pseudo-class-ია და ერთი ორწერტილით იწერება.",
          explanation: "a:hover არის pseudo-class, რომელიც ბმულს მაუსის მიტანისას ირჩევს.",
        },
        {
          prompt: "როგორ მივანიჭოთ ერთი CSS წესი ერთდროულად h1-სა და h2-ს?",
          answers: ["h1, h2", "h1 h2", "h1 + h2"],
          correctAnswer: 0,
          hint: "სელექტორების ჯგუფში მათ მძიმე გამოყოფს.",
          explanation: "h1, h2 ჯგუფური სელექტორია და ორივე ელემენტს ერთ წესს უმოქმედებს.",
        },
        {
          prompt: "რომელი სელექტორი ირჩევს type=\"email\" ატრიბუტის მქონე input-ს?",
          answers: ["input.email", "input[type=\"email\"]", "input#email"],
          correctAnswer: 1,
          hint: "ატრიბუტის სელექტორი კვადრატულ ფრჩხილებში იწერება.",
          explanation: "input[type=\"email\"] ზუსტად ამ ატრიბუტისა და მნიშვნელობის მქონე input-ს ირჩევს.",
        },
        {
          prompt: "რომელი სელექტორის სპეციფიკურობაა უფრო მაღალი?",
          answers: [".panel", "#panel", "ორივეს ერთნაირი აქვს"],
          correctAnswer: 1,
          hint: "ID-ის სპეციფიკურობა კლასისაზე მაღალია.",
          explanation: "#panel-ს უფრო მაღალი სპეციფიკურობა აქვს, ვიდრე .panel-ს.",
        },
        {
          prompt: "რომელი სელექტორი ირჩევს მხოლოდ class=\"active\" აბზაცებს?",
          answers: [".active p", "p .active", "p.active"],
          correctAnswer: 2,
          hint: "ელემენტისა და მისი კლასის სელექტორები ერთმანეთის გვერდით იწერება.",
          explanation: "p.active ირჩევს p ელემენტებს, რომლებსაც active კლასი თავად აქვთ.",
        },
      ],
    },
  };
  const HTML_LOCATIONS = [
    {
      title: "კოდის კარიბჭე",
      summary: "დოკუმენტის ჩონჩხი",
      explanation: "HTML დოკუმენტს აქვს ძირითადი ჩონჩხი: doctype მიუთითებს HTML-ის ვერსიას, head ინახავს გვერდის ინფორმაციას, body კი მის ხილულ შიგთავსს.",
      code: `<!doctype html>
<html lang="ka">
  <head>
    <title>ჩემი გვერდი</title>
  </head>
  <body>
    <h1>გამარჯობა!</h1>
  </body>
</html>`,
      questionIndices: [8, 1],
    },
    {
      title: "ტექსტის ბილიკი",
      summary: "სათაურები და შიგთავსი",
      explanation: "სათაურები შიგთავსს იერარქიას აძლევს. p ქმნის აბზაცს, ul და li — ჩამონათვალს, button კი მოქმედების ღილაკს.",
      code: `<h1>ჩემი თავგადასავალი</h1>
<p>დღეს HTML-ს ვსწავლობ.</p>
<ul>
  <li>ვკითხულობ</li>
  <li>ვვარჯიშობ</li>
</ul>
<button type="button">გაგრძელება</button>`,
      questionIndices: [0, 5, 4, 6],
    },
    {
      title: "ბმულებისა და სურათების ტყე",
      summary: "href და alt",
      explanation: "a ელემენტის href ატრიბუტი მიუთითებს ბმულის მისამართს. img-ის alt ატრიბუტი სურათს ტექსტურად აღწერს მათთვის, ვინც მას ვერ ხედავს.",
      code: `<a href="https://example.com">მოგზაურობა</a>
<img src="map.png" alt="ტყის რუკა">`,
      questionIndices: [2, 3],
    },
    {
      title: "სემანტიკის ხიდი",
      summary: "ნავიგაცია და სტილები",
      explanation: "სემანტიკური ელემენტები შიგთავსის დანიშნულებას აღწერს. nav ნავიგაციის ბმულებს აერთიანებს, ხოლო link head-ში გარე CSS ფაილს უკავშირებს.",
      code: `<head>
  <link rel="stylesheet" href="style.css">
</head>
<nav>
  <a href="#start">დასაწყისი</a>
</nav>`,
      questionIndices: [7, 9],
    },
  ];
  const HTML_BOSS_QUESTIONS = [
    {
      prompt: "რომელი რიგი ქმნის სწორ HTML დოკუმენტის დასაწყისს?",
      answers: ["<body> შემდეგ <!doctype html>", "<!doctype html> შემდეგ <html>", "<head> შემდეგ <html>"],
      correctAnswer: 1,
      hint: "დოკუმენტი doctype დეკლარაციით იწყება, შემდეგ მოდის html ელემენტი.",
      explanation: "სწორი სტრუქტურა doctype-ით იწყება და შემდეგ html ელემენტს ხსნის.",
    },
    {
      prompt: "სად უნდა მოვათავსოთ გვერდზე ხილული სათაური და აბზაცი?",
      answers: ["<head>-ში", "<body>-ში", "<title>-ში"],
      correctAnswer: 1,
      hint: "ხილული შიგთავსი body ელემენტში იწერება.",
      explanation: "გვერდზე ნაჩვენები სათაურები და აბზაცები body-ს ნაწილია.",
    },
    {
      prompt: "რომელი წყვილი სწორად აკავშირებს ბმულის მისამართსა და სურათის აღწერას?",
      answers: ["ბმული: alt; სურათი: href", "ბმული: href; სურათი: alt", "ორივესთვის: src"],
      correctAnswer: 1,
      hint: "href a ელემენტზე გამოიყენება, alt კი სურათის ტექსტური აღწერაა.",
      explanation: "ბმულის დანიშნულება href-ით იწერება; img-ის აღწერა — alt-ით.",
    },
    {
      prompt: "რომელი არჩევანი აერთიანებს სიას სემანტიკურად სწორად?",
      answers: ["<ul><li>პუნქტი</li></ul>", "<p><ul>პუნქტი</ul></p>", "<li><ol>პუნქტი</ol></li>"],
      correctAnswer: 0,
      hint: "სიის კონტეინერი li პუნქტებს უნდა შეიცავდეს.",
      explanation: "ul ან ol სიის კონტეინერია, li კი მისი თითოეული პუნქტი.",
    },
    {
      prompt: "რა არის სწორი გზა CSS ფაილის დასაკავშირებლად და ნავიგაციის აღსანიშნავად?",
      answers: [
        "link ელემენტი head-ში; ნავიგაციისთვის nav",
        "style ელემენტი body-ში; ნავიგაციისთვის footer",
        "css ელემენტი head-ში; ნავიგაციისთვის aside",
      ],
      correctAnswer: 0,
      hint: "გარე სტილების ფაილს link აკავშირებს; nav ნავიგაციის სემანტიკური ელემენტია.",
      explanation: "link rel=\"stylesheet\" head-ში CSS-ს უკავშირებს, nav კი ნავიგაციის არეს აღნიშნავს.",
    },
  ];
  const MODULE_IDS = ["html", "selectors", "flexbox"];
  const XP_PER_MODULE = 50;

  const stage = document.querySelector("#stage");
  const xpValue = document.querySelector("#xp-value");
  const resetButton = document.querySelector("#reset-progress");
  const nicknameForm = document.querySelector("#nickname-form");
  const nicknameInput = document.querySelector("#nickname-input");
  const nicknameValue = document.querySelector("#nickname-value");
  const nicknameFeedback = document.querySelector("#nickname-feedback");
  const navButtons = Array.from(document.querySelectorAll(".hub-nav [data-module]"));
  const progressMessage = document.createElement("p");
  let currentModule = null;
  let currentQuestionIndex = 0;
  let answeredCurrentQuestion = false;
  let currentLocation = null;
  let currentLocationQuestionIndex = 0;
  let answeredHtmlQuestion = false;
  let storageAvailable = true;
  let progress = loadProgress();
  let nickname = loadNickname();

  progressMessage.setAttribute("role", "status");
  progressMessage.setAttribute("aria-live", "polite");
  stage.append(progressMessage);
  nicknameInput.value = nickname;
  nicknameValue.textContent = nickname;
  renderProgress();

  function emptyProgress() {
    return {
      xp: 0,
      completed: [],
      htmlAdventure: { completedLessons: [], bossPassed: false },
    };
  }

  function loadProgress() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return emptyProgress();

      const parsed = JSON.parse(saved);
      const savedAdventure = parsed && parsed.htmlAdventure;
      if (
        !parsed ||
        !Number.isFinite(parsed.xp) ||
        parsed.xp < 0 ||
        !Array.isArray(parsed.completed) ||
        parsed.completed.some((id) => !MODULE_IDS.includes(id)) ||
        (savedAdventure &&
          (!Array.isArray(savedAdventure.completedLessons) ||
            savedAdventure.completedLessons.some((index) => !Number.isInteger(index) || index < 0 || index >= HTML_LOCATIONS.length) ||
            typeof savedAdventure.bossPassed !== "boolean"))
      ) {
        throw new Error("Saved progress has an invalid format.");
      }

      return {
        xp: parsed.xp,
        completed: Array.from(new Set(parsed.completed)),
        htmlAdventure: savedAdventure
          ? {
              completedLessons: Array.from(new Set(savedAdventure.completedLessons)),
              bossPassed: savedAdventure.bossPassed,
            }
          : { completedLessons: [], bossPassed: false },
      };
    } catch (error) {
      storageAvailable = false;
      console.error("Could not load Arcade Hub progress.", error);
      return emptyProgress();
    }
  }

  function loadNickname() {
    try {
      return window.localStorage.getItem(NICKNAME_KEY) || "Player";
    } catch (error) {
      storageAvailable = false;
      console.error("Could not load Arcade Hub nickname.", error);
      return "Player";
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      storageAvailable = true;
      return true;
    } catch (error) {
      storageAvailable = false;
      console.error("Could not save Arcade Hub progress.", error);
      return false;
    }
  }

  function renderProgress() {
    xpValue.textContent = String(progress.xp);

    navButtons.forEach((button) => {
      const complete = progress.completed.includes(button.dataset.module);
      button.setAttribute("aria-current", button.dataset.module === currentModule ? "true" : "false");
      button.setAttribute("aria-label", `${button.textContent.trim()}${complete ? ", დასრულებულია" : ""}`);
    });

    progressMessage.textContent = storageAvailable
      ? ""
      : "მონაცემების localStorage-ში წაკითხვა ან შენახვა ვერ მოხერხდა; ცვლილებები ამ სესიაში დროებითია.";
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  }

  function completeModule(moduleId) {
    if (!MODULE_IDS.includes(moduleId) || progress.completed.includes(moduleId)) return false;

    progress.completed.push(moduleId);
    progress.xp += XP_PER_MODULE;
    const saved = saveProgress();
    renderProgress();
    return saved;
  }

  function renderQuiz(moduleId) {
    const module = MODULES[moduleId];
    const question = module.questions[currentQuestionIndex];
    answeredCurrentQuestion = false;
    stage.innerHTML = `
      <h2>${escapeHtml(module.title)}</h2>
      <p>${escapeHtml(module.description)}</p>
      <p class="quiz-progress">კითხვა ${currentQuestionIndex + 1} / ${module.questions.length}</p>
      <h3>${escapeHtml(question.prompt)}</h3>
      <div class="quiz-options">
        ${question.answers.map((answer, index) => `
          <button type="button" data-answer="${index}">${escapeHtml(answer)}</button>
        `).join("")}
      </div>
      <p class="quiz-feedback" role="status" aria-live="polite"></p>
      <button class="quiz-next" type="button" data-action="next-question" hidden>
        ${currentQuestionIndex === module.questions.length - 1 ? "მოდულის დასრულება" : "შემდეგი კითხვა"}
      </button>
    `;
    stage.append(progressMessage);
  }

  function getNextHtmlLocation() {
    let nextLocation = 0;
    while (
      nextLocation < HTML_LOCATIONS.length &&
      progress.htmlAdventure.completedLessons.includes(nextLocation)
    ) {
      nextLocation += 1;
    }
    return nextLocation;
  }

  function isHtmlLocationUnlocked(index) {
    return progress.htmlAdventure.bossPassed || index <= getNextHtmlLocation();
  }

  function renderHtmlMap() {
    currentLocation = null;
    const nextLocation = getNextHtmlLocation();
    const locations = [
      ...HTML_LOCATIONS,
      { title: "დიდი შემაჯამებელი ტესტი", summary: "ბოს-ტესტი · ყველა წინა თემა" },
    ];
    const completedCount =
      progress.htmlAdventure.completedLessons.length + Number(progress.htmlAdventure.bossPassed);

    stage.innerHTML = `
      <div class="html-adventure">
        <p class="adventure-kicker">HTML ADVENTURE</p>
        <h2>HTML-ის დაკარგული სამყარო</h2>
        <p>გმირს თითოეულ ლოკაციაზე ახალი ცოდნა დააგროვებინე. ჯერ ახსნა, შემდეგ სავარჯიშოები!</p>
        <p class="adventure-progress">გავლილია ${completedCount} / ${locations.length} ლოკაცია</p>
        <div class="adventure-map-scene">
          <svg class="adventure-trail" viewBox="0 0 300 760" preserveAspectRatio="none" aria-hidden="true">
            <path d="M150 760 L150 665 L65 665 L65 520 L235 520 L235 375 L75 375 L75 230 L225 230 L225 95 L145 95 L145 0" fill="none" stroke="#34402b" stroke-width="46" stroke-linecap="square" stroke-linejoin="miter" />
            <path d="M150 760 L150 665 L65 665 L65 520 L235 520 L235 375 L75 375 L75 230 L225 230 L225 95 L145 95 L145 0" fill="none" stroke="#c4b998" stroke-width="34" stroke-linecap="square" stroke-linejoin="miter" />
            <path d="M150 760 L150 665 L65 665 L65 520 L235 520 L235 375 L75 375 L75 230 L225 230 L225 95 L145 95 L145 0" fill="none" stroke="#e5dcc0" stroke-width="2" stroke-dasharray="8 12" />
          </svg>
          <ol class="adventure-map" aria-label="HTML თავგადასავლის ლოკაციები">
            ${locations.map((location, index) => {
              const isBoss = index === HTML_LOCATIONS.length;
              const isComplete = isBoss
                ? progress.htmlAdventure.bossPassed
                : progress.htmlAdventure.completedLessons.includes(index);
              const isUnlocked = isHtmlLocationUnlocked(index);
              const isCurrent = !isComplete && index === nextLocation;
              const state = isComplete ? "დასრულებულია" : isUnlocked ? "ხელმისაწვდომია" : "ჩაკეტილია";
              const symbol = isComplete ? "✓" : !isUnlocked ? "🔒" : isCurrent ? "🧙" : isBoss ? "★" : String(index + 1);
              return `
                <li class="adventure-node${isComplete ? " is-complete" : ""}${isCurrent ? " is-current" : ""}${isBoss ? " is-boss" : ""}${!isUnlocked ? " is-locked" : ""}">
                  <button type="button" data-html-action="open-location" data-location="${index}" aria-label="ლოკაცია ${index + 1}: ${escapeHtml(location.title)} — ${state}" ${isUnlocked ? "" : "disabled"}>
                    <span class="adventure-node-icon" aria-hidden="true">${symbol}</span>
                    <span class="adventure-node-copy">
                      <strong>${escapeHtml(location.title)}</strong>
                      <small>${escapeHtml(location.summary)}</small>
                    </span>
                  </button>
                </li>
              `;
            }).join("")}
          </ol>
        </div>
        <p class="adventure-map-hint">შემდეგი ლოკაცია გაიხსნება სავარჯიშოების დასრულების შემდეგ. ბოს-ტესტზე გაქვს შეუზღუდავი ცდები და მინიშნებები.</p>
      </div>
    `;
    stage.append(progressMessage);
  }

  function openHtmlLocation(index) {
    if (!Number.isInteger(index) || index < 0 || index > HTML_LOCATIONS.length || !isHtmlLocationUnlocked(index)) {
      return;
    }

    currentLocation = index;
    currentLocationQuestionIndex = 0;
    if (index === HTML_LOCATIONS.length) {
      renderHtmlBossIntro();
    } else {
      renderHtmlLesson();
    }
  }

  function renderHtmlLesson() {
    const location = HTML_LOCATIONS[currentLocation];
    stage.innerHTML = `
      <div class="html-adventure">
        <button class="adventure-back" type="button" data-html-action="map">← რუკაზე დაბრუნება</button>
        <p class="adventure-kicker">ლოკაცია ${currentLocation + 1} / ${HTML_LOCATIONS.length}</p>
        <h2>${escapeHtml(location.title)}</h2>
        <p>${escapeHtml(location.explanation)}</p>
        <pre class="adventure-code"><code>${escapeHtml(location.code)}</code></pre>
        <p class="adventure-callout">ჯერ გაიაზრე მაგალითი; შემდეგ უპასუხე ${location.questionIndices.length} სავარჯიშოს.</p>
        <button type="button" data-html-action="start-lesson">სავარჯიშოების დაწყება</button>
      </div>
    `;
    stage.append(progressMessage);
  }

  function renderHtmlBossIntro() {
    stage.innerHTML = `
      <div class="html-adventure">
        <button class="adventure-back" type="button" data-html-action="map">← რუკაზე დაბრუნება</button>
        <p class="adventure-kicker">BOSS CHECKPOINT · 05</p>
        <h2>HTML-ის მცველი</h2>
        <p>შეაჯამე გავლილი ოთხი ლოკაცია და უპასუხე ხუთ რთულ კითხვას. შეცდომისას მიიღებ მინიშნებას და შეგიძლია თავიდან სცადო.</p>
        <ul class="adventure-recap">
          ${HTML_LOCATIONS.map((location) => `<li>${escapeHtml(location.summary)}</li>`).join("")}
        </ul>
        <button type="button" data-html-action="start-boss">ბოს-ტესტის დაწყება</button>
      </div>
    `;
    stage.append(progressMessage);
  }

  function getCurrentHtmlQuestion() {
    if (currentLocation === HTML_LOCATIONS.length) {
      return HTML_BOSS_QUESTIONS[currentLocationQuestionIndex];
    }

    const questionIndex = HTML_LOCATIONS[currentLocation].questionIndices[currentLocationQuestionIndex];
    return MODULES.html.questions[questionIndex];
  }

  function getHtmlQuestionCount() {
    return currentLocation === HTML_LOCATIONS.length
      ? HTML_BOSS_QUESTIONS.length
      : HTML_LOCATIONS[currentLocation].questionIndices.length;
  }

  function renderHtmlQuestion() {
    const question = getCurrentHtmlQuestion();
    const questionCount = getHtmlQuestionCount();
    const isBoss = currentLocation === HTML_LOCATIONS.length;
    answeredHtmlQuestion = false;
    stage.innerHTML = `
      <div class="html-adventure">
        <button class="adventure-back" type="button" data-html-action="map">← რუკაზე დაბრუნება</button>
        <p class="adventure-kicker">${isBoss ? "BOSS TEST" : `ლოკაცია ${currentLocation + 1} · სავარჯიშო`}</p>
        <p class="quiz-progress">კითხვა ${currentLocationQuestionIndex + 1} / ${questionCount}</p>
        <h2>${escapeHtml(question.prompt)}</h2>
        <div class="quiz-options">
          ${question.answers.map((answer, index) => `
            <button type="button" data-html-answer="${index}">${escapeHtml(answer)}</button>
          `).join("")}
        </div>
        <p class="quiz-feedback" role="status" aria-live="polite"></p>
        <button type="button" data-html-action="next-question" hidden>
          ${currentLocationQuestionIndex === questionCount - 1 ? isBoss ? "ტესტის დასრულება" : "ლოკაციის დასრულება" : "შემდეგი კითხვა"}
        </button>
      </div>
    `;
    stage.append(progressMessage);
  }

  function completeHtmlLesson() {
    if (!progress.htmlAdventure.completedLessons.includes(currentLocation)) {
      progress.htmlAdventure.completedLessons.push(currentLocation);
      progress.htmlAdventure.completedLessons.sort((first, second) => first - second);
    }

    const saved = saveProgress();
    const location = HTML_LOCATIONS[currentLocation];
    stage.innerHTML = `
      <div class="html-adventure adventure-complete">
        <p class="adventure-kicker">ლოკაცია დასრულებულია</p>
        <h2>${escapeHtml(location.title)} — გავლილია!</h2>
        <p>${saved ? "კარგად იმუშავე! რუკაზე შემდეგი ლოკაცია გაიხსნა." : "ლოკაცია გავლილია ამ სესიაში, მაგრამ პროგრესის შენახვა ვერ მოხერხდა."}</p>
        <button type="button" data-html-action="map">რუკაზე დაბრუნება</button>
      </div>
    `;
    stage.append(progressMessage);
    renderProgress();
  }

  function completeHtmlBoss() {
    const wasCompletedBefore = progress.completed.includes("html");
    progress.htmlAdventure.bossPassed = true;
    const saved = wasCompletedBefore ? saveProgress() : completeModule("html");
    const reward = wasCompletedBefore
      ? "ბოს-ტესტი თავიდან გაიარე; მოდულის XP უკვე მიღებული გქონდა."
      : saved
        ? `გამარჯვება! +${XP_PER_MODULE} XP დაემატა.`
        : "გამარჯვება! XP ამ სესიაში დაემატა, მაგრამ შენახვა ვერ მოხერხდა.";

    stage.innerHTML = `
      <div class="html-adventure adventure-complete">
        <p class="adventure-kicker">BOSS DEFEATED</p>
        <h2>HTML-ის მცველი დამარცხებულია!</h2>
        <p>${reward}</p>
        <button type="button" data-html-action="map">რუკაზე დაბრუნება</button>
      </div>
    `;
    stage.append(progressMessage);
    renderProgress();
  }

  function renderQuizCompletion(moduleId, wasCompletedBefore, saved) {
    const status = wasCompletedBefore
      ? "მოდული თავიდან გაიარე; დამატებითი XP არ გაიცემა."
      : saved
        ? `შესანიშნავია! +${XP_PER_MODULE} XP დაემატა.`
        : `მოდული დასრულდა და XP ამ სესიაში დაემატა, მაგრამ localStorage-ში შენახვა ვერ მოხერხდა.`;
    stage.innerHTML = `
      <h2>${escapeHtml(MODULES[moduleId].title)} — დასრულებულია!</h2>
      <p>${status}</p>
      <button type="button" data-action="replay-quiz">თავიდან თამაში</button>
    `;
    stage.append(progressMessage);
  }

  function renderFlexboxIntro() {
    stage.innerHTML = `
      <h2>Flexbox Arena</h2>
      <p>მოემზადე flex კონტეინერისა და ელემენტების განლაგების გამოწვევისთვის.</p>
      <button type="button" data-action="start-flex-game">თამაშის დაწყება</button>
      <p class="quiz-feedback" role="status" aria-live="polite"></p>
    `;
    stage.append(progressMessage);
    if (progress.completed.includes("flexbox")) {
      stage.querySelector(".quiz-feedback").textContent = `ეს მოდული დასრულებულია. +${XP_PER_MODULE} XP მიღებულია.`;
    }
  }

  function selectModule(moduleId) {
    if (!MODULE_IDS.includes(moduleId)) return;
    currentModule = moduleId;

    if (moduleId === "html") {
      renderHtmlMap();
    } else if (MODULES[moduleId]) {
      currentLocation = null;
      currentQuestionIndex = 0;
      renderQuiz(moduleId);
    } else {
      currentLocation = null;
      renderFlexboxIntro();
    }

    renderProgress();
    if (moduleId === "flexbox") {
      window.dispatchEvent(new CustomEvent("arcade:module-selected", { detail: { moduleId } }));
    }
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", () => selectModule(button.dataset.module));
  });

  nicknameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nextNickname = nicknameInput.value.trim();
    const nicknameLength = Array.from(nextNickname).length;

    if (nicknameLength < 2 || nicknameLength > 20 || /[\u0000-\u001f\u007f]/.test(nextNickname)) {
      nicknameFeedback.textContent = "Nickname უნდა იყოს 2-20 სიმბოლო და არ უნდა შეიცავდეს საკონტროლო ნიშნებს.";
      return;
    }

    try {
      window.localStorage.setItem(NICKNAME_KEY, nextNickname);
      nickname = nextNickname;
      nicknameValue.textContent = nickname;
      nicknameInput.value = nickname;
      nicknameFeedback.textContent = "Nickname შენახულია.";
    } catch (error) {
      storageAvailable = false;
      console.error("Could not save Arcade Hub nickname.", error);
      nicknameFeedback.textContent = "Nickname-ის შენახვა ვერ მოხერხდა.";
      renderProgress();
    }
  });

  stage.addEventListener("click", (event) => {
    const htmlAnswerButton = event.target.closest("[data-html-answer]");
    if (htmlAnswerButton && stage.contains(htmlAnswerButton) && currentModule === "html" && !answeredHtmlQuestion) {
      const question = getCurrentHtmlQuestion();
      const feedback = stage.querySelector(".quiz-feedback");
      const answerIndex = Number(htmlAnswerButton.dataset.htmlAnswer);

      if (answerIndex !== question.correctAnswer) {
        feedback.textContent = `ჯერ არა. ${question.hint}`;
        return;
      }

      answeredHtmlQuestion = true;
      stage.querySelectorAll("[data-html-answer]").forEach((button) => {
        button.disabled = true;
      });
      feedback.textContent = `სწორია! ${question.explanation}`;
      stage.querySelector('[data-html-action="next-question"]').hidden = false;
      return;
    }

    const htmlAction = event.target.closest("[data-html-action]");
    if (htmlAction && stage.contains(htmlAction)) {
      const action = htmlAction.dataset.htmlAction;
      if (action === "map") {
        renderHtmlMap();
      } else if (action === "open-location") {
        openHtmlLocation(Number(htmlAction.dataset.location));
      } else if (action === "start-lesson" || action === "start-boss") {
        currentLocationQuestionIndex = 0;
        renderHtmlQuestion();
      } else if (action === "next-question" && answeredHtmlQuestion) {
        if (currentLocationQuestionIndex < getHtmlQuestionCount() - 1) {
          currentLocationQuestionIndex += 1;
          renderHtmlQuestion();
        } else if (currentLocation === HTML_LOCATIONS.length) {
          completeHtmlBoss();
        } else {
          completeHtmlLesson();
        }
      }
      return;
    }

    const answerButton = event.target.closest("[data-answer]");
    if (answerButton && stage.contains(answerButton) && currentModule === "selectors" && !answeredCurrentQuestion) {
      const question = MODULES[currentModule].questions[currentQuestionIndex];
      const feedback = stage.querySelector(".quiz-feedback");
      const answerIndex = Number(answerButton.dataset.answer);

      if (answerIndex !== question.correctAnswer) {
        feedback.textContent = `ჯერ არა. ${question.hint}`;
        return;
      }

      answeredCurrentQuestion = true;
      stage.querySelectorAll("[data-answer]").forEach((button) => {
        button.disabled = true;
      });
      feedback.textContent = `სწორია! ${question.explanation}`;
      stage.querySelector('[data-action="next-question"]').hidden = false;
      return;
    }

    if (event.target.closest('[data-action="next-question"]') && answeredCurrentQuestion) {
      if (currentQuestionIndex < MODULES[currentModule].questions.length - 1) {
        currentQuestionIndex += 1;
        renderQuiz(currentModule);
      } else {
        const wasCompletedBefore = progress.completed.includes(currentModule);
        const saved = completeModule(currentModule);
        renderQuizCompletion(currentModule, wasCompletedBefore, saved);
      }
      return;
    }

    if (event.target.closest('[data-action="replay-quiz"]')) {
      currentQuestionIndex = 0;
      renderQuiz(currentModule);
      return;
    }

    if (event.target.closest('[data-action="start-flex-game"]')) {
      window.dispatchEvent(new CustomEvent("arcade:flexbox-start"));
      const feedback = stage.querySelector(".quiz-feedback");
      if (feedback && !progress.completed.includes("flexbox")) {
        feedback.textContent = "Flexbox Arena იტვირთება...";
      }
    }
  });

  resetButton.addEventListener("click", () => {
    progress = emptyProgress();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      storageAvailable = true;
    } catch (error) {
      storageAvailable = false;
      console.error("Could not reset Arcade Hub progress.", error);
    }
    renderProgress();
    if (currentModule) selectModule(currentModule);
  });

  window.ArcadeHub = {
    completeModule,
    getProgress: () => ({ xp: progress.xp, completed: [...progress.completed] }),
  };
})();
