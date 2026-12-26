(() => {
  const STORAGE_KEY = "html-css-arcade-progress";
  const NICKNAME_KEY = "html-css-arcade-nickname";
  const ADMIN_AUTH_KEY = "html-css-arcade-admin-auth";
  const QUESTION_EDITS_KEY = "html-css-arcade-question-edits";
  const XP_PER_MODULE = 50;
  const LEGACY_HTML_LOCATION_COUNT = 5;
  const MODULE_IDS = ["html", "selectors", "flexbox", "git"];
  const MODULES = {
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

  const batches = window.ArcadeCurriculumBatches;
  const topics = batches.flatMap((batch) => batch.topics);
  const projects = batches.flatMap((batch) => batch.projects || []);
  const scoring = window.ArcadeScoring;
  const validators = window.ArcadeValidators;
  const adminAuth = window.ArcadeAdminAuth;
  const questionEditEngine = window.ArcadeQuestionEdits;

  if (!topics.length || !scoring || !validators || !adminAuth || !questionEditEngine) {
    throw new Error("Arcade Hub curriculum or engine scripts failed to load.");
  }

  MODULES.git = {
    title: "Git & GitHub",
    description: "ვერსიების კონტროლი და კოდის გაზიარება GitHub-ზე — სრული კონსპექტი.",
    lessons: [
      {
        id: "git-what",
        title: "Git და GitHub — განსხვავება",
        kicker: "გაცნობა",
        theory: [
          "Git — ვერსიების კონტროლის სისტემაა. Git-ის დახმარებით შეგვიძლია: შევინახოთ ცვლილებები; ვნახოთ ისტორია; გავიგოთ, ვინ და როდის შეასრულა ცვლილება; დავუბრუნდეთ წინა ვერსიებს; ვიმუშაოთ სხვა პროგრამისტებთან ერთად.",
          "GitHub — ონლაინ პლატფორმაა Git რეპოზიტორების შენახვისა და გაზიარებისთვის. Git და GitHub ერთი და იგივე არ არის. Git-ის გამოყენება ინტერნეტის გარეშეც შეგვიძლია.",
          "Repository (რეპოზიტორი) — სივრცეა, სადაც ინახება პროექტის ფაილები და ცვლილებების ისტორია. Local Repository — ჩვენს კომპიუტერში. Remote Repository — დისტანციური, მაგ. GitHub-ზე.",
        ],
        example: "# Git-ის ვერსიის შემოწმება\ngit --version\n\n# ავტორის კონფიგურაცია\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"your@email.com\"\n\n# პარამეტრების ნახვა\ngit config --list",
        quiz: [
          { type: "mcq", prompt: "Git და GitHub ერთი და იგივეა?", answers: ["დიახ, ორივე ერთი პროდუქტია", "არა — Git ვერსიების კონტროლის სისტემაა, GitHub კი ონლაინ პლატფორმა", "GitHub Git-ის ახალი ვერსიაა"], correctAnswer: 1, hint: "Git ოფლაინ მუშაობს, GitHub — ონლაინ.", explanation: "Git ვერსიების კონტროლის სისტემაა, GitHub კი ონლაინ სერვისი Git რეპოზიტორებისთვის." },
          { type: "mcq", prompt: "Local Repository სად ინახება?", answers: ["GitHub-ის სერვერებზე", "ჩვენს კომპიუტერში", "ღრუბელში ავტომატურად"], correctAnswer: 1, hint: "Local — ლოკალური, ადგილობრივი.", explanation: "Local Repository ჩვენს კომპიუტერშია. Remote Repository კი დისტანციური სერვერზე, მაგ. GitHub-ზე." },
          { type: "mcq", prompt: "Git-ის გამოყენება ინტერნეტის გარეშე შეიძლება?", answers: ["არა, სავალდებულოა ინტერნეტი", "დიახ, ლოკალურად შეიძლება", "მხოლოდ GitHub-ზე რეგისტრაციის შემდეგ"], correctAnswer: 1, hint: "Git ლოკალური სისტემაა.", explanation: "Git-ი ოფლაინ მუშაობს. GitHub-ი სჭირდება მხოლოდ კოდის გაზიარებისთვის." },
        ],
      },
      {
        id: "git-terminal",
        title: "ტერმინალი და ბრძანებები",
        kicker: "ტერმინალი",
        theory: [
          "ტერმინალი — გარემოა, სადაც კომპიუტერს ტექსტური ბრძანებებით ვაძლევთ დავალებებს. Windows-ზე გამოიყენება Git Bash, macOS-ზე — Terminal.",
          "ძირითადი ნავიგაციის ბრძანებები: ls — ფაილების სია; cd folder-name — საქაღალდეში გადასვლა; cd .. — ერთი დონით უკან; clear — ეკრანის გასუფთავება.",
          "სასარგებლო კლავიშები: Enter — ბრძანების შესრულება; Tab — ავტომატური შევსება; ზედა ისარი — წინა ბრძანება; Ctrl+C — პროცესის შეწყვეტა; Q — Git log-იდან გამოსვლა.",
          "ფაილების სახელები: სასურველია ინგლისური პატარა ასოები და დეფისი სიტყვების გამოყოფისთვის. მაგ. about-me.txt და არა About Me.txt. სახელში გამოტოვების შემთხვევაში გამოიყენე ბრჭყალები: git add \"About Me.txt\"",
        ],
        example: "# ფაილების ნახვა\nls\n\n# დამალული ფაილების ჩათვლით\nls -a\n\n# საქაღალდეში გადასვლა\ncd my-project\n\n# ერთი დონით უკან\ncd ..\n\n# ეკრანის გასუფთავება\nclear",
        quiz: [
          { type: "mcq", prompt: "ls ბრძანება რას აკეთებს?", answers: ["ახალ საქაღალდეს ქმნის", "მიმდინარე საქაღალდის ფაილებს ჩამოთვლის", "ტერმინალს ხურავს"], correctAnswer: 1, hint: "ls — list.", explanation: "ls მიმდინარე საქაღალდეში არსებული ფაილებისა და საქაღალდეების სიას გვიჩვენებს." },
          { type: "mcq", prompt: "cd .. რას ნიშნავს?", answers: ["მიმდინარე საქაღალდის წაშლა", "ერთი დონით უკან დაბრუნება", "ახალ საქაღალდეში გადასვლა"], correctAnswer: 1, hint: ".. — მშობელი საქაღალდე.", explanation: "cd .. ერთი დონით ზემოთ, მშობელ საქაღალდეში გადადის." },
          { type: "mcq", prompt: "Tab კლავიში ტერმინალში რისთვის გამოიყენება?", answers: ["ბრძანების გაუქმებისთვის", "სახელის ან ბრძანების ავტომატური შევსებისთვის", "ახალი ფაილის შესაქმნელად"], correctAnswer: 1, hint: "Tab — autocomplete.", explanation: "Tab კლავიში ავტომატურად ავსებს ფაილის სახელს ან ბრძანებას." },
        ],
      },
      {
        id: "git-init-status",
        title: "git init და git status",
        kicker: "დაწყება",
        theory: [
          "git init — ქმნის ლოკალურ Git რეპოზიტორს მიმდინარე საქაღალდეში. იქმნება დამალული .git საქაღალდე, სადაც Git ინახავს ისტორიას. .git საქაღალდეს ხელით არ ვშლით და არ ვცვლით.",
          "git status — გვიჩვენებს: რომელი ფაილებია ახალი (Untracked); რომელი შეიცვალა (Modified); რომელი მზადაა Commit-ისთვის (Staged); გვაქვს თუ არა შეუნახავი ცვლილებები.",
          "ფაილების მდგომარეობები: Untracked — ახალი, Git ჯერ არ აკონტროლებს; Modified — შეცვლილი; Staged — Commit-ისთვის მომზადებული; Committed — ისტორიაში შენახული; Ignored — .gitignore-ით უგულებელყოფილი.",
        ],
        example: "# ახალი რეპოზიტორის შექმნა\ngit init\n\n# მდგომარეობის შემოწმება\ngit status\n\n# .git საქაღალდის ნახვა (დამალული)\nls -a",
        quiz: [
          { type: "mcq", prompt: "git init-ის შემდეგ რა იქმნება?", answers: ["README.md ფაილი", "დამალული .git საქაღალდე", "GitHub-ზე ახალი რეპოზიტორი"], correctAnswer: 1, hint: ".git — დამალული საქაღალდეა.", explanation: "git init ქმნის .git საქაღალდეს, სადაც Git ინახავს ყველა ისტორიასა და პარამეტრს." },
          { type: "mcq", prompt: "Untracked ფაილი ნიშნავს...", answers: ["ფაილი წაშლილია", "ახალი ფაილია, Git ჯერ არ აკონტროლებს", "ფაილი უკვე Commit-შია"], correctAnswer: 1, hint: "Untracked — Git-ს ჯერ არ ეხება.", explanation: "Untracked ნიშნავს, რომ ეს ახალი ფაილია და Git ჯერ არ ინახავს მის ცვლილებებს." },
          { type: "mcq", prompt: ".git საქაღალდე ხელით უნდა წავშალო?", answers: ["დიახ, ყოველი commit-ის შემდეგ", "არა, Git-ი მას თავად მართავს", "დიახ, push-ის წინ"], correctAnswer: 1, hint: ".git — Git-ის სისტემური საქაღალდეა.", explanation: ".git საქაღალდეს არასოდეს ვშლით ხელით — Git ინახავს მასში მთელ ისტორიას." },
        ],
      },
      {
        id: "git-add-ignore",
        title: "git add და .gitignore",
        kicker: "Staging Area",
        theory: [
          "git add about-me.txt — კონკრეტული ფაილის ცვლილებებს ამზადებს Commit-ისთვის. git add . — მიმდინარე საქაღალდეში ყველა ცვლილებას ამატებს Staging Area-ში.",
          "git add არ ქმნის Commit-ს და არ ტვირთავს ფაილებს GitHub-ზე. თუ git add-ის შემდეგ ფაილს კიდევ შევცვლით, ბრძანება ხელახლა უნდა შევასრულოთ.",
          ".gitignore — სპეციალური ფაილია, სადაც ვუთითებთ რომელი ფაილები უნდა უგულებელყოს Git-მა. private.txt — კონკრეტული ფაილი; temp/ — საქაღალდე; *.log — ყველა .log ფაილი. .gitignore ფაილებს კომპიუტერიდან არ შლის.",
        ],
        example: "# კონკრეტული ფაილის დამატება\ngit add about-me.txt\n\n# ყველა ცვლილების დამატება\ngit add .\n\n# .gitignore ფაილის შინაარსი\nprivate.txt\ntemp/\n*.log\n\n# სახელში გამოტოვებით\ngit add \"About Me.txt\"",
        quiz: [
          { type: "mcq", prompt: "git add . რას აკეთებს?", answers: ["პირდაპირ Commit-ს ქმნის", "ყველა ცვლილებას Staging Area-ში ამატებს", "ფაილებს GitHub-ზე ტვირთავს"], correctAnswer: 1, hint: "add — staging, commit ჯერ არ ხდება.", explanation: "git add . ყველა ცვლილებას Staging Area-ში ამატებს — Commit-ი ჯერ არ ხდება." },
          { type: "mcq", prompt: ".gitignore ფაილებს კომპიუტერიდან შლის?", answers: ["დიახ, ყველა მითითებულ ფაილს შლის", "არა, მხოლოდ Git-ს ეუბნება, რომ ეს ფაილები უგულებელყოს", "დიახ, მაგრამ მხოლოდ .log ფაილებს"], correctAnswer: 1, hint: "ignore — უგულებელყოფა, წაშლა არ არის.", explanation: ".gitignore მხოლოდ Git-ს ეუბნება, რომ ამ ფაილებს არ მიაქციოს ყურადღება. ფაილები კომპიუტერში რჩება." },
          { type: "mcq", prompt: "*.log .gitignore-ში რას ნიშნავს?", answers: ["მხოლოდ log.txt ფაილის იგნორირება", "ყველა .log გაფართოების ფაილის იგნორირება", "log/ საქაღალდის იგნორირება"], correctAnswer: 1, hint: "* — ნებისმიერი სახელი.", explanation: "*.log — ყველა ფაილს, რომლის სახელი .log-ით მთავრდება, Git უგულებელყოფს." },
        ],
      },
      {
        id: "git-commit-log",
        title: "git commit და git log",
        kicker: "ისტორია",
        theory: [
          "git commit -m \"Initial commit\" — Staging Area-ში მომზადებული ცვლილებების პროექტის ისტორიაში შენახვა. git — პროგრამა; commit — შენახვა; -m — message; \"Initial commit\" — შეტყობინება.",
          "Commit-ის შეტყობინება სწორად: კარგია — Add about me file, Create homepage, Fix spelling mistake, Update personal information. ცუდია — 123, test, new, fix, update. შეტყობინება უნდა აღწერდეს შესრულებულ ცვლილებას.",
          "git log — Commit-ების სრულ ისტორიას გვიჩვენებს: Commit ID, Author, Date, Message. git log --oneline — მოკლე ფორმით. ისტორიაში სანახავი რეჟიმიდან გამოსასვლელად დააჭირე Q.",
        ],
        example: "# Commit-ის შექმნა\ngit commit -m \"Add homepage\"\n\n# სრული ისტორია\ngit log\n\n# მოკლე ისტორია\ngit log --oneline\n\n# ისტორიიდან გამოსვლა\n# Q კლავიში",
        quiz: [
          { type: "mcq", prompt: "კარგი commit message რომელია?", answers: ["update", "123", "Add navigation menu"], correctAnswer: 2, hint: "შეტყობინება უნდა აღწერდეს ცვლილებას.", explanation: "\"Add navigation menu\" — კარგია, რადგან ზუსტად ხსნის რა დაემატა. \"update\" ან \"123\" არაინფორმაციულია." },
          { type: "mcq", prompt: "git log --oneline რას გვიჩვენებს?", answers: ["მხოლოდ ბოლო commit-ს", "Commit-ების ისტორიას მოკლე ფორმით", "ფაილების სიას"], correctAnswer: 1, hint: "--oneline — ერთ ხაზად.", explanation: "git log --oneline ყველა commit-ს ერთ ხაზად გვიჩვენებს — ID და message." },
          { type: "mcq", prompt: "git log-ის სანახავი რეჟიმიდან გამოსვლა როგორ ხდება?", answers: ["Ctrl+C", "Escape", "Q კლავიში"], correctAnswer: 2, hint: "Q — quit.", explanation: "Git log-ის სანახავი რეჟიმიდან გამოსასვლელად Q კლავიშს ვაჭერთ." },
        ],
      },
      {
        id: "git-remote-push",
        title: "GitHub-ზე ატვირთვა",
        kicker: "Remote & Push",
        theory: [
          "სამუშაო გარემოს სამი დონე: Working Directory (ვქმნით, ვცვლით ფაილებს) → git add → Staging Area → git commit → Local Repository → git push → GitHub.",
          "git remote add origin URL — ლოკალურ რეპოზიტორს GitHub-ის URL-ს უკავშირებს. git remote -v — კავშირის შემოწმება. git remote set-url origin URL — URL-ის შეცვლა.",
          "git branch -M main — მიმდინარე განშტოების სახელის main-ად შეცვლა. git push -u origin main — პირველი ატვირთვა GitHub-ზე, კავშირის დამახსოვრება. git push — შემდგომი ატვირთვები.",
        ],
        example: "# GitHub-თან კავშირი\ngit remote add origin https://github.com/user/repo.git\n\n# კავშირის შემოწმება\ngit remote -v\n\n# განშტოების სახელი\ngit branch -M main\n\n# პირველი ატვირთვა\ngit push -u origin main\n\n# შემდგომი ატვირთვები\ngit push",
        quiz: [
          { type: "mcq", prompt: "git push -u origin main რას ნიშნავს?", answers: ["GitHub-იდან კოდის ჩამოტვირთვას", "პირველ ატვირთვას და upstream კავშირის დამახსოვრებას", "ახალი რეპოზიტორის შექმნას GitHub-ზე"], correctAnswer: 1, hint: "-u — upstream, პირველი push.", explanation: "git push -u origin main — პირველი ატვირთვაა. -u flag ინახავს კავშირს, შემდეგ უბრალოდ git push გამოვიყენებთ." },
          { type: "mcq", prompt: "git remote -v რისთვის გამოიყენება?", answers: ["ახალი remote-ის დასამატებლად", "დაკავშირებული GitHub-ის URL-ის შესამოწმებლად", "remote-ის წასაშლელად"], correctAnswer: 1, hint: "-v — verbose, დეტალები.", explanation: "git remote -v გვიჩვენებს, რომელ GitHub URL-სთანაა დაკავშირებული ჩვენი რეპოზიტორი." },
          { type: "mcq", prompt: "სწორი მიმდევრობა GitHub-ზე ასატვირთად:", answers: ["git push → git commit → git add", "git add → git commit → git push", "git commit → git add → git init"], correctAnswer: 1, hint: "ჯერ მოამზადე, შემდეგ შეინახე, ბოლოს ატვირთე.", explanation: "სწორი თანმიმდევრობა: git add (staging) → git commit (ლოკალური შენახვა) → git push (GitHub-ზე ატვირთვა)." },
        ],
      },
      {
        id: "git-errors",
        title: "გავრცელებული შეცდომები",
        kicker: "შეცდომები",
        theory: [
          "fatal: not a git repository — არასწორ საქაღალდეში ვიმყოფებით ან git init არ გაგვიშვია.",
          "Author identity unknown — Git-ში ავტორის სახელი და ელფოსტა არ არის მითითებული. გამოსწორება: git config --global user.name და git config --global user.email.",
          "remote origin already exists — origin უკვე დამატებულია. შეამოწმე: git remote -v. შეცვლა: git remote set-url origin URL.",
          "src refspec main does not match any — ჯერ არ გვაქვს Commit, ან განშტოებას სხვა სახელი აქვს. შეცდომის შემთხვევაში ყველა ბრძანების თავიდან შესრულება საჭირო არ არის — ჯერ წავიკითხოთ შეტყობინება.",
        ],
        example: "# შეცდომა: Author identity unknown\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"your@email.com\"\n\n# შეცდომა: remote origin already exists\ngit remote -v\ngit remote set-url origin https://github.com/user/repo.git\n\n# შეცდომა: not a git repository\n# გადავიდეთ სწორ საქაღალდეში:\ncd my-project\ngit init",
        quiz: [
          { type: "mcq", prompt: "\"fatal: not a git repository\" შეცდომა რას ნიშნავს?", answers: ["GitHub-ზე კავშირი გაწყდა", "არასწორ საქაღალდეში ვართ ან git init არ გაგვიშვია", "ფაილი დაზიანებულია"], correctAnswer: 1, hint: "not a git repository — Git-ის საცავი არ არის.", explanation: "ეს შეცდომა ნიშნავს, რომ მიმდინარე საქაღალდეში .git საქაღალდე არ არის — ან cd-ით სწორ ადგილას გადავიდეთ, ან git init გავუშვათ." },
          { type: "mcq", prompt: "\"remote origin already exists\" შეცდომის გამოსწორება?", answers: ["git init-ის ხელახლა გაშვება", "git remote set-url origin URL-ის გამოყენება", "ყველა ფაილის წაშლა და თავიდან დაწყება"], correctAnswer: 1, hint: "set-url — URL-ის განახლება.", explanation: "git remote set-url origin URL ახლა URL-ს ცვლის origin-ისთვის, ახლის დამატებას კი არ ცდილობს." },
          { type: "mcq", prompt: "შეცდომის დანახვისას პირველ რიგში რა უნდა გავაკეთოთ?", answers: ["ყველა ბრძანება თავიდან გავუშვათ", "შეტყობინება წავიკითხოთ და მიზეზი გავიგოთ", "კომპიუტერი გადავტვირთოთ"], correctAnswer: 1, hint: "შეცდომის შეტყობინება სასარგებლო ინფორმაციას შეიცავს.", explanation: "შეცდომის შეტყობინება ყოველთვის წავიკითხოთ — ის გვეუბნება, სად და რა მოხდა." },
        ],
      },
    ],
  };

  const questionEntries = collectEditableQuestions();
  const originalQuestions = new Map(
    questionEntries.map((entry) => [entry.key, cloneQuestion(entry.question)]),
  );
  let questionEditsError = "";
  let questionEdits = loadQuestionEdits();
  applyQuestionEdits();

  const stage = document.querySelector("#stage");
  const xpValue = document.querySelector("#xp-value");
  const adminAccessButton = document.querySelector("#admin-access");
  const nicknameForm = document.querySelector("#nickname-form");
  const nicknameInput = document.querySelector("#nickname-input");
  const nicknameValue = document.querySelector("#nickname-value");
  const nicknameFeedback = document.querySelector("#nickname-feedback");
  const sidebar = document.querySelector("#hub-sidebar");
  const sidebarToggle = document.querySelector("#sidebar-toggle");
  const sidebarBackdrop = document.querySelector("#sidebar-backdrop");
  const progressMessage = document.createElement("p");

  let storageAvailable = true;
  let progress = loadProgress();
  let nickname = loadNickname();
  let adminUnlocked = false;
  let currentModule = "html";
  let currentTopic = topics[0];
  let currentScreen = "dashboard";
  let currentLevelIndex = null;
  let currentQuestionIndex = 0;
  let currentQuestionHadMistake = false;
  let quizFirstTryCorrect = 0;
  let practiceDraft = "";
  let practicePassed = false;
  let lastLevelResult = null;
  let chapterQuestionIndex = 0;
  let chapterQuestionHadMistake = false;
  let chapterFirstTryCorrect = 0;
  let lastChapterResult = null;
  let selectorQuestionIndex = 0;
  let selectorQuestionAnswered = false;
  let audioContext = null;
  let expandedTopics = new Set([topics[0]?.id]);
  let gitLessonIndex = 0;
  let gitQuestionIndex = 0;
  let gitQuestionAnswered = false;

  progressMessage.className = "storage-feedback";
  progressMessage.setAttribute("role", "status");
  progressMessage.setAttribute("aria-live", "polite");
  nicknameInput.value = nickname;
  nicknameValue.textContent = nickname;
  applySettings();
  renderProgress();
  renderSidebar();
  renderDashboard(currentTopic);

  function isObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function collectEditableQuestions() {
    const entries = [];
    topics.forEach((topic) => {
      topic.levels.forEach((level) => {
        level.quiz.forEach((question, index) => {
          entries.push({
            key: `${topic.id}:level:${level.id}:${index}`,
            label: `${topic.chapter} · ${level.title} · კითხვა ${index + 1}`,
            question,
          });
        });
      });
      topic.chapterTest?.questions.forEach((question, index) => {
        entries.push({
          key: `${topic.id}:chapter:${index}`,
          label: `${topic.chapter} · შემაჯამებელი ტესტი · კითხვა ${index + 1}`,
          question,
        });
      });
    });

    MODULES.selectors.questions.forEach((question, index) => {
      entries.push({
        key: `selectors:${index}`,
        label: `CSS Selectors · კითხვა ${index + 1}`,
        question,
      });
    });
    return entries;
  }

  function cloneQuestion(question) {
    return JSON.parse(JSON.stringify(question));
  }

  function isValidQuestionEdit(question, edit) {
    if (!isObject(edit)) return false;

    const allowedKeys = ["prompt", "hint", "explanation"];
    if (Array.isArray(question.answers)) allowedKeys.push("answers", "correctAnswer");
    if (question.type === "code-fill") allowedKeys.push("expected", "template");
    if (typeof question.code === "string") allowedKeys.push("code");
    if (Object.keys(edit).some((key) => !allowedKeys.includes(key))) return false;
    if (
      typeof edit.prompt !== "string" ||
      !edit.prompt.trim() ||
      edit.prompt.length > 500 ||
      typeof edit.hint !== "string" ||
      edit.hint.length > 1000 ||
      typeof edit.explanation !== "string" ||
      edit.explanation.length > 1000
    ) {
      return false;
    }

    if (Array.isArray(question.answers)) {
      if (
        !Array.isArray(edit.answers) ||
        edit.answers.length !== question.answers.length ||
        edit.answers.some((answer) =>
          typeof answer !== "string" || !answer.trim() || answer.length > 500,
        ) ||
        !Number.isInteger(edit.correctAnswer) ||
        edit.correctAnswer < 0 ||
        edit.correctAnswer >= edit.answers.length
      ) {
        return false;
      }
    } else if ("answers" in edit || "correctAnswer" in edit) {
      return false;
    }

    if (question.type === "code-fill") {
      if (
        typeof edit.expected !== "string" ||
        !edit.expected.trim() ||
        edit.expected.length > 1000 ||
        typeof edit.template !== "string" ||
        !edit.template.trim() ||
        edit.template.length > 5000
      ) {
        return false;
      }
    } else if ("expected" in edit || "template" in edit) {
      return false;
    }

    if (typeof question.code === "string") {
      if (typeof edit.code !== "string" || !edit.code.trim() || edit.code.length > 5000) return false;
    } else if ("code" in edit) {
      return false;
    }

    return true;
  }

  function loadQuestionEdits() {
    let saved;
    try {
      saved = window.localStorage.getItem(QUESTION_EDITS_KEY);
    } catch (error) {
      questionEditsError = "კითხვების შენახული ცვლილებების წაკითხვა ვერ მოხერხდა.";
      console.error(questionEditsError, error);
      return {};
    }
    if (!saved) return {};

    try {
      const parsed = JSON.parse(saved);
      if (!isObject(parsed)) throw new Error("Saved question edits have an invalid format.");
      const edits = {};
      Object.entries(parsed).forEach(([key, edit]) => {
        const entry = questionEntries.find((candidate) => candidate.key === key);
        if (!entry || !isValidQuestionEdit(entry.question, edit)) {
          console.warn(`Ignoring invalid saved question edit "${key}".`);
          return;
        }
        edits[key] = cloneQuestion(edit);
      });
      return edits;
    } catch (error) {
      questionEditsError = "კითხვების შენახული ცვლილებები წაუკითხავია.";
      console.error(questionEditsError, error);
      return {};
    }
  }

  function applyQuestionEdits() {
    questionEntries.forEach((entry) => {
      const original = originalQuestions.get(entry.key);
      questionEditEngine.applyQuestionEdit(entry.question, original, questionEdits[entry.key]);
    });
  }

  function defaultSettings() {
    return { soundEffects: true, animations: true };
  }

  function emptyCourseState(topic) {
    return {
      bestScores: Array(topic.levels.length).fill(null),
      passedLevels: [],
      chapterBestScore: null,
      chapterPassed: false,
    };
  }

  function emptyProgress() {
    const topicProgress = Object.fromEntries(
      topics.map((topic) => [topic.id, emptyCourseState(topic)]),
    );
    return {
      xp: 0,
      completed: [],
      htmlAdventure: { completedLessons: [], bossPassed: false },
      curriculum: { topics: topicProgress },
      settings: defaultSettings(),
    };
  }

  function migrateLegacyCourse(topic, savedAdventure) {
    const migrated = emptyCourseState(topic);
    const completedLessons = savedAdventure ? savedAdventure.completedLessons : [];

    completedLessons.forEach((index) => {
      if (index < topic.levels.length) {
        migrated.bestScores[index] = scoring.PASS_SCORE;
        migrated.passedLevels.push(index);
      }
    });

    if (savedAdventure && savedAdventure.bossPassed && topic.levels.length >= 5) {
      for (let index = 0; index < 5; index += 1) {
        if (!migrated.passedLevels.includes(index)) {
          migrated.bestScores[index] = scoring.PASS_SCORE;
          migrated.passedLevels.push(index);
        }
      }
      migrated.chapterBestScore = scoring.CHAPTER_PASS_SCORE;
      migrated.chapterPassed = true;
    }

    return migrated;
  }

  function isValidCourseState(value, topic) {
    if (
      !isObject(value) ||
      !Array.isArray(value.bestScores) ||
      value.bestScores.length !== topic.levels.length ||
      value.bestScores.some((score) =>
        score !== null && (!Number.isFinite(score) || score < 0 || score > 100),
      ) ||
      !Array.isArray(value.passedLevels) ||
      value.passedLevels.some((index) =>
        !Number.isInteger(index) ||
        index < 0 ||
        index >= topic.levels.length ||
        value.bestScores[index] === null ||
        value.bestScores[index] < scoring.PASS_SCORE,
      ) ||
      new Set(value.passedLevels).size !== value.passedLevels.length ||
      (value.chapterBestScore !== null &&
        (!Number.isFinite(value.chapterBestScore) || value.chapterBestScore < 0 || value.chapterBestScore > 100)) ||
      typeof value.chapterPassed !== "boolean" ||
      (value.chapterPassed && value.chapterBestScore < (topic.chapterTest?.passScore || scoring.CHAPTER_PASS_SCORE))
    ) {
      return false;
    }

    return true;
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
            savedAdventure.completedLessons.some((index) =>
              !Number.isInteger(index) || index < 0 || index >= LEGACY_HTML_LOCATION_COUNT,
            ) ||
            typeof savedAdventure.bossPassed !== "boolean"))
      ) {
        throw new Error("Saved progress has an invalid format.");
      }

      const savedTopics = parsed.curriculum && isObject(parsed.curriculum.topics)
        ? parsed.curriculum.topics
        : {};
      const topicProgress = { ...savedTopics };
      let needsMigration = !isObject(parsed.curriculum) || !isObject(parsed.curriculum.topics);

      topics.forEach((topic) => {
        const existing = savedTopics[topic.id];
        if (isValidCourseState(existing, topic)) {
          topicProgress[topic.id] = {
            bestScores: [...existing.bestScores],
            passedLevels: [...existing.passedLevels],
            chapterBestScore: existing.chapterBestScore,
            chapterPassed: existing.chapterPassed,
          };
          return;
        }

        if (existing !== undefined) {
          console.warn(`Ignoring invalid saved curriculum progress for "${topic.id}".`);
        }
        topicProgress[topic.id] = topic.id === "html-home"
          ? migrateLegacyCourse(topic, savedAdventure)
          : emptyCourseState(topic);
        needsMigration = true;
      });

      const savedSettings = isObject(parsed.settings) ? parsed.settings : {};
      const settings = {
        soundEffects: typeof savedSettings.soundEffects === "boolean" ? savedSettings.soundEffects : true,
        animations: typeof savedSettings.animations === "boolean" ? savedSettings.animations : true,
      };
      if (
        !isObject(parsed.settings) ||
        typeof savedSettings.soundEffects !== "boolean" ||
        typeof savedSettings.animations !== "boolean"
      ) {
        needsMigration = true;
        if (parsed.settings !== undefined) console.warn("Invalid Arcade Hub settings were reset to defaults.");
      }

      const normalized = {
        xp: parsed.xp,
        completed: Array.from(new Set(parsed.completed)),
        htmlAdventure: savedAdventure
          ? {
              completedLessons: Array.from(new Set(savedAdventure.completedLessons)),
              bossPassed: savedAdventure.bossPassed,
            }
          : { completedLessons: [], bossPassed: false },
        curriculum: { topics: topicProgress },
        settings,
      };

      if (needsMigration) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
        } catch (error) {
          storageAvailable = false;
          console.error("Could not save the Arcade Hub progress migration.", error);
        }
      }

      return normalized;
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
      renderProgress();
      return true;
    } catch (error) {
      storageAvailable = false;
      console.error("Could not save Arcade Hub progress.", error);
      renderProgress();
      return false;
    }
  }

  function getCourseState(topic) {
    return progress.curriculum.topics[topic.id];
  }

  function applySettings() {
    document.body.classList.toggle("animations-off", !progress.settings.animations);
  }

  function appendProgressMessage() {
    if (progressMessage.parentElement !== stage) stage.append(progressMessage);
  }

  function renderProgress() {
    xpValue.textContent = String(progress.xp);
    progressMessage.textContent = storageAvailable
      ? ""
      : "მონაცემების localStorage-ში წაკითხვა ან შენახვა ვერ მოხერხდა; ცვლილებები ამ სესიაში დროებითია.";
    progressMessage.hidden = storageAvailable;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  }

  function starsMarkup(score) {
    const count = scoring.getStars(score || 0);
    return `<span class="course-stars" role="img" aria-label="${count} ვარსკვლავი">${"★".repeat(count)}${"☆".repeat(3 - count)}</span>`;
  }

  function getUnlockedBadges(topic) {
    return scoring.getUnlockedBadges(topic, getCourseState(topic));
  }

  function renderSidebar() {
    const topicMarkup = topics.map((topic, chapterIndex) => {
      const courseState = getCourseState(topic);
      const activeTopic = currentModule === "html" && currentTopic.id === topic.id;
      const chapterTitle = `თავი ${String(chapterIndex + 1).padStart(2, "0")} · ${topic.chapter}`;
      const isExpanded = expandedTopics.has(topic.id);
      const levelItems = topic.levels.map((level, levelIndex) => {
        const passed = courseState.passedLevels.includes(levelIndex);
        const unlocked = isLevelUnlocked(topic, courseState, levelIndex);
        const current = activeTopic && currentLevelIndex === levelIndex;
        const status = passed ? "გავლილია" : unlocked ? "გახსნილია" : "ჩაკეტილია";
        return `
          <li>
            <button class="sidebar-link sidebar-level${current ? " is-active" : ""}${passed ? " is-complete" : ""}" type="button"
              data-nav-action="level" data-topic="${escapeHtml(topic.id)}" data-index="${levelIndex}"
              aria-current="${current ? "page" : "false"}" ${unlocked ? "" : "disabled"}>
              <span><strong>${levelIndex + 1}.</strong> ${escapeHtml(level.title)}</span>
              <span class="sidebar-level-meta">${starsMarkup(courseState.bestScores[levelIndex])}<small>${status}</small></span>
            </button>
          </li>
        `;
      }).join("");
      const chapterReady = canStartChapterTest(topic, courseState);
      const chapterCurrent = activeTopic && currentScreen.startsWith("chapter");

      return `
        <section class="sidebar-chapter">
          <p class="sidebar-section-title">${escapeHtml(chapterTitle)}</p>
          <button class="sidebar-link sidebar-topic sidebar-topic-toggle${activeTopic && currentScreen === "dashboard" ? " is-active" : ""}" type="button"
            data-nav-action="topic-toggle" data-topic="${escapeHtml(topic.id)}"
            aria-current="${activeTopic && currentScreen === "dashboard" ? "page" : "false"}"
            aria-expanded="${isExpanded}">
            <span class="sidebar-topic-label">
              <strong>${escapeHtml(topic.title)}</strong>
              <small>${escapeHtml(topic.summary)}</small>
            </span>
            <span class="sidebar-toggle-arrow" aria-hidden="true">${isExpanded ? "▲" : "▼"}</span>
          </button>
          <div class="sidebar-topic-body${isExpanded ? "" : " is-collapsed"}">
            <ol class="sidebar-level-list">${levelItems}</ol>
            ${topic.chapterTest ? `
              <button class="sidebar-link sidebar-chapter-test${chapterCurrent ? " is-active" : ""}" type="button"
                data-nav-action="chapter" data-topic="${escapeHtml(topic.id)}"
                aria-current="${chapterCurrent ? "page" : "false"}" ${chapterReady ? "" : "disabled"}>
                <span>თავის შემაჯამებელი ტესტი</span>
                <small>${courseState.chapterPassed ? `რეკორდი ${courseState.chapterBestScore}%` : chapterReady ? "შემდეგი ჩექპოინტი" : "მე-4 დონემდე ჩაკეტილია"}</small>
              </button>
            ` : ""}
          </div>
        </section>
      `;
    }).join("");

    const projectMarkup = projects.map((project) => `
      <li>
        <button class="sidebar-link sidebar-project" type="button" disabled aria-label="${escapeHtml(project.title)} — მალე">
          <span>${escapeHtml(project.title)}</span><small>მალე</small>
        </button>
      </li>
    `).join("");

    sidebar.innerHTML = `
      <nav class="sidebar-navigation" aria-label="თავები და დონეები">
        <p class="sidebar-title">სასწავლო მარშრუტი</p>
        ${topicMarkup}
        <section class="sidebar-projects">
          <p class="sidebar-section-title">HTML Project I–VIII</p>
          <ol>${projectMarkup}</ol>
        </section>
        <section class="sidebar-modules">
          <p class="sidebar-section-title">სხვა არენები</p>
          <button class="sidebar-link${currentModule === "selectors" ? " is-active" : ""}" type="button"
            data-nav-action="module" data-module="selectors" aria-current="${currentModule === "selectors" ? "page" : "false"}">CSS Selectors</button>
          <button class="sidebar-link${currentModule === "flexbox" ? " is-active" : ""}" type="button"
            data-nav-action="module" data-module="flexbox" aria-current="${currentModule === "flexbox" ? "page" : "false"}">Flexbox Arena</button>
          <button class="sidebar-link${currentModule === "git" ? " is-active" : ""}" type="button"
            data-nav-action="module" data-module="git" aria-current="${currentModule === "git" ? "page" : "false"}">Git & GitHub</button>
        </section>
      </nav>
      <fieldset class="sidebar-settings">
        <legend>ეფექტები</legend>
        <label><input type="checkbox" data-setting="soundEffects" ${progress.settings.soundEffects ? "checked" : ""} ${window.AudioContext ? "" : "disabled"}> ხმოვანი ეფექტები</label>
        <label><input type="checkbox" data-setting="animations" ${progress.settings.animations ? "checked" : ""}> ანიმაციები</label>
        ${window.AudioContext ? "" : '<small>ამ მოწყობილობაზე აუდიო მიუწვდომელია.</small>'}
      </fieldset>
    `;
  }

  function renderProgressSummary(topic, courseState) {
    const passed = courseState.passedLevels.length;
    const ratingScore = scoring.calculateRatingScore(courseState.bestScores);
    const totalStars = scoring.calculateTotalStars(courseState.bestScores);
    const nextStep = getNextStep(topic, courseState);
    const courseComplete = isCourseComplete(topic, courseState);
    const primaryLabel = nextStep?.type === "level"
      ? `ლეველი ${nextStep.index + 1} — ${topic.levels[nextStep.index].title}`
      : nextStep?.type === "chapter"
        ? "თავის შემაჯამებელი ტესტი"
        : courseComplete
          ? "ლეველი 5-ის ხელახლა გავლა"
          : "სწავლის გაგრძელება";
    const badges = getUnlockedBadges(topic);
    const earnedIds = new Set(badges.map((badge) => badge.id));

    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <p class="course-kicker">${escapeHtml(topic.chapter)} · თემა 01</p>
        <h2>${escapeHtml(topic.title)}</h2>
        <p class="course-introduction">${escapeHtml(topic.introduction)}</p>
        <div class="course-metrics">
          <div><span>გავლილი დონეები</span><strong>${passed} / ${topic.levels.length}</strong></div>
          <div><span>ratingScore</span><strong>${ratingScore} / ${topic.levels.length * 100}</strong></div>
          <div><span>საუკეთესო ვარსკვლავები</span><strong>${totalStars} ⭐</strong></div>
        </div>
        <label class="course-progress-label" for="course-progress">კურსის პროგრესი</label>
        <progress id="course-progress" max="${topic.levels.length}" value="${passed}">${passed}/${topic.levels.length}</progress>
        <section class="next-step-card">
          <div>
            <p class="course-kicker">${courseComplete ? "კურსი დასრულებულია" : "შემდეგი ნაბიჯი"}</p>
            <h3>${escapeHtml(primaryLabel)}</h3>
            <p>${escapeHtml(nextStep?.type === "level"
              ? topic.levels[nextStep.index].summary
              : nextStep?.type === "chapter"
                ? topic.chapterTest.description
                : courseComplete
                  ? "შეგიძლია დონეები გაიმეორო და საკუთარი რეკორდები გააუმჯობესო."
                  : "გაიარე დონეები თანმიმდევრობით და შეინარჩუნე ჩექპოინტები.")}</p>
          </div>
          <button type="button" data-action="continue-course">${courseComplete ? "კურსის გადახედვა" : "გაგრძელება"}</button>
        </section>
        <section class="badge-section">
          <div class="section-heading"><div><p class="course-kicker">მიღწევები</p><h3>ბეჯები</h3></div><span>${badges.length} / ${topic.badges.length}</span></div>
          <div class="badge-grid">
            ${topic.badges.map((badge) => `
              <article class="badge-card${earnedIds.has(badge.id) ? " is-earned" : " is-locked"}">
                <span aria-hidden="true">${escapeHtml(badge.icon)}</span>
                <div><strong>${escapeHtml(badge.title)}</strong><small>${escapeHtml(badge.description)}</small></div>
                <span class="badge-state">${earnedIds.has(badge.id) ? "მიღებულია" : "ჩაკეტილია"}</span>
              </article>
            `).join("")}
          </div>
        </section>
        <p class="scoring-note">დონის ქულა: ტესტის პირველი პასუხები 60% · პრაქტიკა 40%. 50% = 1⭐, 70% = 2⭐, 100% = 3⭐. რეიტინგში თითოეული დონის საუკეთესო შედეგი ითვლება.</p>
      </div>
    `;
    appendProgressMessage();
  }

  function isLevelUnlocked(topic, courseState, levelIndex) {
    if (levelIndex === 0) return true;
    if (!courseState.passedLevels.includes(levelIndex - 1)) return false;
    if (levelIndex >= 4 && topic.chapterTest && !courseState.chapterPassed) return false;
    return true;
  }

  function canStartChapterTest(topic, courseState) {
    if (!topic.chapterTest) return false;
    const requiredLevels = Math.min(4, topic.levels.length);
    return Array.from({ length: requiredLevels }, (_, index) => index)
      .every((index) => courseState.passedLevels.includes(index));
  }

  function getNextStep(topic, courseState) {
    const checkpointLevelCount = Math.min(4, topic.levels.length);
    for (let index = 0; index < checkpointLevelCount; index += 1) {
      if (!courseState.passedLevels.includes(index)) return { type: "level", index };
    }
    if (topic.chapterTest && !courseState.chapterPassed) return { type: "chapter" };
    for (let index = checkpointLevelCount; index < topic.levels.length; index += 1) {
      if (!courseState.passedLevels.includes(index)) return { type: "level", index };
    }
    return null;
  }

  function isCourseComplete(topic, courseState) {
    return courseState.passedLevels.length === topic.levels.length &&
      (!topic.chapterTest || courseState.chapterPassed);
  }

  function renderDashboard(topic) {
    currentScreen = "dashboard";
    currentLevelIndex = null;
    renderSidebar();
    renderProgressSummary(topic, getCourseState(topic));
  }

  function getLevelVideoUrl(topic, level) {
    const url = new URL(level.videoRef || topic.videoRef);
    const startSec = Number.isFinite(level.startSec) ? Math.max(0, Math.floor(level.startSec)) : topic.startSec || 0;
    url.searchParams.set("t", `${startSec}s`);
    return url.toString();
  }

  function openLevel(topic, levelIndex) {
    const courseState = getCourseState(topic);
    if (
      !Number.isInteger(levelIndex) ||
      levelIndex < 0 ||
      levelIndex >= topic.levels.length ||
      !isLevelUnlocked(topic, courseState, levelIndex)
    ) {
      return;
    }

    currentModule = "html";
    currentTopic = topic;
    currentLevelIndex = levelIndex;
    currentScreen = "theory";
    practiceDraft = topic.levels[levelIndex].practice.starterCode;
    practicePassed = false;
    lastLevelResult = null;
    renderSidebar();
    renderTheory();
  }

  function renderTheory() {
    const level = currentTopic.levels[currentLevelIndex];
    const videoMarkup = navigator.onLine
      ? `<a class="video-link" href="${escapeHtml(getLevelVideoUrl(currentTopic, level))}" target="_blank" rel="noopener noreferrer">ვიდეო-მინიშნების გახსნა გარე ბრაუზერში ↗</a>`
      : '<p class="offline-note" role="status">ვიდეო ოფლაინ რეჟიმში მიუწვდომელია; თეორია, მაგალითი და სავარჯიშოები აპში სრულად მუშაობს.</p>';
    const theorySections = Array.isArray(level.theory) ? level.theory : [level.theory];

    currentScreen = "theory";
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <button class="text-button course-back" type="button" data-action="dashboard">← თემის მიმოხილვაზე დაბრუნება</button>
        <p class="course-kicker">${escapeHtml(currentTopic.chapter)} · ლეველი ${currentLevelIndex + 1} / ${currentTopic.levels.length}</p>
        <h2>${escapeHtml(level.title)}</h2>
        ${theorySections.map((section) => `<p>${escapeHtml(section)}</p>`).join("")}
        <pre class="adventure-code"><code>${escapeHtml(level.example)}</code></pre>
        <section class="video-card">
          <div><strong>სურვილისამებრ ვიდეო-მინიშნება</strong><p>ვიდეო დამატებითია; სასწავლო მასალა და პრაქტიკული დავალება ინტერნეტის გარეშეც ხელმისაწვდომია.</p></div>
          ${videoMarkup}
        </section>
        <section class="checkpoint-strip">
          <span>ჩექპოინტი: შედეგი ამ ლეველის დასრულებისას შეინახება.</span>
          <span>ტესტი 60% · პრაქტიკა 40%</span>
        </section>
        <button type="button" data-action="start-level-quiz">სავარჯიშოების დაწყება</button>
      </div>
    `;
    appendProgressMessage();
  }

  function renderLevelQuiz() {
    const level = currentTopic.levels[currentLevelIndex];
    const question = level.quiz[currentQuestionIndex];
    const isCodeFill = question.type === "code-fill";
    const errorCode = question.type === "find-error"
      ? `<pre class="quiz-code-fragment"><code>${escapeHtml(question.code)}</code></pre>`
      : "";
    const inputMarkup = isCodeFill
      ? `
        <pre class="quiz-code-fragment"><code>${escapeHtml(question.template)}</code></pre>
        <label class="code-answer-label">შენი პასუხი
          <input type="text" data-code-answer autocomplete="off" spellcheck="false" aria-label="ჩასასმელი HTML კოდი">
        </label>
        <button type="button" data-action="check-code-answer">პასუხის შემოწმება</button>
      `
      : `
        ${errorCode}
        <div class="quiz-options">
          ${question.answers.map((answer, index) => `
            <button type="button" data-question-answer="${index}">${escapeHtml(answer)}</button>
          `).join("")}
        </div>
      `;

    currentScreen = "level-quiz";
    currentQuestionHadMistake = false;
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <button class="text-button course-back" type="button" data-action="dashboard">← თემზე დაბრუნება</button>
        <p class="course-kicker">ლეველი ${currentLevelIndex + 1} · ტესტი ${currentQuestionIndex + 1} / ${level.quiz.length}</p>
        <div class="quiz-type-pill">${question.type === "mcq" ? "აირჩიე პასუხი" : question.type === "code-fill" ? "ჩასვი კოდი" : "იპოვე შეცდომა"}</div>
        <h2>${escapeHtml(question.prompt)}</h2>
        ${inputMarkup}
        <p class="quiz-feedback" role="status" aria-live="polite"></p>
        <button class="quiz-next" type="button" data-action="next-level-question" hidden>
          ${currentQuestionIndex === level.quiz.length - 1 ? "პრაქტიკაზე გადასვლა" : "შემდეგი კითხვა"}
        </button>
      </div>
    `;
    appendProgressMessage();
  }

  function showFeedback(selector, message, kind) {
    const feedback = stage.querySelector(selector);
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.remove("is-correct", "is-incorrect", "is-warning");
    if (kind) feedback.classList.add(`is-${kind}`);
  }

  function checkLevelAnswer(answer) {
    if (currentScreen !== "level-quiz" || stage.querySelector('[data-action="next-level-question"]:not([hidden])')) return;

    const question = currentTopic.levels[currentLevelIndex].quiz[currentQuestionIndex];
    if (!validators.validateQuizAnswer(question, answer)) {
      currentQuestionHadMistake = true;
      showFeedback(".quiz-feedback", `ჯერ არა. ${question.hint}`, "incorrect");
      playEffect("incorrect");
      return;
    }

    if (!currentQuestionHadMistake) quizFirstTryCorrect += 1;
    stage.querySelectorAll("[data-question-answer], [data-code-answer], [data-action='check-code-answer']")
      .forEach((control) => { control.disabled = true; });
    showFeedback(".quiz-feedback", `სწორია! ${question.explanation}`, "correct");
    stage.querySelector('[data-action="next-level-question"]').hidden = false;
    playEffect("correct");
  }

  function renderPractice() {
    currentScreen = "practice";
    practicePassed = false;
    const level = currentTopic.levels[currentLevelIndex];
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <button class="text-button course-back" type="button" data-action="dashboard">← თემზე დაბრუნება</button>
        <p class="course-kicker">ლეველი ${currentLevelIndex + 1} · პრაქტიკული დავალება</p>
        <h2>${escapeHtml(level.title)} — პრაქტიკა</h2>
        <p>${escapeHtml(level.practice.instructions)}</p>
        <p class="practice-safety-note">კოდი უსაფრთხოდ მოწმდება იზოლირებულ HTML დოკუმენტში და გვერდზე არ სრულდება.</p>
        <label class="practice-editor-label" for="practice-editor">შენი HTML</label>
        <textarea id="practice-editor" class="practice-editor" data-practice-code spellcheck="false" autocapitalize="off">${escapeHtml(practiceDraft)}</textarea>
        <div class="practice-actions">
          <button type="button" data-action="validate-practice">კოდის შემოწმება</button>
          <button type="button" data-action="finish-level" hidden>შედეგის ნახვა</button>
        </div>
        <ul class="practice-check-list" aria-live="polite"></ul>
        <p class="quiz-feedback" role="status" aria-live="polite"></p>
      </div>
    `;
    appendProgressMessage();
  }

  function validatePractice() {
    const level = currentTopic.levels[currentLevelIndex];
    const editor = stage.querySelector("[data-practice-code]");
    practiceDraft = editor.value;
    const result = validators.validatePractice(practiceDraft, level.practice.checks);
    practicePassed = result.passed;
    stage.querySelector(".practice-check-list").innerHTML = result.results.map((check) => `
      <li class="${check.passed ? "check-passed" : "check-failed"}">
        <span aria-hidden="true">${check.passed ? "✓" : "×"}</span>
        <span><strong>${escapeHtml(check.label)}</strong>${check.passed ? "" : `<small>${escapeHtml(check.hint)}</small>`}</span>
      </li>
    `).join("");

    const feedback = practicePassed
      ? "პრაქტიკული დავალება შესრულებულია. შედეგის დასათვლელად დააჭირე ქვემოთ."
      : "ჯერ ყველა შემოწმება არ სრულდება. მინიშნებებს მიჰყევი და კოდი ხელახლა შეამოწმე.";
    showFeedback(".quiz-feedback", feedback, practicePassed ? "correct" : "incorrect");
    stage.querySelector('[data-action="finish-level"]').hidden = !practicePassed;
    playEffect(practicePassed ? "correct" : "incorrect");
  }

  function completeLevelAttempt() {
    const topic = currentTopic;
    const courseState = getCourseState(topic);
    const previousBadges = new Set(getUnlockedBadges(topic).map((badge) => badge.id));
    const score = scoring.calculateLevelScore(
      quizFirstTryCorrect,
      topic.levels[currentLevelIndex].quiz.length,
      practicePassed,
    );
    const previousBest = courseState.bestScores[currentLevelIndex];
    const bestScore = previousBest === null ? score : Math.max(previousBest, score);
    const reward = scoring.calculateXpReward(previousBest, score);
    const passedThisAttempt = score >= scoring.PASS_SCORE && practicePassed;

    courseState.bestScores[currentLevelIndex] = bestScore;
    if (passedThisAttempt && !courseState.passedLevels.includes(currentLevelIndex)) {
      courseState.passedLevels.push(currentLevelIndex);
      courseState.passedLevels.sort((first, second) => first - second);
    }
    progress.xp += reward;

    let saved;
    let moduleBonus = 0;
    if (isCourseComplete(topic, courseState) && !progress.completed.includes("html")) {
      saved = completeModule("html");
      moduleBonus = XP_PER_MODULE;
    } else {
      saved = saveProgress();
    }

    const newlyUnlockedBadges = getUnlockedBadges(topic)
      .filter((badge) => !previousBadges.has(badge.id));
    lastLevelResult = {
      score,
      bestScore,
      stars: scoring.getStars(score),
      bestStars: scoring.getStars(bestScore),
      reward,
      moduleBonus,
      passedThisAttempt,
      passedBefore: courseState.passedLevels.includes(currentLevelIndex) && !passedThisAttempt,
      saved,
      newlyUnlockedBadges,
    };
    if (newlyUnlockedBadges.length) playEffect("badge");

    currentScreen = "level-result";
    renderSidebar();
    renderLevelResult();
  }

  function renderLevelResult() {
    const result = lastLevelResult;
    const courseState = getCourseState(currentTopic);
    const level = currentTopic.levels[currentLevelIndex];
    const nextStep = getNextStep(currentTopic, courseState);
    const courseComplete = isCourseComplete(currentTopic, courseState);
    const outcome = result.passedThisAttempt
      ? "ჩექპოინტი შენახულია — შემდეგი ნაბიჯი გაიხსნა."
      : result.passedBefore
        ? "ამ ცდაზე ზღვარს ვერ მიაღწიე, მაგრამ ადრე გავლილი ჩექპოინტი შენარჩუნდა."
        : "ლეველის გასავლელად საჭიროა მინიმუმ 50% და წარმატებული პრაქტიკული დავალება.";
    const nextLabel = courseComplete
      ? "კურსის მიმოხილვა"
      : nextStep?.type === "chapter"
        ? "თავის შემაჯამებელ ტესტზე გადასვლა"
        : nextStep?.type === "level"
          ? `გაგრძელება — ლეველი ${nextStep.index + 1}`
          : "სწავლის გაგრძელება";

    stage.innerHTML = `
      <div class="course-screen checkpoint-result screen-enter">
        <p class="course-kicker">${courseComplete ? "კურსი დასრულებულია" : "ჩექპოინტი"}</p>
        <h2>${courseComplete ? "HTML HOME დასრულებულია!" : escapeHtml(level.title)}</h2>
        <div class="score-card">
          <div><span>ამ ცდის ქულა</span><strong>${result.score}%</strong>${starsMarkup(result.score)}</div>
          <div><span>ლეველის რეკორდი</span><strong>${result.bestScore}%</strong>${starsMarkup(result.bestScore)}</div>
          <div><span>ratingScore</span><strong>${scoring.calculateRatingScore(courseState.bestScores)}</strong></div>
        </div>
        <p class="result-message ${result.passedThisAttempt ? "is-correct" : "is-warning"}">${outcome}</p>
        <p>მიიღე +${result.reward} XP${result.moduleBonus ? ` და კურსის დასრულებისთვის +${result.moduleBonus} XP` : ""}${result.saved ? "." : " ამ სესიაში ჩაირიცხა, მაგრამ localStorage-ში შენახვა ვერ მოხერხდა."}</p>
        ${renderNewBadges(result.newlyUnlockedBadges)}
        <div class="next-step-actions">
          ${result.passedBefore || result.passedThisAttempt
            ? `<button type="button" data-action="continue-course">${escapeHtml(nextLabel)}</button>`
            : ""}
          <button class="secondary-button" type="button" data-action="retry-level">ლეველის ხელახლა გავლა</button>
          <button class="text-button" type="button" data-action="dashboard">თემის მიმოხილვა</button>
        </div>
      </div>
    `;
    appendProgressMessage();
  }

  function renderNewBadges(badges) {
    if (!badges.length) return "";
    return `
      <section class="new-badges" aria-label="ახალი ბეჯები">
        <p class="course-kicker">ახალი ბეჯი${badges.length > 1 ? "ები" : ""}</p>
        ${badges.map((badge) => `<span class="badge-unlocked">${escapeHtml(badge.icon)} ${escapeHtml(badge.title)}</span>`).join("")}
      </section>
    `;
  }

  function renderChapterIntro() {
    currentModule = "html";
    currentScreen = "chapter-intro";
    currentLevelIndex = null;
    const courseState = getCourseState(currentTopic);
    renderSidebar();
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <button class="text-button course-back" type="button" data-action="dashboard">← თემის მიმოხილვაზე დაბრუნება</button>
        <p class="course-kicker">ჩექპოინტი · ლეველი 4 გავლილია</p>
        <h2>${escapeHtml(currentTopic.chapterTest.title)}</h2>
        <p>${escapeHtml(currentTopic.chapterTest.description)}</p>
        <ul class="chapter-recap">${currentTopic.levels.slice(0, 4).map((level) => `<li>${escapeHtml(level.title)}</li>`).join("")}</ul>
        <div class="checkpoint-strip">
          <span>გასავლელად საჭიროა ${currentTopic.chapterTest.passScore}%.</span>
          <span>წინა რეკორდი: ${courseState.chapterBestScore ?? "—"}%</span>
        </div>
        <p class="offline-note">ტестის კითხვები ოფლაინ რეჟიმშიც ხელმისაწვდომია. შეცდომისას მიიღებ მინიშნებას და შეგიძლია გამოცდა თავიდან დაიწყო.</p>
        <button type="button" data-action="start-chapter-test">შემაჯამებელი ტესტის დაწყება</button>
      </div>
    `;
    appendProgressMessage();
  }

  function renderChapterQuestion() {
    const test = currentTopic.chapterTest;
    const question = test.questions[chapterQuestionIndex];
    currentScreen = "chapter-test";
    chapterQuestionHadMistake = false;
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <button class="text-button course-back" type="button" data-action="chapter-intro">← გამოცდის მიმოხილვა</button>
        <p class="course-kicker">თავის დიდი ტესტი · კითხვა ${chapterQuestionIndex + 1} / ${test.questions.length}</p>
        <h2>${escapeHtml(question.prompt)}</h2>
        <div class="quiz-options">
          ${question.answers.map((answer, index) => `
            <button type="button" data-chapter-answer="${index}">${escapeHtml(answer)}</button>
          `).join("")}
        </div>
        <p class="quiz-feedback" role="status" aria-live="polite"></p>
        <button type="button" data-action="next-chapter-question" hidden>
          ${chapterQuestionIndex === test.questions.length - 1 ? "გამოცდის დასრულება" : "შემდეგი კითხვა"}
        </button>
      </div>
    `;
    appendProgressMessage();
  }

  function checkChapterAnswer(answerIndex) {
    if (
      currentScreen !== "chapter-test" ||
      stage.querySelector('[data-action="next-chapter-question"]:not([hidden])')
    ) {
      return;
    }

    const question = currentTopic.chapterTest.questions[chapterQuestionIndex];
    if (Number(answerIndex) !== question.correctAnswer) {
      chapterQuestionHadMistake = true;
      showFeedback(".quiz-feedback", `ჯერ არა. ${question.hint}`, "incorrect");
      playEffect("incorrect");
      return;
    }

    if (!chapterQuestionHadMistake) chapterFirstTryCorrect += 1;
    stage.querySelectorAll("[data-chapter-answer]").forEach((button) => { button.disabled = true; });
    showFeedback(".quiz-feedback", `სწორია! ${question.explanation || ""}`, "correct");
    stage.querySelector('[data-action="next-chapter-question"]').hidden = false;
    playEffect("correct");
  }

  function finishChapterTest() {
    const topic = currentTopic;
    const courseState = getCourseState(topic);
    const previousBadges = new Set(getUnlockedBadges(topic).map((badge) => badge.id));
    const test = topic.chapterTest;
    const score = scoring.calculateAssessmentScore(chapterFirstTryCorrect, test.questions.length);
    const previousBest = courseState.chapterBestScore;
    const bestScore = previousBest === null ? score : Math.max(previousBest, score);
    const reward = scoring.calculateXpReward(previousBest, score);
    const passedThisAttempt = score >= test.passScore;

    courseState.chapterBestScore = bestScore;
    courseState.chapterPassed = courseState.chapterPassed || passedThisAttempt;
    progress.xp += reward;
    const saved = saveProgress();
    const newlyUnlockedBadges = getUnlockedBadges(topic)
      .filter((badge) => !previousBadges.has(badge.id));
    lastChapterResult = {
      score,
      bestScore,
      reward,
      passedThisAttempt,
      passed: courseState.chapterPassed,
      saved,
      newlyUnlockedBadges,
    };
    if (newlyUnlockedBadges.length) playEffect("badge");
    currentScreen = "chapter-result";
    renderSidebar();
    renderChapterResult();
  }

  function renderChapterResult() {
    const result = lastChapterResult;
    const courseState = getCourseState(currentTopic);
    stage.innerHTML = `
      <div class="course-screen checkpoint-result screen-enter">
        <p class="course-kicker">${result.passed ? "ჩექპოინტი გავლილია" : "კიდევ ერთი ცდა"}</p>
        <h2>${escapeHtml(currentTopic.chapterTest.title)}</h2>
        <div class="score-card">
          <div><span>ამ ცდის ქულა</span><strong>${result.score}%</strong>${starsMarkup(result.score)}</div>
          <div><span>გამოცდის რეკორდი</span><strong>${result.bestScore}%</strong>${starsMarkup(result.bestScore)}</div>
          <div><span>ratingScore</span><strong>${scoring.calculateRatingScore(courseState.bestScores)}</strong></div>
        </div>
        <p class="result-message ${result.passedThisAttempt ? "is-correct" : "is-warning"}">
          ${result.passedThisAttempt ? "შესანიშნავია — მეხუთე დონე გაიხსნა!" : result.passed ? "გამოცდა ადრე უკვე ჩააბარე; ჩექპოინტი შენარჩუნებულია." : `გასავლელად ${currentTopic.chapterTest.passScore}% გჭირდება. შეგიძლია თავიდან სცადო.`}
        </p>
        <p>მიიღე +${result.reward} XP${result.saved ? "." : " ამ სესიაში ჩაირიცხა, მაგრამ localStorage-ში შენახვა ვერ მოხერხდა."}</p>
        ${renderNewBadges(result.newlyUnlockedBadges)}
        <div class="next-step-actions">
          ${result.passed ? '<button type="button" data-action="continue-course">მეხუთე დონეზე გადასვლა</button>' : ""}
          <button class="secondary-button" type="button" data-action="retry-chapter">გამოცდის თავიდან ცდა</button>
          <button class="text-button" type="button" data-action="dashboard">თემის მიმოხილვა</button>
        </div>
      </div>
    `;
    appendProgressMessage();
  }

  function renderQuiz(moduleId) {
    const module = MODULES[moduleId];
    const question = module.questions[selectorQuestionIndex];
    selectorQuestionAnswered = false;
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <p class="course-kicker">სხვა არენა</p>
        <h2>${escapeHtml(module.title)}</h2>
        <p>${escapeHtml(module.description)}</p>
        <p class="quiz-progress">კითხვა ${selectorQuestionIndex + 1} / ${module.questions.length}</p>
        <h3>${escapeHtml(question.prompt)}</h3>
        <div class="quiz-options">
          ${question.answers.map((answer, index) => `
            <button type="button" data-answer="${index}">${escapeHtml(answer)}</button>
          `).join("")}
        </div>
        <p class="quiz-feedback" role="status" aria-live="polite"></p>
        <button class="quiz-next" type="button" data-action="next-question" hidden>
          ${selectorQuestionIndex === module.questions.length - 1 ? "მოდულის დასრულება" : "შემდეგი კითხვა"}
        </button>
      </div>
    `;
    appendProgressMessage();
  }

  function renderQuizCompletion(moduleId, wasCompletedBefore, saved) {
    const status = wasCompletedBefore
      ? "მოდული თავიდან გაიარე; დამატებითი XP არ გაიცემა."
      : saved
        ? `შესანიშნავია! +${XP_PER_MODULE} XP დაემატა.`
        : `მოდული დასრულდა და XP ამ სესიაში დაემატა, მაგრამ localStorage-ში შენახვა ვერ მოხერხდა.`;
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <h2>${escapeHtml(MODULES[moduleId].title)} — დასრულებულია!</h2>
        <p>${status}</p>
        <button type="button" data-action="replay-quiz">თავიდან თამაში</button>
      </div>
    `;
    appendProgressMessage();
  }

  function renderGitMenu() {
    currentScreen = "git-menu";
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <p class="course-kicker">სხვა არენა</p>
        <h2>Git &amp; GitHub</h2>
        <p class="course-introduction">ვერსიების კონტროლი და კოდის გაზიარება GitHub-ზე.</p>
        <div class="git-lesson-list">
          ${MODULES.git.lessons.map((lesson, index) => `
            <button class="git-lesson-card" type="button" data-git-lesson="${index}">
              <span class="git-lesson-num">${String(index + 1).padStart(2, "0")}</span>
              <span class="git-lesson-info">
                <span class="course-kicker">${escapeHtml(lesson.kicker)}</span>
                <strong>${escapeHtml(lesson.title)}</strong>
              </span>
              <span class="git-lesson-arrow" aria-hidden="true">→</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    appendProgressMessage();
  }

  function renderGitLesson() {
    const lesson = MODULES.git.lessons[gitLessonIndex];
    currentScreen = "git-lesson";
    gitQuestionIndex = 0;
    gitQuestionAnswered = false;
    const theorySections = Array.isArray(lesson.theory) ? lesson.theory : [lesson.theory];
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <button class="text-button course-back" type="button" data-action="git-menu">← Git &amp; GitHub მენიუ</button>
        <p class="course-kicker">Git &amp; GitHub · ${escapeHtml(lesson.kicker)}</p>
        <h2>${escapeHtml(lesson.title)}</h2>
        ${theorySections.map((section) => `<p>${escapeHtml(section)}</p>`).join("")}
        <pre class="adventure-code"><code>${escapeHtml(lesson.example)}</code></pre>
        <button type="button" data-action="start-git-quiz">ტესტის დაწყება →</button>
      </div>
    `;
    appendProgressMessage();
  }

  function renderGitQuestion() {
    const lesson = MODULES.git.lessons[gitLessonIndex];
    const question = lesson.quiz[gitQuestionIndex];
    currentScreen = "git-quiz";
    gitQuestionAnswered = false;
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <button class="text-button course-back" type="button" data-action="git-lesson-back">← გაკვეთილზე დაბრუნება</button>
        <p class="course-kicker">Git &amp; GitHub · ${escapeHtml(lesson.title)} · კითხვა ${gitQuestionIndex + 1} / ${lesson.quiz.length}</p>
        <h2>${escapeHtml(question.prompt)}</h2>
        <div class="quiz-options">
          ${question.answers.map((answer, index) => `
            <button type="button" data-git-answer="${index}">${escapeHtml(answer)}</button>
          `).join("")}
        </div>
        <p class="quiz-feedback" role="status" aria-live="polite"></p>
        <button class="quiz-next" type="button" data-action="next-git-question" hidden>
          ${gitQuestionIndex === lesson.quiz.length - 1 ? "გაკვეთილის დასრულება" : "შემდეგი კითხვა"}
        </button>
      </div>
    `;
    appendProgressMessage();
  }

  function renderFlexboxIntro() {
    stage.innerHTML = `
      <div class="course-screen screen-enter">
        <h2>Flexbox Arena</h2>
        <p>მოემზადე flex კონტეინერისა და ელემენტების განლაგების გამოწვევისთვის.</p>
        <button type="button" data-action="start-flex-game">თამაშის დაწყება</button>
        <p class="quiz-feedback" role="status" aria-live="polite"></p>
      </div>
    `;
    appendProgressMessage();
    if (progress.completed.includes("flexbox")) {
      stage.querySelector(".quiz-feedback").textContent = `ეს მოდული დასრულებულია. +${XP_PER_MODULE} XP მიღებულია.`;
    }
  }

  function completeModule(moduleId) {
    if (!MODULE_IDS.includes(moduleId) || progress.completed.includes(moduleId)) return false;

    progress.completed.push(moduleId);
    progress.xp += XP_PER_MODULE;
    const saved = saveProgress();
    renderSidebar();
    return saved;
  }

  function selectTopic(topicId) {
    const topic = topics.find((entry) => entry.id === topicId);
    if (!topic) return;
    currentTopic = topic;
    currentModule = "html";
    currentLevelIndex = null;
    renderDashboard(topic);
  }

  function selectModule(moduleId) {
    if (!MODULE_IDS.includes(moduleId)) return;
    currentModule = moduleId;
    currentLevelIndex = null;

    if (moduleId === "html") {
      renderDashboard(currentTopic);
    } else if (moduleId === "git") {
      currentScreen = "git-menu";
      gitLessonIndex = 0;
      gitQuestionIndex = 0;
      gitQuestionAnswered = false;
      renderSidebar();
      renderGitMenu();
    } else if (MODULES[moduleId]) {
      currentScreen = "selectors-quiz";
      selectorQuestionIndex = 0;
      renderSidebar();
      renderQuiz(moduleId);
    } else {
      currentScreen = "flexbox-intro";
      renderSidebar();
      renderFlexboxIntro();
    }

    if (moduleId === "flexbox") {
      window.dispatchEvent(new CustomEvent("arcade:module-selected", { detail: { moduleId } }));
    }
  }

  function getAdminCredential() {
    let saved;
    try {
      saved = window.localStorage.getItem(ADMIN_AUTH_KEY);
      if (!saved) return null;
      const credential = JSON.parse(saved);
      if (
        !isObject(credential) ||
        credential.version !== 1 ||
        credential.iterations !== 210_000 ||
        typeof credential.salt !== "string" ||
        !/^[0-9a-f]{32}$/i.test(credential.salt) ||
        typeof credential.hash !== "string" ||
        !/^[0-9a-f]{64}$/i.test(credential.hash)
      ) {
        throw new Error("Saved administrator credential has an invalid format.");
      }
      return credential;
    } catch (error) {
      console.error("Could not read the administrator credential.", error);
      return null;
    }
  }

  function renderAdminGate(setupMode = !getAdminCredential()) {
    currentScreen = "admin-access";
    const title = setupMode ? "ადმინისტრატორის კოდის შექმნა" : "ადმინისტრატორის შესვლა";
    const instructions = setupMode
      ? "პირველი გამოყენებისას შექმენი მინიმუმ 8-სიმბოლოიანი კოდი."
      : "შეიყვანე შენი ადმინისტრატორის კოდი კითხვების რედაქტორში შესასვლელად.";
    stage.innerHTML = `
      <div class="course-screen admin-screen screen-enter">
        <button class="text-button course-back" type="button" data-action="admin-close">← კურსზე დაბრუნება</button>
        <p class="course-kicker">ადმინისტრატორის წვდომა</p>
        <h2>${title}</h2>
        <p>${instructions}</p>
        <p class="admin-local-warning">კოდი ამ მოწყობილობაზე დაცული hash-ით ინახება. ეს ადგილობრივი ინტერფეისის კეტია და არა დაცვა იმ ადამიანისგან, ვისაც კომპიუტერზე ან აპის ფაილებზე სრული წვდომა აქვს.</p>
        <label class="admin-field">ადმინისტრატორის კოდი
          <input type="password" data-admin-code autocomplete="${setupMode ? "new-password" : "current-password"}" minlength="8" maxlength="128">
        </label>
        ${setupMode ? `
          <label class="admin-field">კოდის გამეორება
            <input type="password" data-admin-confirm autocomplete="new-password" minlength="8" maxlength="128">
          </label>
          <button type="button" data-action="admin-setup">კოდის შენახვა და შესვლა</button>
        ` : '<button type="button" data-action="admin-login">შესვლა</button>'}
        <p class="admin-feedback" data-admin-feedback role="status" aria-live="polite"></p>
      </div>
    `;
    appendProgressMessage();
  }

  async function setupAdminCode() {
    const codeInput = stage.querySelector("[data-admin-code]");
    const confirmationInput = stage.querySelector("[data-admin-confirm]");
    const code = codeInput.value;
    if (code.trim().length < 8 || code.length > 128) {
      showFeedback("[data-admin-feedback]", "კოდი უნდა შეიცავდეს მინიმუმ 8 და მაქსიმუმ 128 სიმბოლოს.", "incorrect");
      return;
    }
    if (code !== confirmationInput.value) {
      showFeedback("[data-admin-feedback]", "კოდები ერთმანეთს არ ემთხვევა.", "incorrect");
      return;
    }

    try {
      const credential = await adminAuth.createCredential(code);
      window.localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(credential));
      adminUnlocked = true;
      renderAdminEditor();
    } catch (error) {
      console.error("Could not create the administrator credential.", error);
      showFeedback("[data-admin-feedback]", "კოდის დაცულად შენახვა ვერ მოხერხდა.", "incorrect");
    }
  }

  async function loginAdmin() {
    const code = stage.querySelector("[data-admin-code]").value;
    const credential = getAdminCredential();
    if (!credential) {
      renderAdminGate(true);
      return;
    }

    try {
      if (!await adminAuth.verifyCode(code, credential)) {
        showFeedback("[data-admin-feedback]", "კოდი არასწორია.", "incorrect");
        return;
      }
      adminUnlocked = true;
      renderAdminEditor();
    } catch (error) {
      console.error("Could not verify the administrator credential.", error);
      showFeedback("[data-admin-feedback]", "კოდის შემოწმება ვერ მოხერხდა.", "incorrect");
    }
  }

  function renderAdminEditor(selectedKey = questionEntries[0]?.key) {
    if (!adminUnlocked) {
      renderAdminGate(false);
      return;
    }
    const entry = questionEntries.find((candidate) => candidate.key === selectedKey) || questionEntries[0];
    if (!entry) throw new Error("No editable quiz questions are available.");

    const question = entry.question;
    const optionsMarkup = Array.isArray(question.answers)
      ? `
        <fieldset class="admin-answer-options">
          <legend>პასუხების ვარიანტები</legend>
          ${question.answers.map((answer, index) => `
            <label class="admin-field">ვარიანტი ${index + 1}
              <textarea data-admin-answer="${index}" maxlength="500" required>${escapeHtml(answer)}</textarea>
            </label>
          `).join("")}
          <label class="admin-field">სწორი ვარიანტი
            <select data-admin-correct-answer>
              ${question.answers.map((_, index) => `
                <option value="${index}" ${question.correctAnswer === index ? "selected" : ""}>ვარიანტი ${index + 1}</option>
              `).join("")}
            </select>
          </label>
        </fieldset>
      `
      : `
        <label class="admin-field">სწორი პასუხი
          <input type="text" data-admin-expected maxlength="1000" value="${escapeHtml(question.expected)}" required>
        </label>
        <label class="admin-field">კოდის შაბლონი
          <textarea data-admin-template maxlength="5000" required>${escapeHtml(question.template)}</textarea>
        </label>
      `;

    currentScreen = "admin-editor";
    stage.innerHTML = `
      <div class="course-screen admin-screen screen-enter">
        <div class="admin-header">
          <div><p class="course-kicker">ადმინისტრატორის რეჟიმი</p><h2>კითხვების რედაქტორი</h2></div>
          <button class="secondary-button" type="button" data-action="admin-logout">გასვლა</button>
        </div>
        <p>ცვლილებები ამ მოწყობილობაზე შეინახება და თამაშის კითხვებზე აისახება; XP და გავლილი პროგრესი უცვლელი დარჩება.</p>
        <label class="admin-field">შეკითხვა
          <select data-admin-question>
            ${questionEntries.map((option) => `
              <option value="${escapeHtml(option.key)}" ${option.key === entry.key ? "selected" : ""}>${escapeHtml(option.label)}</option>
            `).join("")}
          </select>
        </label>
        <p class="admin-edit-status">${questionEdits[entry.key] ? "შეკითხვა შეცვლილია" : "საწყისი ვერსია"}</p>
        <form class="admin-question-form" data-admin-form>
          <label class="admin-field">შეკითხვის ტექსტი
            <textarea data-admin-prompt maxlength="500" required>${escapeHtml(question.prompt)}</textarea>
          </label>
          ${optionsMarkup}
          ${typeof question.code === "string" ? `
            <label class="admin-field">კოდის მაგალითი
              <textarea data-admin-code maxlength="5000" required>${escapeHtml(question.code)}</textarea>
            </label>
          ` : ""}
          <label class="admin-field">მინიშნება
            <textarea data-admin-hint maxlength="1000">${escapeHtml(question.hint || "")}</textarea>
          </label>
          <label class="admin-field">განმარტება
            <textarea data-admin-explanation maxlength="1000">${escapeHtml(question.explanation || "")}</textarea>
          </label>
          <div class="admin-actions">
            <button type="submit">ცვლილებების შენახვა</button>
            <button class="secondary-button" type="button" data-action="admin-revert" ${questionEdits[entry.key] ? "" : "disabled"}>საწყისი ვერსიის აღდგენა</button>
            <button class="text-button" type="button" data-action="admin-close">კურსზე დაბრუნება</button>
          </div>
          <p class="admin-feedback" data-admin-feedback role="status" aria-live="polite">${escapeHtml(questionEditsError)}</p>
        </form>
      </div>
    `;
    appendProgressMessage();
  }

  function saveAdminQuestion() {
    if (!adminUnlocked) return;
    const entry = questionEntries.find((candidate) =>
      candidate.key === stage.querySelector("[data-admin-question]").value,
    );
    if (!entry) {
      showFeedback("[data-admin-feedback]", "შეკითხვა ვერ მოიძებნა.", "incorrect");
      return;
    }

    const question = entry.question;
    const edit = {
      prompt: stage.querySelector("[data-admin-prompt]").value.trim(),
      hint: stage.querySelector("[data-admin-hint]").value.trim(),
      explanation: stage.querySelector("[data-admin-explanation]").value.trim(),
    };
    if (Array.isArray(question.answers)) {
      edit.answers = Array.from(stage.querySelectorAll("[data-admin-answer]"), (field) => field.value.trim());
      edit.correctAnswer = Number(stage.querySelector("[data-admin-correct-answer]").value);
    } else {
      edit.expected = stage.querySelector("[data-admin-expected]").value.trim();
      edit.template = stage.querySelector("[data-admin-template]").value;
    }
    if (typeof question.code === "string") {
      edit.code = stage.querySelector("[data-admin-code]").value;
    }

    if (!isValidQuestionEdit(question, edit)) {
      showFeedback("[data-admin-feedback]", "შეამოწმე ველები: შეკითხვა, პასუხები და სწორი ვარიანტი სავალდებულოა.", "incorrect");
      return;
    }

    const updatedEdits = { ...questionEdits, [entry.key]: edit };
    try {
      window.localStorage.setItem(QUESTION_EDITS_KEY, JSON.stringify(updatedEdits));
    } catch (error) {
      console.error("Could not save the edited quiz question.", error);
      showFeedback("[data-admin-feedback]", "ცვლილების შენახვა ვერ მოხერხდა.", "incorrect");
      return;
    }

    questionEdits = updatedEdits;
    questionEditsError = "";
    applyQuestionEdits();
    showFeedback("[data-admin-feedback]", "ცვლილება შენახულია. პროგრესი და XP უცვლელია.", "correct");
    stage.querySelector('[data-action="admin-revert"]').disabled = false;
    stage.querySelector(".admin-edit-status").textContent = "შეკითხვა შეცვლილია";
  }

  function revertAdminQuestion() {
    if (!adminUnlocked) return;
    const selectedKey = stage.querySelector("[data-admin-question]").value;
    if (!questionEdits[selectedKey]) return;

    const updatedEdits = { ...questionEdits };
    delete updatedEdits[selectedKey];
    try {
      if (Object.keys(updatedEdits).length) {
        window.localStorage.setItem(QUESTION_EDITS_KEY, JSON.stringify(updatedEdits));
      } else {
        window.localStorage.removeItem(QUESTION_EDITS_KEY);
      }
    } catch (error) {
      console.error("Could not restore the original quiz question.", error);
      showFeedback("[data-admin-feedback]", "საწყისი ვერსიის აღდგენა ვერ მოხერხდა.", "incorrect");
      return;
    }

    questionEdits = updatedEdits;
    applyQuestionEdits();
    renderAdminEditor(selectedKey);
    showFeedback("[data-admin-feedback]", "საწყისი შეკითხვა აღდგა.", "correct");
  }

  function closeAdmin() {
    adminUnlocked = false;
    currentModule = "html";
    renderDashboard(currentTopic);
  }

  function executeNextStep() {
    const nextStep = getNextStep(currentTopic, getCourseState(currentTopic));
    if (!nextStep) {
      openLevel(currentTopic, currentTopic.levels.length - 1);
    } else if (nextStep.type === "chapter") {
      renderChapterIntro();
    } else {
      openLevel(currentTopic, nextStep.index);
    }
  }

  function setDrawerOpen(open) {
    const shouldOpen = open && window.matchMedia("(max-width: 900px)").matches;
    sidebar.classList.toggle("is-open", shouldOpen);
    sidebarBackdrop.hidden = !shouldOpen;
    sidebarToggle.setAttribute("aria-expanded", String(shouldOpen));
    sidebarToggle.setAttribute("aria-label", shouldOpen ? "სასწავლო მენიუს დახურვა" : "სასწავლო მენიუს გახსნა");
    document.body.classList.toggle("drawer-open", shouldOpen);
  }

  function playEffect(kind) {
    if (!progress.settings.soundEffects || !window.AudioContext) return;
    if (!audioContext) audioContext = new window.AudioContext();
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const frequency = kind === "incorrect" ? 220 : kind === "badge" ? 880 : 660;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    volume.gain.setValueAtTime(0.035, now);
    volume.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.16);

    if (audioContext.state === "suspended") {
      audioContext.resume().catch((error) => {
        console.error("Could not start Arcade Hub sound effects.", error);
        progress.settings.soundEffects = false;
        saveProgress();
        renderSidebar();
      });
    }
  }

  function handleSidebarAction(button) {
    if (button.dataset.navAction === "topic-toggle") {
      const topicId = button.dataset.topic;
      const topic = topics.find((entry) => entry.id === topicId);
      if (!topic) return;
      if (expandedTopics.has(topicId)) {
        expandedTopics.delete(topicId);
      } else {
        expandedTopics.add(topicId);
      }
      if (currentModule !== "html" || currentTopic.id !== topicId) {
        currentTopic = topic;
        currentModule = "html";
        currentLevelIndex = null;
        renderDashboard(topic);
      } else {
        renderSidebar();
      }
    } else if (button.dataset.navAction === "topic") {
      selectTopic(button.dataset.topic);
    } else if (button.dataset.navAction === "level") {
      const topic = topics.find((entry) => entry.id === button.dataset.topic);
      if (topic) openLevel(topic, Number(button.dataset.index));
    } else if (button.dataset.navAction === "chapter") {
      const topic = topics.find((entry) => entry.id === button.dataset.topic);
      if (topic && canStartChapterTest(topic, getCourseState(topic))) renderChapterIntro();
    } else if (button.dataset.navAction === "module") {
      selectModule(button.dataset.module);
    }
    setDrawerOpen(false);
  }

  sidebar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-nav-action]");
    if (button && sidebar.contains(button) && !button.disabled) handleSidebarAction(button);
  });

  sidebar.addEventListener("change", (event) => {
    const toggle = event.target.closest("[data-setting]");
    if (!toggle || !sidebar.contains(toggle) || toggle.disabled) return;
    progress.settings[toggle.dataset.setting] = toggle.checked;
    applySettings();
    saveProgress();
    renderSidebar();
  });

  sidebarToggle.addEventListener("click", () => {
    setDrawerOpen(!sidebar.classList.contains("is-open"));
  });
  sidebarBackdrop.addEventListener("click", () => setDrawerOpen(false));
  window.addEventListener("resize", () => {
    if (!window.matchMedia("(max-width: 900px)").matches) setDrawerOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setDrawerOpen(false);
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

  stage.addEventListener("input", (event) => {
    if (event.target.matches("[data-practice-code]")) practiceDraft = event.target.value;
  });

  stage.addEventListener("change", (event) => {
    if (event.target.matches("[data-admin-question]") && currentScreen === "admin-editor") {
      renderAdminEditor(event.target.value);
    }
  });

  stage.addEventListener("submit", (event) => {
    if (event.target.matches("[data-admin-form]")) {
      event.preventDefault();
      saveAdminQuestion();
    }
  });

  stage.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches("[data-code-answer]")) {
      event.preventDefault();
      checkLevelAnswer(event.target.value);
    }
  });

  stage.addEventListener("click", (event) => {
    const levelAnswer = event.target.closest("[data-question-answer]");
    if (levelAnswer && stage.contains(levelAnswer)) {
      checkLevelAnswer(Number(levelAnswer.dataset.questionAnswer));
      return;
    }

    const chapterAnswer = event.target.closest("[data-chapter-answer]");
    if (chapterAnswer && stage.contains(chapterAnswer)) {
      checkChapterAnswer(Number(chapterAnswer.dataset.chapterAnswer));
      return;
    }

    const selectorAnswer = event.target.closest("[data-answer]");
    if (selectorAnswer && stage.contains(selectorAnswer) && currentScreen === "selectors-quiz" && !selectorQuestionAnswered) {
      const question = MODULES.selectors.questions[selectorQuestionIndex];
      const answerIndex = Number(selectorAnswer.dataset.answer);
      if (answerIndex !== question.correctAnswer) {
        showFeedback(".quiz-feedback", `ჯერ არა. ${question.hint}`, "incorrect");
        return;
      }
      selectorQuestionAnswered = true;
      stage.querySelectorAll("[data-answer]").forEach((button) => { button.disabled = true; });
      showFeedback(".quiz-feedback", `სწორია! ${question.explanation}`, "correct");
      stage.querySelector('[data-action="next-question"]').hidden = false;
      return;
    }

    const gitLessonButton = event.target.closest("[data-git-lesson]");
    if (gitLessonButton && stage.contains(gitLessonButton)) {
      gitLessonIndex = Number(gitLessonButton.dataset.gitLesson);
      renderGitLesson();
      return;
    }

    const gitAnswer = event.target.closest("[data-git-answer]");
    if (gitAnswer && stage.contains(gitAnswer) && currentScreen === "git-quiz" && !gitQuestionAnswered) {
      const question = MODULES.git.lessons[gitLessonIndex].quiz[gitQuestionIndex];
      const answerIndex = Number(gitAnswer.dataset.gitAnswer);
      if (answerIndex !== question.correctAnswer) {
        showFeedback(".quiz-feedback", `ჯერ არა. ${question.hint}`, "incorrect");
        playEffect("incorrect");
        return;
      }
      gitQuestionAnswered = true;
      stage.querySelectorAll("[data-git-answer]").forEach((btn) => { btn.disabled = true; });
      showFeedback(".quiz-feedback", `სწორია! ${question.explanation}`, "correct");
      stage.querySelector('[data-action="next-git-question"]').hidden = false;
      playEffect("correct");
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton || !stage.contains(actionButton)) return;
    const action = actionButton.dataset.action;

    if (action === "dashboard") {
      renderDashboard(currentTopic);
    } else if (action === "admin-setup") {
      setupAdminCode();
    } else if (action === "admin-login") {
      loginAdmin();
    } else if (action === "admin-close" || action === "admin-logout") {
      closeAdmin();
    } else if (action === "admin-revert") {
      revertAdminQuestion();
    } else if (action === "continue-course") {
      executeNextStep();
    } else if (action === "start-level-quiz") {
      currentQuestionIndex = 0;
      quizFirstTryCorrect = 0;
      currentQuestionHadMistake = false;
      renderLevelQuiz();
    } else if (action === "check-code-answer") {
      checkLevelAnswer(stage.querySelector("[data-code-answer]").value);
    } else if (action === "next-level-question") {
      if (currentQuestionIndex < currentTopic.levels[currentLevelIndex].quiz.length - 1) {
        currentQuestionIndex += 1;
        renderLevelQuiz();
      } else {
        renderPractice();
      }
    } else if (action === "validate-practice") {
      validatePractice();
    } else if (action === "finish-level" && practicePassed) {
      completeLevelAttempt();
    } else if (action === "retry-level") {
      openLevel(currentTopic, currentLevelIndex);
    } else if (action === "chapter-intro") {
      renderChapterIntro();
    } else if (action === "start-chapter-test") {
      chapterQuestionIndex = 0;
      chapterFirstTryCorrect = 0;
      renderChapterQuestion();
    } else if (action === "next-chapter-question") {
      if (chapterQuestionIndex < currentTopic.chapterTest.questions.length - 1) {
        chapterQuestionIndex += 1;
        renderChapterQuestion();
      } else {
        finishChapterTest();
      }
    } else if (action === "retry-chapter") {
      renderChapterIntro();
    } else if (action === "next-question" && selectorQuestionAnswered) {
      if (selectorQuestionIndex < MODULES.selectors.questions.length - 1) {
        selectorQuestionIndex += 1;
        renderQuiz("selectors");
      } else {
        const wasCompletedBefore = progress.completed.includes("selectors");
        const saved = completeModule("selectors");
        renderQuizCompletion("selectors", wasCompletedBefore, saved);
      }
    } else if (action === "replay-quiz") {
      selectorQuestionIndex = 0;
      renderQuiz("selectors");
    } else if (action === "git-menu") {
      currentScreen = "git-menu";
      renderSidebar();
      renderGitMenu();
    } else if (action === "start-git-quiz") {
      gitQuestionIndex = 0;
      gitQuestionAnswered = false;
      renderGitQuestion();
    } else if (action === "git-lesson-back") {
      renderGitLesson();
    } else if (action === "next-git-question") {
      const lesson = MODULES.git.lessons[gitLessonIndex];
      if (gitQuestionIndex < lesson.quiz.length - 1) {
        gitQuestionIndex += 1;
        renderGitQuestion();
      } else {
        const isLast = gitLessonIndex === MODULES.git.lessons.length - 1;
        stage.innerHTML = `
          <div class="course-screen screen-enter">
            <p class="course-kicker">Git &amp; GitHub · ${escapeHtml(lesson.kicker)}</p>
            <h2>${escapeHtml(lesson.title)} — დასრულებულია! ✓</h2>
            <p>გაკვეთილი წარმატებით გაიარე.</p>
            <div class="next-step-actions">
              ${isLast ? "" : `<button type="button" data-action="next-git-lesson">შემდეგი გაკვეთილი →</button>`}
              <button class="${isLast ? "" : "secondary-button"}" type="button" data-action="git-menu">← Git მენიუ</button>
            </div>
            ${isLast ? `<p class="quiz-feedback is-correct" style="margin-top:8px">Git &amp; GitHub კურსი სრულად გაიარე! 🎉</p>` : ""}
          </div>
        `;
        appendProgressMessage();
        playEffect("badge");
      }
    } else if (action === "next-git-lesson") {
      gitLessonIndex += 1;
      renderGitLesson();
    } else if (action === "start-flex-game") {
      window.dispatchEvent(new CustomEvent("arcade:flexbox-start"));
      const feedback = stage.querySelector(".quiz-feedback");
      if (feedback && !progress.completed.includes("flexbox")) {
        feedback.textContent = "Flexbox Arena იტვირთება...";
      }
    }
  });

  adminAccessButton.addEventListener("click", () => {
    if (adminUnlocked) {
      renderAdminEditor();
    } else {
      renderAdminGate();
    }
  });

  window.addEventListener("online", () => {
    if (currentScreen === "theory") renderTheory();
  });
  window.addEventListener("offline", () => {
    if (currentScreen === "theory") renderTheory();
  });

  window.ArcadeHub = {
    completeModule,
    getProgress: () => ({ xp: progress.xp, completed: [...progress.completed] }),
  };

})();
