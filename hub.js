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
    return { xp: 0, completed: [] };
  }

  function loadProgress() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return emptyProgress();

      const parsed = JSON.parse(saved);
      if (
        !parsed ||
        !Number.isFinite(parsed.xp) ||
        parsed.xp < 0 ||
        !Array.isArray(parsed.completed) ||
        parsed.completed.some((id) => !MODULE_IDS.includes(id))
      ) {
        throw new Error("Saved progress has an invalid format.");
      }

      return {
        xp: parsed.xp,
        completed: Array.from(new Set(parsed.completed)),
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

    if (MODULES[moduleId]) {
      renderQuiz(moduleId);
    } else {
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
    const answerButton = event.target.closest("[data-answer]");
    if (answerButton && stage.contains(answerButton) && currentModule in MODULES && !answeredCurrentQuestion) {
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
