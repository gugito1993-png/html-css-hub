(() => {
  const stage = document.querySelector("#stage");
  const challenges = [
    {
      level: "01 / დამწყები",
      title: "ცენტრში შეკრება",
      goal: "სამივე ბლოკი ერთ მწკრივში მოათავსე და კონტეინერის ცენტრში გაასწორე.",
      answer: { direction: "row", justify: "center", align: "center" },
    },
    {
      level: "02 / საშუალო",
      title: "ვერტიკალური რიგი",
      goal: "ბლოკები სვეტად დაალაგე, თანაბრად გაანაწილე ზემოდან ქვემოთ და ჰორიზონტალურად ცენტრში მოაქციე.",
      answer: { direction: "column", justify: "space-between", align: "center" },
    },
    {
      level: "03 / გამოწვევა",
      title: "ქვედა ზოლი",
      goal: "ბლოკები ერთ მწკრივში თანაბრად გაანაწილე და კონტეინერის ქვედა კიდესთან გაასწორე.",
      answer: { direction: "row", justify: "space-between", align: "flex-end" },
    },
    {
      level: "04 / გამოწვევა",
      title: "უკუღმა მწკრივი",
      goal: "ბლოკები მარჯვნიდან მარცხნივ დაალაგე, ჯგუფი ჰორიზონტალურად ცენტრში მოაქციე და ზედა კიდესთან გაასწორე.",
      answer: { direction: "row-reverse", justify: "center", align: "flex-start" },
    },
    {
      level: "05 / გამოწვევა",
      title: "ქვემოდან ზემოთ",
      goal: "ბლოკები ქვემოდან ზემოთ სვეტად დაალაგე, ვერტიკალურად თანაბრად გაანაწილე და მარცხენა კიდესთან გაასწორე.",
      answer: { direction: "column-reverse", justify: "space-around", align: "flex-start" },
    },
    {
      level: "06 / საშუალო",
      title: "ჰაეროვანი რიგი",
      goal: "ბლოკები ერთ მწკრივში space-around-ით გაანაწილე და ვერტიკალურად ცენტრში მოაქციე.",
      answer: { direction: "row", justify: "space-around", align: "center" },
    },
    {
      level: "07 / საშუალო",
      title: "ქვედა მარჯვენა კუთხე",
      goal: "ბლოკები სვეტად დაალაგე; ჯგუფი ქვედა და მარჯვენა კიდეებთან მიიტანე.",
      answer: { direction: "column", justify: "flex-end", align: "flex-end" },
    },
    {
      level: "08 / გამოწვევა",
      title: "საპირისპირო განაწილება",
      goal: "ბლოკები მარჯვნიდან მარცხნივ გაუშვი, თანაბრად გაანაწილე და ვერტიკალურად ცენტრში მოაქციე.",
      answer: { direction: "row-reverse", justify: "space-between", align: "center" },
    },
    {
      level: "09 / გამოწვევა",
      title: "მარჯვენა სვეტი",
      goal: "ბლოკები ქვემოდან ზემოთ სვეტად დაალაგე, ვერტიკალურად ცენტრში მოაქციე და მარჯვენა კიდესთან გაასწორე.",
      answer: { direction: "column-reverse", justify: "center", align: "flex-end" },
    },
    {
      level: "10 / ფინალი",
      title: "სრული გაწელვა",
      goal: "ბლოკები ერთ მწკრივში ჰორიზონტალურად ცენტრში მოაქციე და ვერტიკალურად გაწელე.",
      answer: { direction: "row", justify: "center", align: "stretch" },
    },
  ];

  window.addEventListener("arcade:flexbox-start", startGame);
  stage.addEventListener("change", (event) => {
    if (event.target.matches(".flex-controls select")) updatePreview();
  });
  stage.addEventListener("click", (event) => {
    const action = event.target.closest("[data-flex-action]");
    if (!action || !stage.contains(action)) return;

    if (action.dataset.flexAction === "check") {
      checkChallenge();
    } else if (action.dataset.flexAction === "next") {
      if (currentChallenge === challenges.length - 1) {
        renderCompletion();
      } else {
        currentChallenge += 1;
        renderChallenge();
      }
    } else if (action.dataset.flexAction === "restart") {
      currentChallenge = 0;
      renderChallenge();
    }
  });

  let currentChallenge = 0;

  function startGame() {
    currentChallenge = 0;
    renderChallenge();
  }

  function renderChallenge() {
    const challenge = challenges[currentChallenge];
    stage.innerHTML = `
      <div class="flex-game">
        <p class="flex-game-level">${challenge.level}</p>
        <h2>${challenge.title}</h2>
        <p>${challenge.goal}</p>
        <div class="flex-game-layout">
          <div class="flex-preview-wrap">
            <h3>შენი განლაგება</h3>
            <div class="flex-preview" aria-label="Flexbox განლაგების ცოცხალი წინასწარი ნახვა">
              <span class="flex-item">1</span>
              <span class="flex-item">2</span>
              <span class="flex-item">3</span>
            </div>
            <code class="flex-code" aria-live="polite"></code>
          </div>
          <div class="flex-controls">
            <label>
              flex-direction
              <select data-setting="direction">
                <option value="row">row</option>
                <option value="row-reverse">row-reverse</option>
                <option value="column">column</option>
                <option value="column-reverse">column-reverse</option>
              </select>
            </label>
            <label>
              justify-content
              <select data-setting="justify">
                <option value="flex-start">flex-start</option>
                <option value="center">center</option>
                <option value="flex-end">flex-end</option>
                <option value="space-between">space-between</option>
                <option value="space-around">space-around</option>
              </select>
            </label>
            <label>
              align-items
              <select data-setting="align">
                <option value="stretch">stretch</option>
                <option value="flex-start">flex-start</option>
                <option value="center">center</option>
                <option value="flex-end">flex-end</option>
              </select>
            </label>
            <button type="button" data-flex-action="check">შემოწმება</button>
            <button type="button" data-flex-action="next" hidden>შემდეგი დონე</button>
          </div>
        </div>
        <p class="flex-feedback" role="status" aria-live="polite">შეცვალე CSS მნიშვნელობები და უყურე განლაგების ცვლილებას.</p>
      </div>
    `;
    updatePreview();
  }

  function updatePreview() {
    const values = readSettings();
    const preview = stage.querySelector(".flex-preview");
    const code = stage.querySelector(".flex-code");
    if (!preview || !code) return;

    preview.style.flexDirection = values.direction;
    preview.style.justifyContent = values.justify;
    preview.style.alignItems = values.align;
    code.textContent = `display: flex;\nflex-direction: ${values.direction};\njustify-content: ${values.justify};\nalign-items: ${values.align};`;
  }

  function readSettings() {
    return Object.fromEntries(
      Array.from(stage.querySelectorAll(".flex-controls select")).map((select) => [
        select.dataset.setting,
        select.value,
      ]),
    );
  }

  function checkChallenge() {
    const challenge = challenges[currentChallenge];
    const values = readSettings();
    const isCorrect = Object.keys(challenge.answer).every((key) => values[key] === challenge.answer[key]);
    const feedback = stage.querySelector(".flex-feedback");

    if (!isCorrect) {
      feedback.textContent = "ჯერ არ ემთხვევა მიზანს — გადაამოწმე ღერძი და გასწორება.";
      return;
    }

    stage.querySelectorAll(".flex-controls select").forEach((select) => {
      select.disabled = true;
    });
    stage.querySelector('[data-flex-action="check"]').disabled = true;
    const nextButton = stage.querySelector('[data-flex-action="next"]');
    nextButton.hidden = false;
    feedback.textContent = "სწორია! განლაგება მიზანს ემთხვევა.";
  }

  function renderCompletion() {
    const wasCompleted = window.ArcadeHub.getProgress().completed.includes("flexbox");
    const saved = wasCompleted ? false : window.ArcadeHub.completeModule("flexbox");
    stage.innerHTML = `
      <div class="flex-game flex-game-complete">
        <p class="flex-game-level">ARENA CLEAR</p>
        <h2>Flexbox გამოწვევა დასრულდა!</h2>
        <p>${wasCompleted ? "ეს მოდული უკვე დასრულებული გქონდა." : saved ? "+50 XP დაემატა." : "+50 XP ამ სესიაში დაემატა, მაგრამ localStorage-ში შენახვა ვერ მოხერხდა."}</p>
        <button type="button" data-flex-action="restart">თავიდან თამაში</button>
      </div>
    `;
  }

})();
