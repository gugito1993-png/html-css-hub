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
            title: "კვირა 1 — HTML-ის საფუძვლები",
            summary: "გვერდის ჩონჩხი, ტექსტის ფორმატირება და სიები",
            theory: [
              "VS Code — Windows: code.visualstudio.com-ზე ჩამოტვირთე Windows-ის ვერსია, გაუშვი ინსტალერი, მონიშნე I accept the agreement, შემდეგ დააჭირე Next-ს და Install-ს. Mac-ზე ჩამოტვირთე Mac-ის ვერსია, გადაიტანე Visual Studio Code Applications საქაღალდეში და იქიდან გაუშვი.",
              "Live Server — VS Code-ში Extensions გახსენი, მოძებნე live server და დააჭირე Install-ს. თუ Restricted Mode გამოჩნდა, დაადასტურე, რომ საქაღალდეს ენდობი (Yes, I trust). შემდეგ დააჭირე Go Live-ს ან index.html-ზე მარჯვენა ღილაკით აირჩიე Open with Live Server.",
              "HTML-ის დოკუმენტი იწყება <!DOCTYPE html>-ით. <html lang=\"ka\"> მთელ გვერდს და მის ენას განსაზღვრავს; <head> გვერდის ინფორმაციას ინახავს; <title> ჩანართის სახელს ადგენს; <body> კი ხილულ შიგთავსს შეიცავს. <meta charset=\"UTF-8\"> ქართულ ტექსტს სწორად აჩვენებს.",
              "ტეგი კუთხოვან ფრჩხილებში იწერება, მაგალითად <p>. ელემენტი გამხსნელი ტეგისგან, შიგთავსისა და დამხურავი ტეგისგან შედგება. ატრიბუტი გამხსნელ ტეგში დამატებით ინფორმაციას იძლევა. წყვილი ტეგები დახურე: </p>, </ul>, </a>.",
              "<strong> ტექსტის მნიშვნელობას უსვამს ხაზს, <em> კი აქცენტს აღნიშნავს. <b> და <i> ძირითადად იერს ცვლის. <br> ახალ ხაზზე გადადის, <hr> გამყოფ ხაზს ქმნის, <mark> ტექსტს მონიშნავს, <small> პატარა ტექსტს აჩვენებს, <sup> ზედა ინდექსს, ხოლო <sub> ქვედა ინდექსს.",
              "<ul> ბურთულებიან, <ol> კი დანომრილ სიას ქმნის. ორივე შემთხვევაში თითოეული პუნქტი <li>-ში ჩაწერე. ჩადგმული სია მშობელი <li>-ის შიგნით უნდა მოათავსო და არა პირდაპირ <ul>-ში.",
              "საკლასო სავარჯიშო: დაწერე 2–3 წინადადება შენს ქალაქზე და გააფორმე <strong>, <em>, <br>, <hr> და <small>-ით; შექმენი კვირის მენიუ ჩადგმული სიით; ბოლოს შეკრიბე სათაური, აბზაცი, ფორმატირება და სია ერთ გვერდზე.",
              "პროექტი „ჩემ შესახებ“: დაამატე შენი სახელი, ორი აბზაცი, სამი პუნქტიანი სია, დანომრილი ნაბიჯები, საყვარელი საიტის ბმული და სურათი. პროექტი „ჩემი ჰობი“: აღწერე ჰობი სულ მცირე ოთხი ფორმატირების ტეგით, გამოიყენე <br>, <hr>, ჩადგმული სია, სურათი და ბმული. გვერდის ბოლოს დაწერე, რა გაიგე და რა დარჩა ბუნდოვანი.",
              "შეამოწმე, რომ <li> ტეგები <ul> ან <ol>-ის შიგნით იყოს და ყველა წყვილი ტეგი დაიხუროს. დავალება ატვირთე LMS-ში შემდეგ ლექციამდე. შეცდომა სწავლის ბუნებრივი ნაწილია — თუ გაგიჭირდა, ლექციაზე ერთად გავარჩევთ.",
            ],
            example: `<!DOCTYPE html>
<html lang="ka">
  <head>
    <meta charset="UTF-8">
    <title>ჩემ შესახებ და ჩემი ჰობი</title>
  </head>
  <body>
    <h1>მარიამ ასანიძე</h1>
    <p>გამარჯობა! მე ვსწავლობ Front-end დეველოპმენტს.</p>
    <p>მიყვარს ახალი რამის შექმნა და სწავლა.</p>

    <h2>რაც მიყვარს</h2>
    <ul>
      <li>მუსიკა</li>
      <li>დიზაინი</li>
      <li>კოდი</li>
    </ul>

    <h2>ჩემი ჰობი — ფოტოგრაფია</h2>
    <p>
      ფოტოგრაფია ჩემი <strong>საყვარელი</strong> საქმეა. <br>
      განსაკუთრებით მიყვარს <em>ბუნების</em> გადაღება,
      <mark>დილის სინათლეზე</mark>.
    </p>
    <hr>

    <h3>რას ვიღებ</h3>
    <ul>
      <li>ბუნება
        <ul>
          <li>მთები</li>
          <li>ზღვა</li>
        </ul>
      </li>
      <li>ქალაქი</li>
    </ul>

    <p><b>მუქი ტექსტი</b> და <i>დახრილი ტექსტი</i>; m<sup>2</sup> და H<sub>2</sub>O.</p>
    <p><small>განახლებულია 2026 წელს</small></p>

    <h2>ნაბიჯები, რომლებიც გავიარე</h2>
    <ol>
      <li>დავაყენე VS Code</li>
      <li>შევქმენი index.html</li>
      <li>დავწერე პირველი კოდი</li>
    </ol>

    <a href="https://pinterest.com">ჩემი საყვარელი საიტი</a>
    <img src="photo.jpg" alt="ფოტოგრაფიის ნიმუში">

    <p>დღეს გავიგე HTML-ის საფუძვლები. ბუნდოვანი დარჩა ...</p>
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
                type: "mcq",
                prompt: "რომელი ტეგების წყვილი უსვამს ხაზს ტექსტის მნიშვნელობასა და აქცენტს?",
                answers: [
                  "<strong> და <em>; <b> და <i> ძირითადად იერს ცვლის.",
                  "<b> და <i> მნიშვნელობას აღნიშნავს, <strong> და <em> კი მხოლოდ იერს.",
                  "<br> და <hr> ტექსტის მნიშვნელობას აღნიშნავს.",
                ],
                correctAnswer: 0,
                hint: "გაიხსენე, რომელი ტეგები გამოხატავს მნიშვნელობას და რომელი — ვიზუალურ იერს.",
                explanation: "<strong> და <em> სემანტიკურ მნიშვნელობას გამოხატავს; <b> და <i> ძირითადად ვიზუალურ სტილს ცვლის.",
              },
              {
                type: "mcq",
                prompt: "სად უნდა ჩაწერო <li> და სად მოათავსო ჩადგმული სია?",
                answers: [
                  "<li> პირდაპირ <ul>-ში იწერება, ქვესია კი მას გარეთ.",
                  "<li> <ul>-ის ან <ol>-ის შიგნით იწერება; ქვესია მშობელი <li>-ის შიგნით თავსდება.",
                  "<li> მხოლოდ <ol>-ში შეიძლება, ქვესია კი <head>-ში იწერება.",
                ],
                correctAnswer: 1,
                hint: "სიის თითოეული პუნქტი თავისი კონტეინერის შიგნით უნდა იყოს.",
                explanation: "<li> ყოველთვის <ul> ან <ol> ელემენტშია; ჩადგმული სია კი მშობელი <li>-ის შიგნით თავსდება.",
              },
              {
                type: "mcq",
                prompt: "რომელი აღწერა სწორად ხსნის <head>, <title> და <body> ელემენტებს?",
                answers: [
                  "<head> გვერდის ინფორმაციას შეიცავს, <title> ჩანართის სახელს ადგენს, <body> კი ხილულ შიგთავსს.",
                  "<head> ხილულ შიგთავსს შეიცავს, <title> სურათს აჩვენებს, <body> კი ჩანართის სახელს ადგენს.",
                  "<title> გვერდის დასაწყისში იწერება, <head> სიისთვისაა, <body> კი მხოლოდ მეტამონაცემებს შეიცავს.",
                ],
                correctAnswer: 0,
                hint: "გაიხსენე, სად იწერება გვერდის ინფორმაცია და სად — ეკრანზე ხილული შიგთავსი.",
                explanation: "<head> მეტამონაცემებს შეიცავს, <title> ჩანართის სათაურია, ხოლო <body>-ში გვერდის ხილული ნაწილი იწერება.",
              },
              {
                type: "mcq",
                prompt: "რას აღნიშნავს <html lang=\"ka\"> და რისთვის გამოიყენება <meta charset=\"UTF-8\">?",
                answers: [
                  "lang გვერდის ენას აღნიშნავს, UTF-8 კი ქართულ სიმბოლოებს სწორად აჩვენებს.",
                  "lang ჩანართის სათაურს აღნიშნავს, UTF-8 კი გვერდის ფონს ცვლის.",
                  "lang სურათის მისამართია, UTF-8 კი ბმულის დანიშნულებას ადგენს.",
                ],
                correctAnswer: 0,
                hint: "ერთი ატრიბუტი ენის კოდს უთითებს, მეორე კი სიმბოლოების კოდირებას.",
                explanation: "lang=\"ka\" გვერდის ენას ქართულად აღნიშნავს, ხოლო UTF-8 ქართული სიმბოლოების სწორ ჩვენებას ეხმარება.",
              },
              {
                type: "mcq",
                prompt: "რომელი განმარტებაა სწორი ტეგის, ელემენტისა და ატრიბუტის შესახებ?",
                answers: [
                  "ტეგი კუთხოვან ფრჩხილებშია; ელემენტი ტეგსა და შიგთავსს აერთიანებს; ატრიბუტი დამატებით ინფორმაციას გამხსნელ ტეგში ამატებს.",
                  "ტეგი ყოველთვის გვერდის მთელ ფაილს ნიშნავს; ელემენტი მხოლოდ ატრიბუტია; ატრიბუტი კი დამხურავ ტეგში იწერება.",
                  "ტეგი მხოლოდ ტექსტია; ელემენტს გამხსნელი ტეგი არ აქვს; ატრიბუტი ცალკე აბზაცად იწერება.",
                ],
                correctAnswer: 0,
                hint: "მაგალითად, <a href=\"...\">-ში href დამატებითი ინფორმაციაა.",
                explanation: "ელემენტი გამხსნელი ტეგისგან, შიგთავსისა და დამხურავი ტეგისგან შედგება; ატრიბუტი გამხსნელ ტეგში იწერება.",
              },
              {
                type: "mcq",
                prompt: "რისთვის გამოიყენება <h1>–<h6> და <p>?",
                answers: [
                  "<h1>–<h6> სხვადასხვა დონის სათაურებია, <p> კი აბზაცს ქმნის.",
                  "<h1>–<h6> სურათებს ამატებს, <p> კი დანომრილ სიას ქმნის.",
                  "<h1>–<h6> ბმულებია, <p> კი გვერდის ჩანართის სათაურს ადგენს.",
                ],
                correctAnswer: 0,
                hint: "ეს ტეგები ტექსტის სტრუქტურას აწყობს: სათაურებსა და აბზაცებს.",
                explanation: "<h1>–<h6> სათაურების იერარქიას ქმნის, <p> კი ტექსტის აბზაცს აღნიშნავს.",
              },
              {
                type: "mcq",
                prompt: "რომელი წყვილი სწორად აღწერს <br> და <hr> ტეგებს?",
                answers: [
                  "<br> ხაზს გადაიტანს, <hr> კი გამყოფ ხაზს ქმნის; ორივე ცარიელი ელემენტია.",
                  "<br> აბზაცს ხურავს, <hr> კი სათაურს ხსნის; ორივეს დამხურავი ტეგი სჭირდება.",
                  "<br> ბმულს ქმნის, <hr> კი სურათს აჩვენებს.",
                ],
                correctAnswer: 0,
                hint: "ამ ტეგებს არ სჭირდება შიგთავსი ან დამხურავი ტეგი.",
                explanation: "<br> ახალ ხაზზე გადადის, <hr> ჰორიზონტალურ გამყოფს ამატებს; ორივე ცარიელი ელემენტია.",
              },
              {
                type: "mcq",
                prompt: "რომელი ტეგი მონიშნავს ტექსტს, ხოლო რომელი აჩვენებს მას პატარა ზომით?",
                answers: [
                  "<mark> ტექსტს მონიშნავს, <small> კი პატარა ტექსტს აჩვენებს.",
                  "<mark> ბმულს ქმნის, <small> კი სიის პუნქტს ამატებს.",
                  "<mark> ხაზს გადაიტანს, <small> კი გამყოფ ხაზს ქმნის.",
                ],
                correctAnswer: 0,
                hint: "ორივე ტეგი ტექსტის იერს ცვლის, მაგრამ განსხვავებულად.",
                explanation: "<mark> ტექსტს მონიშნავს, <small> კი შედარებით პატარა ტექსტისთვის გამოიყენება.",
              },
              {
                type: "mcq",
                prompt: "რას აკეთებს <sup> და <sub>?",
                answers: [
                  "<sup> ზედა ინდექსს, <sub> კი ქვედა ინდექსს აჩვენებს.",
                  "<sup> ქვედა ინდექსს, <sub> კი ზედა ინდექსს აჩვენებს.",
                  "<sup> და <sub> სიებსა და ცხრილებს ქმნის.",
                ],
                correctAnswer: 0,
                hint: "მაგალითებია m<sup>2</sup> და H<sub>2</sub>O.",
                explanation: "<sup> ტექსტს ზედა ინდექსად აჩვენებს, <sub> კი ქვედა ინდექსად.",
              },
              {
                type: "mcq",
                prompt: "რით განსხვავდება <ul> და <ol>?",
                answers: [
                  "<ul> ბურთულებიან სიას ქმნის, <ol> კი დანომრილს.",
                  "<ul> დანომრილ სიას ქმნის, <ol> კი სურათებს აჩვენებს.",
                  "ორივე მხოლოდ ბმულების დასამატებლად გამოიყენება.",
                ],
                correctAnswer: 0,
                hint: "ერთი სიის ტიპი რიცხვებს იყენებს, მეორე კი რიგითობას არ ნომრავს.",
                explanation: "<ul> არადალაგებული, ჩვეულებრივ ბურთულებიანი სიაა; <ol> დანომრილ სიას ქმნის.",
              },
              {
                type: "mcq",
                prompt: "როგორ მიაბამ ბმულს მისამართს და სურათს ფაილს?",
                answers: [
                  "<a href=\"მისამართი\">ბმული</a> და <img src=\"ფაილი.jpg\" alt=\"აღწერა\">.",
                  "<a src=\"მისამართი\">ბმული</a> და <img href=\"ფაილი.jpg\">.",
                  "<a alt=\"მისამართი\">ბმული</a> და <img title=\"ფაილი.jpg\">.",
                ],
                correctAnswer: 0,
                hint: "ბმულისთვის გამოიყენე href, სურათისთვის — src; alt სურათს ტექსტურად აღწერს.",
                explanation: "<a href> ბმულის მისამართს უთითებს, <img src> სურათის ფაილს, alt კი მის ტექსტურ აღწერას.",
              },
              {
                type: "mcq",
                prompt: "რისთვის გამოიყენება VS Code-ის Live Server გაფართოება?",
                answers: [
                  "index.html-ს ბრაუზერში ხსნის და შენახულ ცვლილებებს ავტომატურად აჩვენებს.",
                  "HTML ტეგებს ავტომატურად შლის ფაილიდან.",
                  "მხოლოდ სურათების ზომას ცვლის და ვებგვერდს არ ხსნის.",
                ],
                correctAnswer: 0,
                hint: "გაფართოების დაყენების შემდეგ შეგიძლია Go Live-ს დააჭირო.",
                explanation: "Live Server ადგილობრივ გვერდს ბრაუზერში ხსნის და ფაილის შენახვისას ცვლილებებს აახლებს.",
              },
            ],
            practice: {
              instructions: "შექმენი გვერდი „ჩემ შესახებ და ჩემი ჰობი“: შეავსე შენი სახელი და ორი აბზაცი, დაამატე სამი პუნქტისა და დანომრილი ნაბიჯების სია, ჰობის აბზაცი ოთხი განსხვავებული ფორმატირების ტეგით, <br>, <hr>, ჩადგმული სია, ბმული, სურათი და გვერდის ბოლოს რეფლექსია.",
              starterCode: `<!DOCTYPE html>
<html lang="ka">
  <head>
    <meta charset="UTF-8">
    <title>ჩემ შესახებ</title>
  </head>
  <body>
    <h1></h1>
    <p></p>
    <p></p>

    <h2>რაც მიყვარს</h2>
    <ul>
      <li></li>
      <li></li>
      <li></li>
    </ul>

    <h2>ჩემი ჰობი</h2>
    <p><strong></strong><br><em></em><mark></mark><small></small></p>
    <hr>
    <ul>
      <li>
        <ul><li></li></ul>
      </li>
    </ul>

    <h2>ნაბიჯები, რომლებიც გავიარე</h2>
    <ol>
      <li></li>
      <li></li>
      <li></li>
    </ol>

    <a href=""></a>
    <img src="" alt="">
    <p></p>
  </body>
</html>`,
              checks: [
                { type: "doctype", expected: "html", label: "HTML დოკუმენტის ტიპი", hint: "ფაილი <!DOCTYPE html>-ით უნდა დაიწყოს." },
                { type: "attribute", selector: "html", attribute: "lang", equals: "ka", label: "გვერდის ენა", hint: "html ელემენტს lang=\"ka\" ატრიბუტი დაუმატე." },
                { type: "attribute", selector: "head > meta[charset]", attribute: "charset", equals: "UTF-8", label: "ქართული ტექსტის კოდირება", hint: "head-ში დაამატე <meta charset=\"UTF-8\">." },
                { type: "text", selector: "head > title", nonEmpty: true, label: "ჩანართის სათაური", hint: "<title>-ში ჩაწერე მოკლე სათაური." },
                { type: "text", selector: "body > h1", nonEmpty: true, label: "შენი სახელის მთავარი სათაური", hint: "<h1>-ში შენი სახელი ჩაწერე." },
                { type: "text", selector: "body > p:nth-of-type(1)", nonEmpty: true, label: "პირველი აბზაცი შენ შესახებ", hint: "პირველ <p>-ში მოკლედ გაეცანი მკითხველს." },
                { type: "text", selector: "body > p:nth-of-type(2)", nonEmpty: true, label: "მეორე აბზაცი შენ შესახებ", hint: "მეორე <p>-ში შენ შესახებ კიდევ ერთი წინადადება დაამატე." },
                { type: "element", selector: "body > h2", label: "სიის სათაური", hint: "სიის წინ <h2> სათაური დაამატე." },
                { type: "element", selector: "ul > li:nth-of-type(3)", label: "სამპუნქტიანი ბურთულებიანი სია", hint: "<ul>-ში სულ მცირე სამი <li> პუნქტი ჩაწერე." },
                { type: "element", selector: "ol > li:nth-of-type(3)", label: "სამპუნქტიანი დანომრილი სია", hint: "<ol>-ში სულ მცირე სამი <li> პუნქტი ჩაწერე." },
                { type: "element", selector: "ul > li ul > li", label: "ჩადგმული სიის პუნქტი", hint: "ქვესიის <ul> მშობელი <li>-ის შიგნით მოათავსე." },
                { type: "text", selector: "strong", nonEmpty: true, label: "მნიშვნელოვანი ტექსტი", hint: "<strong>-ში მნიშვნელოვანი სიტყვა ჩაწერე." },
                { type: "text", selector: "em", nonEmpty: true, label: "აქცენტირებული ტექსტი", hint: "<em>-ში აქცენტირებული სიტყვა ჩაწერე." },
                { type: "text", selector: "mark", nonEmpty: true, label: "მონიშნული ტექსტი", hint: "<mark>-ში მონიშნული ტექსტი ჩაწერე." },
                { type: "text", selector: "small", nonEmpty: true, label: "პატარა ტექსტი", hint: "<small>-ში მოკლე შენიშვნა დაამატე." },
                { type: "element", selector: "br", label: "ხაზის გადატანა", hint: "ტექსტის ახალ ხაზზე გადასატანად <br> გამოიყენე." },
                { type: "element", selector: "hr", label: "გამყოფი ხაზი", hint: "სექციების გამოსაყოფად <hr> დაამატე." },
                { type: "attribute", selector: "a", attribute: "href", nonEmpty: true, label: "საყვარელი საიტის ბმული", hint: "<a>-ს href ატრიბუტში საიტის მისამართი ჩაწერე." },
                { type: "attribute", selector: "img", attribute: "src", nonEmpty: true, label: "სურათის ფაილი", hint: "<img>-ს src ატრიბუტში სურათის მისამართი ჩაწერე." },
                { type: "attribute", selector: "img", attribute: "alt", nonEmpty: true, label: "სურათის აღწერა", hint: "<img>-ს alt ატრიბუტში მოკლე აღწერა ჩაუწერე." },
                { type: "text", selector: "body > p:last-of-type", nonEmpty: true, label: "რეფლექსია გვერდის ბოლოს", hint: "ბოლო აბზაცში დაწერე, რა გაიგე და რა დარჩა ბუნდოვანი." },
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
