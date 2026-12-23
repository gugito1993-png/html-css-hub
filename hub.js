(() => {
  const STORAGE_KEY = "html-css-arcade-progress";
  const MODULES = {
    html: {
      title: "HTML Basics",
      description: "HTML-ით ვქმნით ვებგვერდის სტრუქტურას. აირჩიე სწორი პასუხი:",
      question: "რომელი ტეგი აღნიშნავს მთავარ სათაურს?",
      answers: ["<h1>", "<head>", "<title>"],
      correctAnswer: 0,
    },
    selectors: {
      title: "CSS Selectors",
      description: "სელექტორი განსაზღვრავს, რომელ ელემენტებს შეეხება CSS წესი.",
      question: "რომელი სელექტორი ირჩევს class=\"card\" ელემენტებს?",
      answers: [".card", "#card", "card"],
      correctAnswer: 0,
    },
  };
  const MODULE_IDS = ["html", "selectors", "flexbox"];
  const XP_PER_MODULE = 50;

  const stage = document.querySelector("#stage");
  const xpValue = document.querySelector("#xp-value");
  const resetButton = document.querySelector("#reset-progress");
  const navButtons = Array.from(document.querySelectorAll(".hub-nav [data-module]"));
  const progressMessage = document.createElement("p");
  let currentModule = null;
  let storageAvailable = true;
  let progress = loadProgress();

  progressMessage.setAttribute("role", "status");
  progressMessage.setAttribute("aria-live", "polite");
  stage.append(progressMessage);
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
      : "პროგრესის localStorage-ში წაკითხვა ან შენახვა ვერ მოხერხდა; ცვლილებები ამ სესიაში დროებითია.";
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
    const isComplete = progress.completed.includes(moduleId);
    stage.innerHTML = `
      <h2>${module.title}</h2>
      <p>${module.description}</p>
      <h3>${module.question}</h3>
      <div class="quiz-options">
        ${module.answers.map((answer, index) => `
          <button type="button" data-answer="${index}" ${isComplete ? "disabled" : ""}>${answer}</button>
        `).join("")}
      </div>
      <p class="quiz-feedback" role="status" aria-live="polite">
        ${isComplete ? `ეს მოდული უკვე დასრულებულია. +${XP_PER_MODULE} XP მიღებულია.` : ""}
      </p>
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

  stage.addEventListener("click", (event) => {
    const answerButton = event.target.closest("[data-answer]");
    if (answerButton && stage.contains(answerButton) && currentModule in MODULES) {
      const module = MODULES[currentModule];
      const feedback = stage.querySelector(".quiz-feedback");
      const answerIndex = Number(answerButton.dataset.answer);

      if (answerIndex !== module.correctAnswer) {
        feedback.textContent = "ჯერ არა — სცადე კიდევ ერთხელ.";
        return;
      }

      const earnedXp = completeModule(currentModule);
      stage.querySelectorAll("[data-answer]").forEach((button) => {
        button.disabled = true;
      });
      feedback.textContent = earnedXp
        ? `სწორია! +${XP_PER_MODULE} XP დაემატა.`
        : storageAvailable
          ? `სწორია! მოდული უკვე დასრულებული იყო.`
          : `სწორია! +${XP_PER_MODULE} XP დაემატა, მაგრამ პროგრესის შენახვა ვერ მოხერხდა.`;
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
