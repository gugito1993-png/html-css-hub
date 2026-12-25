(() => {
  const videoRef = "https://www.youtube.com/watch?v=BzYMFd-lQL4";

  window.ArcadeCurriculumBatches = window.ArcadeCurriculumBatches || [];
  window.ArcadeCurriculumBatches.push({
    id: "html-batch-1",
    topics: [
      {
        id: "html-home",
        chapter: "HTML HOME",
        title: "HTML HOME / Introduction",
        summary: "HTML-ის პირველი ნაბიჯები",
        introduction: "გაიარე ხუთი დონე: ააწყვე გვერდის ჩონჩხი, მონიშნე შიგთავსი, დაამატე მედია, შემდეგ კი შექმენი სიები, ცხრილი და ფორმა.",
        videoRef,
        startSec: 0,
        levels: [
          {
            id: "document-skeleton",
            title: "დოკუმენტის ჩონჩხი",
            summary: "DOCTYPE, html, head, title და body",
            theory: "HTML ფაილი იწყება <!DOCTYPE html>-ით. <html> მთელ დოკუმენტს აერთიანებს; <head> გვერდის ინფორმაციას ინახავს; <title> ჩანართის სახელს ადგენს; <body> კი გვერდზე ხილულ შიგთავსს შეიცავს.",
            example: `<!DOCTYPE html>
<html lang="ka">
  <head>
    <title>ჩემი გვერდი</title>
  </head>
  <body>
    <h1>გამარჯობა!</h1>
  </body>
</html>`,
            quiz: [
              {
                type: "mcq",
                prompt: "რომელი დეკლარაციით იწყება თანამედროვე HTML დოკუმენტი?",
                answers: ["<!DOCTYPE html>", "<!HTML>", "<doctype>"],
                correctAnswer: 0,
                hint: "დეკლარაცია ძახილის ნიშნით იწყება და HTML-ის დოკუმენტის ტიპს უთითებს.",
                explanation: "<!DOCTYPE html> დოკუმენტის დასაწყისში იწერება.",
              },
              {
                type: "code-fill",
                prompt: "ჩასვი გვერდის ჩანართის სათაური.",
                template: "<head>\n  ___\n</head>",
                expected: "<title>ჩემი გვერდი</title>",
                hint: "სათაურის ელემენტი <head>-ში იწერება და <title>-ით იწყება.",
                explanation: "<title>ჩემი გვერდი</title> ჩანართის სათაურს განსაზღვრავს.",
              },
              {
                type: "find-error",
                prompt: "რა არის ამ კოდში შეცდომა?",
                code: "<body>\n  <title>ჩემი გვერდი</title>\n  <h1>გამარჯობა!</h1>\n</body>",
                answers: [
                  "<title> უნდა იყოს <head>-ში და არა <body>-ში.",
                  "<h1> მხოლოდ <head>-ში შეიძლება.",
                  "<body> აუცილებლად <title>-ის შემდეგ იხსნება.",
                ],
                correctAnswer: 0,
                hint: "გაიხსენე, სად იწერება ჩანართის სახელი და სად — ხილული შიგთავსი.",
                explanation: "<title> გვერდის ინფორმაციას ეკუთვნის და <head>-ში უნდა მოთავსდეს.",
              },
            ],
            practice: {
              instructions: "შეავსე სათაური და მთავარი ტექსტი. გვერდს უნდა ჰქონდეს ქართული ენის ნიშანი და სწორი დოკუმენტის ტიპი.",
              starterCode: `<!DOCTYPE html>
<html lang="ka">
  <head>
    <title></title>
  </head>
  <body>
    <h1></h1>
  </body>
</html>`,
              checks: [
                { type: "doctype", expected: "html", label: "HTML დოკუმენტის ტიპი", hint: "ფაილი <!DOCTYPE html>-ით უნდა დაიწყოს." },
                { type: "attribute", selector: "html", attribute: "lang", equals: "ka", label: "გვერდის ენა", hint: "html ელემენტს lang=\"ka\" ატრიბუტი დაუმატე." },
                { type: "text", selector: "head > title", nonEmpty: true, label: "ჩანართის სათაური", hint: "<title>-ში ჩაწერე მოკლე სათაური." },
                { type: "text", selector: "body > h1", nonEmpty: true, label: "ხილული მთავარი სათაური", hint: "<body>-ში <h1> ელემენტს ტექსტი დაუმატე." },
              ],
            },
          },
          {
            id: "elements-and-attributes",
            title: "ელემენტები და ატრიბუტები",
            summary: "გამხსნელი/დამხურავი ტეგები და ატრიბუტები",
            theory: "ელემენტს ხშირად გამხსნელი და დამხურავი ტეგი აქვს, მაგალითად <p> და </p>. <img> ცარიელი ელემენტია და დახურვის ტეგი არ სჭირდება. lang ენას, id უნიკალურ იდენტიფიკატორს, class ჯგუფს, title კი დამატებით აღწერას აღნიშნავს.",
            example: `<p id="intro" class="note" title="მოკლე აღწერა">გამარჯობა!</p>
<img src="map.png" alt="რუკის სურათი">`,
            quiz: [
              {
                type: "mcq",
                prompt: "რომელი მაგალითი სწორად ხურავს აბზაცის ელემენტს?",
                answers: ["<p>ტექსტი</p>", "</p>ტექსტი<p>", "<p/>ტექსტი"],
                correctAnswer: 0,
                hint: "გამხსნელ ტეგს მოსდევს შიგთავსი, შემდეგ კი დახურვის ტეგი.",
                explanation: "<p>ტექსტი</p> გამხსნელ და დამხურავ ტეგებს სწორად იყენებს.",
              },
              {
                type: "code-fill",
                prompt: "ჩასვი სურათის ტექსტური აღწერის ატრიბუტი.",
                template: `<img src="map.png" ___="ძველი თბილისის რუკა">`,
                expected: "alt",
                hint: "ატრიბუტის სახელი alternative text-ს უკავშირდება.",
                explanation: "alt ატრიბუტი სურათს ტექსტურად აღწერს.",
              },
              {
                type: "find-error",
                prompt: "რომელი შეცდომაა სურათის ამ ელემენტში?",
                code: `<img src="map.png" alt="რუკა"></img>`,
                answers: [
                  "<img> ცარიელი ელემენტია და </img> დახურვის ტეგი არ სჭირდება.",
                  "სურათის ელემენტი აუცილებლად <picture> შიგნით უნდა იყოს.",
                  "alt ატრიბუტი მხოლოდ <a>-ზე გამოიყენება.",
                ],
                correctAnswer: 0,
                hint: "<img> თავად შიგთავსს არ შეიცავს და ცარიელ ელემენტად იწერება.",
                explanation: "<img> ცარიელი ელემენტია; მისთვის </img> არ იწერება.",
              },
            ],
            practice: {
              instructions: "დაამატე აბზაცს id, class და title; სურათს კი src და alt.",
              starterCode: `<p id="intro" class="note" title="">HTML-ს ვსწავლობ.</p>
<img src="map.png" alt="">`,
              checks: [
                { type: "attribute", selector: "p#intro", attribute: "class", includes: "note", label: "აბზაცის კლასი", hint: "აბზაცს class=\"note\" დაუტოვე." },
                { type: "attribute", selector: "p#intro", attribute: "title", nonEmpty: true, label: "დამატებითი აღწერა", hint: "აბზაცის title ატრიბუტში მოკლე აღწერა ჩაწერე." },
                { type: "attribute", selector: "img", attribute: "src", nonEmpty: true, label: "სურათის მისამართი", hint: "img-ს src ატრიბუტი სჭირდება." },
                { type: "attribute", selector: "img", attribute: "alt", nonEmpty: true, label: "სურათის ტექსტური აღწერა", hint: "სურათს alt ატრიბუტში ტექსტური აღწერა დაუმატე." },
              ],
            },
          },
          {
            id: "text-and-formatting",
            title: "სათაურები, აბზაცები და ფორმატირება",
            summary: "h1–h6, p, br, hr, strong და em",
            theory: "<h1>–<h6> სათაურებს ყველაზე მაღლიდან დაბალ დონემდე ალაგებს. <p> აბზაცს ქმნის, <br> ახალ ხაზზე გადადის, <hr> თემებს ჰყოფს. <strong> მნიშვნელოვან ტექსტს, <em> კი აქცენტს აღნიშნავს.",
            example: `<h1>მთავარი სათაური</h1>
<p>ეს ერთი აბზაცია.<br>ეს კი ახალი ხაზია.</p>
<hr>
<p><strong>მნიშვნელოვანი</strong> და <em>ხაზგასმული</em> ტექსტი.</p>`,
            quiz: [
              {
                type: "mcq",
                prompt: "რომელია ყველაზე მაღალი დონის სათაურის ელემენტი?",
                answers: ["<h6>", "<h1>", "<head>"],
                correctAnswer: 1,
                hint: "სათაურების იერარქიაში ყველაზე მაღალი დონე პირველ რიცხვს იყენებს.",
                explanation: "<h1> ყველაზე მაღალი, <h6> კი ყველაზე დაბალი დონის სათაურია.",
              },
              {
                type: "code-fill",
                prompt: "ჩასვი ტეგი, რომელიც ტექსტს ძლიერ მნიშვნელოვნად აღნიშნავს.",
                template: "<___>მნიშვნელოვანი ტექსტი</___>",
                expected: "strong",
                hint: "ტეგის სახელი ძლიერ მნიშვნელობას გამოხატავს.",
                explanation: "<strong> ტექსტის მნიშვნელობას გამოყოფს.",
              },
              {
                type: "find-error",
                prompt: "რომელი შეცდომაა ამ კოდში?",
                code: "<p>პირველი ხაზი<br></br>მეორე ხაზი</p>",
                answers: [
                  "<br> ცარიელი ელემენტია და </br> არ სჭირდება.",
                  "<p> ელემენტს დამხურავი ტეგი არ სჭირდება.",
                  "<br> მხოლოდ <head>-ში გამოიყენება.",
                ],
                correctAnswer: 0,
                hint: "ახალ ხაზზე გადასასვლელ ელემენტს შიგთავსი არ აქვს.",
                explanation: "<br> ცარიელი ელემენტია; დაწერე <br> და არა </br>.",
              },
            ],
            practice: {
              instructions: "შეავსე მთავარი სათაური, აბზაცები და ტექსტის აქცენტები.",
              starterCode: `<h1></h1>
<p>პირველი ხაზი<br>მეორე ხაზი</p>
<hr>
<p><strong></strong> <em></em></p>`,
              checks: [
                { type: "text", selector: "h1", nonEmpty: true, label: "მთავარი სათაური", hint: "<h1>-ში სათაურის ტექსტი ჩაწერე." },
                { type: "element", selector: "p br", label: "ახალი ხაზი", hint: "აბზაცში <br> ელემენტი გამოიყენე." },
                { type: "element", selector: "hr", label: "თემის გამყოფი", hint: "თემების გასაყოფად <hr> დაამატე." },
                { type: "text", selector: "strong", nonEmpty: true, label: "მნიშვნელოვანი ტექსტი", hint: "<strong>-ს შიგნით ტექსტი ჩაწერე." },
                { type: "text", selector: "em", nonEmpty: true, label: "აქცენტირებული ტექსტი", hint: "<em>-ს შიგნით ტექსტი ჩაწერე." },
              ],
            },
          },
          {
            id: "links-and-media",
            title: "ბმულები, სურათები და მედია",
            summary: "a, img, audio, video და iframe",
            theory: "<a href=\"...\"> ბმულს ქმნის. <img src=\"...\" alt=\"...\"> სურათს აჩვენებს და აღწერს. <audio controls> და <video controls> დაკვრის სამართავებს ამატებს. <iframe> სხვა გვერდს ათავსებს; title მის დანიშნულებას აღწერს.",
            example: `<a href="https://example.com">საიტის მონახულება</a>
<img src="map.png" alt="ტყის რუკა">
<audio controls src="song.mp3"></audio>
<video controls src="intro.mp4"></video>
<iframe src="https://example.com" title="მაგალითი გვერდი"></iframe>`,
            quiz: [
              {
                type: "mcq",
                prompt: "რომელი ატრიბუტი უთითებს ბმულის მისამართს?",
                answers: ["src", "href", "alt"],
                correctAnswer: 1,
                hint: "ეს ატრიბუტი <a> ელემენტზე იწერება.",
                explanation: "<a href=\"...\"> ბმულის დანიშნულებას href-ით უთითებს.",
              },
              {
                type: "code-fill",
                prompt: "ჩასვი აუდიოს დაკვრის სამართავების ატრიბუტი.",
                template: "<audio ___ src=\"song.mp3\"></audio>",
                expected: "controls",
                hint: "იგივე ატრიბუტი ვიდეოზეც დაკვრისა და პაუზის ღილაკებს აჩენს.",
                explanation: "controls მომხმარებელს აუდიოს დაკვრის მართვის საშუალებას აძლევს.",
              },
              {
                type: "find-error",
                prompt: "რა აკლია ამ iframe ელემენტს?",
                code: `<iframe src="map.html"></iframe>`,
                answers: [
                  "ხელმისაწვდომი აღწერისთვის title ატრიბუტი.",
                  "ბმულის მისამართისთვის href ატრიბუტი.",
                  "სურათის აღწერისთვის alt ატრიბუტი.",
                ],
                correctAnswer: 0,
                hint: "iframe-ის შიგთავსი მოკლედ უნდა აღიწეროს ეკრანის წამკითხველისთვის.",
                explanation: "title ატრიბუტი iframe-ის დანიშნულებას აღწერს.",
              },
            ],
            practice: {
              instructions: "დაამატე ბმულის მისამართი, სურათის ტექსტური აღწერა და მართვადი მედია ელემენტები.",
              starterCode: `<a href="">სასწავლო ბმული</a>
<img src="map.png" alt="">
<audio controls src="song.mp3"></audio>
<video controls src="intro.mp4"></video>
<iframe src="map.html" title=""></iframe>`,
              checks: [
                { type: "attribute", selector: "a", attribute: "href", nonEmpty: true, label: "ბმულის დანიშნულება", hint: "ბმულს href ატრიბუტში მისამართი მიუთითე." },
                { type: "attribute", selector: "img", attribute: "alt", nonEmpty: true, label: "სურათის აღწერა", hint: "img-ს alt ატრიბუტში აღწერა ჩაუწერე." },
                { type: "attribute", selector: "audio", attribute: "controls", label: "აუდიოს სამართავები", hint: "<audio> ელემენტს controls დაუმატე." },
                { type: "attribute", selector: "video", attribute: "controls", label: "ვიდეოს სამართავები", hint: "<video> ელემენტს controls დაუმატე." },
                { type: "attribute", selector: "iframe", attribute: "title", nonEmpty: true, label: "iframe-ის აღწერა", hint: "iframe-ს title ატრიბუტში დანიშნულება ჩაუწერე." },
              ],
            },
          },
          {
            id: "lists-tables-and-forms",
            title: "სიები, ცხრილები და ფორმები",
            summary: "ul, ol, table და form",
            theory: "<ul> დალაგებულობის გარეშე, <ol> კი დანომრილ სიას ქმნის; ორივეში <li> პუნქტებია. <table> ცხრილს, <tr> რიგს, <th> სათაურის უჯრას, <td> კი მონაცემის უჯრას აღნიშნავს. <form> ფორმას აერთიანებს, <label for> და <input id> კი ველის სათაურს მასთან აკავშირებს.",
            example: `<ul><li>პირველი პუნქტი</li></ul>
<ol><li>დანომრილი პუნქტი</li></ol>
<table>
  <tr><th>სახელი</th><th>ქულა</th></tr>
  <tr><td>ანა</td><td>10</td></tr>
</table>
<form>
  <label for="name">სახელი:</label>
  <input id="name" name="name" type="text">
</form>`,
            quiz: [
              {
                type: "mcq",
                prompt: "რომელი წყვილი ქმნის დალაგებულობის გარეშე სიასა და მის პუნქტს?",
                answers: ["<ul> და <li>", "<table> და <td>", "<form> და <input>"],
                correctAnswer: 0,
                hint: "სიის კონტეინერი და თითოეული პუნქტი სხვადასხვა ტეგით აღინიშნება.",
                explanation: "<ul> ქმნის სიას, <li> კი მის პუნქტს.",
              },
              {
                type: "code-fill",
                prompt: "ჩასვი ცხრილის სათაურის უჯრის ტეგი.",
                template: "<tr><___>სახელი</th></tr>",
                expected: "th",
                hint: "ჩვეულებრივი მონაცემის უჯრა <td>-ია; სათაურისთვის სხვა ტეგი გამოიყენება.",
                explanation: "<th> ცხრილის სათაურის უჯრას აღნიშნავს.",
              },
              {
                type: "find-error",
                prompt: "რატომ არ უკავშირდება ეს label ფორმის ველს?",
                code: `<label for="email">ელფოსტა</label>
<input id="name" type="email">`,
                answers: [
                  "label-ის for მნიშვნელობა input-ის id-ს არ ემთხვევა.",
                  "input ელემენტს დახურვის ტეგი აკლია.",
                  "label-ს ყოველთვის href სჭირდება.",
                ],
                correctAnswer: 0,
                hint: "შეადარე for-ის და id-ის მნიშვნელობები.",
                explanation: "label-ის for=\"email\" input-ის id=\"email\"-ს უნდა ემთხვეოდეს.",
              },
            ],
            practice: {
              instructions: "შექმენი ორი სიის პუნქტი, სათაურისა და მონაცემის უჯრების მქონე ცხრილი და დაკავშირებული ფორმის ველი.",
              starterCode: `<ul><li>პირველი</li></ul>
<ol><li>ნაბიჯი</li></ol>
<table>
  <tr><th>სახელი</th><td>ანა</td></tr>
</table>
<form>
  <label for="name">სახელი</label>
  <input id="name" name="name" type="text">
</form>`,
              checks: [
                { type: "element", selector: "ul > li", label: "დაულაგებელი სიის პუნქტი", hint: "<ul>-ში <li> პუნქტი დაამატე." },
                { type: "element", selector: "ol > li", label: "დანომრილი სიის პუნქტი", hint: "<ol>-ში <li> პუნქტი დაამატე." },
                { type: "element", selector: "table tr > th", label: "ცხრილის სათაური", hint: "ცხრილს <th> სათაურის უჯრა დაუმატე." },
                { type: "element", selector: "table tr > td", label: "ცხრილის მონაცემი", hint: "ცხრილს <td> მონაცემის უჯრა დაუმატე." },
                { type: "label-for", labelSelector: "form label", controlSelector: "form input", label: "ფორმის ველთან დაკავშირებული სათაური", hint: "label-ის for მნიშვნელობა input-ის id-ს უნდა ემთხვეოდეს." },
              ],
            },
          },
        ],
        chapterTest: {
          title: "HTML HOME — შემაჯამებელი გამოცდა",
          description: "გაიხსენე პირველი ოთხი დონის მასალა. მეხუთე დონე გამოცდის 70%-იანი შედეგით გაიხსნება.",
          passScore: 70,
          questions: [
            { prompt: "რომელი რიგი იწყებს HTML დოკუმენტს სწორად?", answers: ["<!DOCTYPE html> → <html>", "<body> → <!DOCTYPE html>", "<head> → <html>"], correctAnswer: 0, hint: "დოკუმენტი ჯერ doctype დეკლარაციით იწყება." },
            { prompt: "სად იწერება გვერდზე ხილული სათაური?", answers: ["<head>-ში", "<body>-ში", "<title>-ში"], correctAnswer: 1, hint: "ხილული შიგთავსი body ელემენტშია." },
            { prompt: "რომელი ატრიბუტი აღწერს სურათს ტექსტურად?", answers: ["href", "alt", "controls"], correctAnswer: 1, hint: "სურათის ალტერნატიული ტექსტი ამ ატრიბუტით იწერება." },
            { prompt: "რომელი ელემენტი აჩენს ვიდეოს დაკვრის მართვის ღილაკებს?", answers: ["<video controls>", "<video alt>", "<video href>"], correctAnswer: 0, hint: "აუდიოსა და ვიდეოსთვის სამართავების ატრიბუტს იყენებენ." },
            { prompt: "რა ეხმარება iframe-ის ხელმისაწვდომობას?", answers: ["title ატრიბუტი", "alt ატრიბუტი", "href ატრიბუტი"], correctAnswer: 0, hint: "ჩაშენებული გვერდის დანიშნულება ტექსტურად აღწერე." },
          ],
        },
        badges: [
          { id: "first-step", title: "პირველი ნაბიჯი", description: "პირველი დონის წარმატებით გავლა.", icon: "🌱", requirements: { passedLevels: 1 } },
          { id: "checkpoint-four", title: "მტკიცე საფუძველი", description: "პირველი ოთხი დონის გავლა.", icon: "🧭", requirements: { passedLevels: 4 } },
          { id: "star-collector", title: "ვარსკვლავების შემგროვებელი", description: "სულ მცირე ხუთი ვარსკვლავის მოპოვება.", icon: "⭐", requirements: { totalStars: 5 } },
          { id: "perfect-level", title: "იდეალური დონე", description: "ერთ დონეზე 100%-იანი რეკორდი.", icon: "💎", requirements: { perfectLevels: 1 } },
          { id: "html-graduate", title: "HTML-ის კურსდამთავრებული", description: "შემაჯამებელი გამოცდისა და ხუთივე დონის დასრულება.", icon: "🏆", requirements: { chapterPassed: true, passedLevels: 5 } },
        ],
      },
    ],
    projects: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"].map((romanNumeral) => ({
      id: `html-project-${romanNumeral.toLowerCase()}`,
      title: `HTML Project ${romanNumeral}`,
      available: false,
    })),
  });
})();
