{
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const isHi = () => root.lang === "hi";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const two = (en, hi) => `<span class="en">${en}</span><span class="hi">${hi}</span>`;

  /* ---------- Content you can edit ---------- */

  // Who the systems are for. Each has four systems and a picture: images/art-<id>.svg
  // systems: [id, English, Hindi, English line, Hindi line]
  const AUDIENCES = [
    { id: "business", en: "Business", hi: "बिज़नेस", 
      title: ["For people who run a business", "बिज़नेस चलाने वालों के लिए"],
      line: ["Bring in customers, answer them on time and keep the accounts clear.", "ग्राहक लाइए, समय पर जवाब दीजिए और हिसाब साफ़ रखिए।"],
      systems: [
        ["b-wa", "WhatsApp assistant", "WhatsApp असिस्टेंट", "Replies to rate and stock questions.", "रेट और स्टॉक के सवालों के जवाब।"],
        ["b-web", "Website and Google listing", "वेबसाइट और Google लिस्टिंग", "So new customers can find you.", "ताकि नए ग्राहक आप तक पहुँचें।"],
        ["b-book", "Bookings and payments", "बुकिंग और पेमेंट", "Who is coming and who has paid.", "कौन आ रहा है और किसने पेमेंट किया।"],
        ["b-flow", "Workflows for bigger teams", "बड़ी टीम के लिए वर्कफ़्लो", "Branches, staff and suppliers together.", "ब्रांच, स्टाफ़ और सप्लायर एक साथ।"]
      ] },
    { id: "leader", en: "Politician", hi: "नेता", 
      title: ["For politicians and public leaders", "नेताओं और जनप्रतिनिधियों के लिए"],
      line: ["Stay in touch with the people of your constituency, during a campaign and after it.", "अपने क्षेत्र के लोगों से जुड़े रहिए, चुनाव के समय भी और उसके बाद भी।"],
      systems: [
        ["l-desk", "Public request desk", "जन शिकायत डेस्क", "People send a complaint and can track it.", "लोग शिकायत भेजें और उसकी स्थिति देखें।"],
        ["l-camp", "Campaign website", "कैंपेन वेबसाइट", "Your work, your plans and your events.", "आपका काम, योजनाएं और कार्यक्रम।"],
        ["l-social", "Social media management", "सोशल मीडिया मैनेजमेंट", "Posts planned, made and published on time.", "पोस्ट की योजना, डिज़ाइन और समय पर पब्लिश।"],
        ["l-team", "Volunteers and events", "कार्यकर्ता और कार्यक्रम", "Who is working where, area by area.", "कौन कहाँ काम कर रहा है, इलाके के हिसाब से।"]
      ] },
    { id: "ngo", en: "NGO", hi: "NGO", 
      title: ["For NGOs and social workers", "NGO और समाजसेवियों के लिए"],
      line: ["Spend less time on registers and more time with the people you help.", "रजिस्टर पर कम समय, और जिनकी मदद करते हैं उनके साथ ज़्यादा समय।"],
      systems: [
        ["n-donate", "Donation page", "डोनेशन पेज", "Collect support and keep a record of it.", "सहयोग लीजिए और उसका रिकॉर्ड रखिए।"],
        ["n-vol", "Volunteer sign-up", "वॉलंटियर रजिस्ट्रेशन", "People join from their phone.", "लोग फ़ोन से ही जुड़ जाएं।"],
        ["n-rec", "Records of people helped", "लाभार्थियों का रिकॉर्ड", "Who got what help, and when.", "किसे, कब और क्या मदद मिली।"],
        ["n-report", "Reports and updates", "रिपोर्ट और अपडेट", "Show donors what their money did.", "दानदाताओं को दिखाइए कि पैसा कहाँ लगा।"]
      ] },
    { id: "creator", en: "Content creator", hi: "कंटेंट क्रिएटर", 
      title: ["For content creators", "कंटेंट क्रिएटर के लिए"],
      line: ["Keep making content. The planning, messages and brand work stay in order.", "आप कंटेंट बनाते रहिए। प्लानिंग, मैसेज और ब्रांड का काम व्यवस्थित रहेगा।"],
      systems: [
        ["c-plan", "Content calendar", "कंटेंट कैलेंडर", "What to post, where and when.", "क्या, कहाँ और कब पोस्ट करना है।"],
        ["c-link", "Your own page", "आपका अपना पेज", "All your links, work and contact together.", "सारे लिंक, काम और संपर्क एक जगह।"],
        ["c-brand", "Brand deal tracker", "ब्रांड डील ट्रैकर", "Deliveries, dates and payments due.", "क्या देना है, कब देना है और कितना पेमेंट बाकी है।"],
        ["c-dm", "Message replies", "मैसेज के जवाब", "Common questions answered for you.", "आम सवालों के जवाब अपने आप।"]
      ] },
    { id: "person", en: "Individual", hi: "व्यक्ति", 
      title: ["For individuals with a network", "जिनका अपना नेटवर्क है"],
      line: ["Teacher, coach, consultant or community figure: stay connected with the people who know you.", "टीचर, कोच, सलाहकार या समाज में सक्रिय व्यक्ति: अपने लोगों से जुड़े रहिए।"],
      systems: [
        ["i-page", "Personal website", "पर्सनल वेबसाइट", "Who you are and how to reach you.", "आप कौन हैं और आपसे कैसे मिलें।"],
        ["i-net", "Contact list", "संपर्क सूची", "Your network sorted, with reminders.", "आपका नेटवर्क व्यवस्थित, रिमाइंडर के साथ।"],
        ["i-social", "Social media account", "सोशल मीडिया अकाउंट", "We help you set it up and keep it active.", "शुरू करने और चलाते रहने में मदद।"],
        ["i-meet", "Appointments", "अपॉइंटमेंट", "People pick a time that suits you.", "लोग आपके समय के हिसाब से मिलें।"]
      ] },
    { id: "org", en: "Organisation", hi: "संगठन", 
      title: ["For organisations and committees", "संगठनों और समितियों के लिए"],
      line: ["Run a union, club, trust, school group or local committee without losing track.", "यूनियन, क्लब, ट्रस्ट, स्कूल ग्रुप या समिति, सब कुछ व्यवस्थित चलाइए।"],
      systems: [
        ["o-mem", "Member list", "सदस्य सूची", "Everyone's details in one place.", "सबकी जानकारी एक जगह।"],
        ["o-fee", "Fees and collections", "शुल्क और चंदा", "Who has paid and who is left.", "किसने दिया और किसका बाकी है।"],
        ["o-note", "Notices on WhatsApp", "WhatsApp पर सूचना", "One message reaches every member.", "एक मैसेज सभी सदस्यों तक।"],
        ["o-meet", "Meetings and events", "मीटिंग और कार्यक्रम", "Dates, attendance and decisions.", "तारीख, हाज़िरी और फ़ैसले।"]
      ] }
  ];

  // Problems a business can pick: [id, English title, Hindi title, English line, Hindi line]
  const PROBLEMS = [
    ["customers", "Not enough customers", "ग्राहक कम हैं", "People see you, but few buy.", "लोग देखते हैं, पर खरीदते कम हैं।"],
    ["google", "Not on Google Maps", "Google Maps पर नहीं", "Someone nearby searches and finds someone else.", "पास का ग्राहक खोजता है और कोई और मिल जाता है।"],
    ["whatsapp", "Too many WhatsApp messages", "WhatsApp संभलता नहीं", "Same questions all day, and some go unanswered.", "दिन भर वही सवाल, और कुछ के जवाब छूट जाते हैं।"],
    ["sales", "Sales are falling", "बिक्री घट रही है", "It sold well before, and you're not sure what changed.", "पहले अच्छा चलता था, अब समझ नहीं आ रहा क्या बदला।"],
    ["website", "No website", "वेबसाइट नहीं है", "Nowhere to send people who ask for photos and rates.", "फ़ोटो और रेट पूछने वालों को भेजने के लिए कुछ नहीं।"],
    ["social", "Instagram isn't working", "Instagram से फ़ायदा नहीं", "You post, but it doesn't bring orders.", "पोस्ट तो करते हैं, पर ऑर्डर नहीं आते।"],
    ["booking", "Bookings and payments", "बुकिंग और पेमेंट", "Registers, missed slots and payments to chase.", "रजिस्टर, छूटी बुकिंग और अटके हुए पेमेंट।"],
    ["start", "I want to start a business", "नया बिज़नेस शुरू करना है", "You have an idea, or only the wish to begin.", "आइडिया है, या बस शुरू करने का मन है।"]
  ];

  // Types of business in the form: [id, English, Hindi]
  const TYPES = [
    ["food", "Sweets, food or tea", "मिठाई, खाना या चाय"],
    ["tailor", "Tailoring or repair", "सिलाई या रिपेयर"],
    ["cloth", "Sarees or clothing", "साड़ी या कपड़े"],
    ["kirana", "Kirana or grocery", "किराना"],
    ["beauty", "Cosmetics or jewellery", "कॉस्मेटिक्स या ज्वेलरी"],
    ["hardware", "Hardware or furniture", "हार्डवेयर या फ़र्नीचर"],
    ["salon", "Salon or parlour", "सैलून या पार्लर"],
    ["clinic", "Clinic or medical store", "क्लिनिक या मेडिकल"],
    ["coaching", "Coaching or classes", "कोचिंग या क्लास"],
    ["wholesale", "Wholesale or distribution", "होलसेल या सप्लाई"],
    ["factory", "Factory or manufacturing", "फ़ैक्ट्री या मैन्युफ़ैक्चरिंग"],
    ["office", "Office or services company", "ऑफ़िस या सर्विस कंपनी"],
    ["other", "Something else", "कुछ और"],
    ["new", "Not started yet", "अभी शुरू नहीं किया"]
  ];

  // "Ask for this" buttons: which visitor and which option each one picks in the form.
  const NEEDS = { wa: ["business", "whatsapp"], web: ["business", "website"], desk: ["leader", "l-desk"], social: ["creator", "c-plan"], ops: ["business", "booking"] };

  // [id, English question, Hindi question, English fix, Hindi fix, matching problem]
  const CHECKS = [
    ["q1", "We show up on Google Maps", "हमारा बिज़नेस Google Maps पर दिखता है", "Get on Google Maps", "Google Maps पर आना", "google"],
    ["q2", "We have recent Google reviews", "हमारे पास नए Google रिव्यू हैं", "Ask customers for reviews", "ग्राहकों से रिव्यू लेना", "google"],
    ["q3", "We answer WhatsApp messages the same day", "WhatsApp का जवाब उसी दिन देते हैं", "Faster WhatsApp replies", "WhatsApp पर जल्दी जवाब", "whatsapp"],
    ["q4", "People can see our items and rates online", "हमारे सामान और रेट ऑनलाइन दिखते हैं", "Put items and rates online", "सामान और रेट ऑनलाइन डालना", "website"],
    ["q5", "We keep a list of customer numbers", "ग्राहकों के नंबर की लिस्ट रखते हैं", "Start a customer list", "ग्राहकों की लिस्ट बनाना", "customers"],
    ["q6", "We know which items earn the most", "पता है किस सामान से सबसे ज़्यादा कमाई है", "Find your best earners", "सबसे ज़्यादा कमाई वाला सामान पहचानना", "sales"]
  ];

  /* ---------- Draw the lists ---------- */

  $("probs").innerHTML = PROBLEMS.map(([id, en, hi, den, dhi]) =>
    `<li class="rise"><button type="button" data-problem="${id}"><h3>${two(en, hi)}</h3><p>${two(den, dhi)}</p><i>→</i></button></li>`).join("");

  $("qs").innerHTML = CHECKS.map(([id, en, hi]) =>
    `<li><label for="${id}"><span>${two(en, hi)}</span><input type="checkbox" role="switch" id="${id}"></label></li>`).join("");

  function drawTypes() {
    const asker = $("aud").value || "business";
    $("aud").innerHTML = AUDIENCES.map((a) => `<option value="${a.id}">${isHi() ? a.hi : a.en}</option>`).join("");
    $("aud").value = asker;
    const chosen = $("type").value;
    $("type").innerHTML = TYPES.map(([id, en, hi]) =>
      `<option value="${id}">${isHi() ? hi : en}</option>`).join("");
    $("type").value = chosen || "food";
  }

  /* ---------- Who it is for ---------- */

  const person = (id) => AUDIENCES.find((a) => a.id === id);

  $("cards").innerHTML = AUDIENCES.map((a) =>
    `<li><img src="images/art-${a.id}.svg" alt="" width="600" height="680"><h3>${two(...a.title)}</h3><p>${two(...a.line)}</p>
      <ul>${a.systems.map(([, en, hi]) => `<li>${two(en, hi)}</li>`).join("")}</ul>
      <button class="wide" type="button" data-build="${a.id}">${two("Build this for me", "मेरे लिए बनाइए")} <i>→</i></button></li>`).join("");

  // The row of cards scrolls sideways. The arrows and the counter follow it.
  const row = $("cards"), cards = [...row.children];
  const cardNow = () => {
    if (row.scrollLeft >= row.scrollWidth - row.clientWidth - 4) return cards.length - 1;
    return Math.round(row.scrollLeft / (cards[1].offsetLeft - cards[0].offsetLeft));
  };
  const drawCount = () => {
    const pad = (n) => String(n).padStart(2, "0");
    $("count").textContent = `${pad(cardNow() + 1)} / ${pad(cards.length)}`;
    $("prev").disabled = row.scrollLeft < 4;
    $("next").disabled = cardNow() === cards.length - 1;
  };
  const step = (by) => row.scrollBy({ left: by * (cards[1].offsetLeft - cards[0].offsetLeft), behavior: calm ? "auto" : "smooth" });
  $("prev").addEventListener("click", () => step(-1));
  $("next").addEventListener("click", () => step(1));
  row.addEventListener("keydown", (e) => {
    if (e.target === row && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); step(e.key === "ArrowRight" ? 1 : -1); }
  });
  row.addEventListener("scroll", drawCount, { passive: true });

  // What the form offers depends on who is asking.
  const needs = (id) => (id === "business" ? PROBLEMS : person(id).systems);

  function setAsker(id) {
    $("aud").value = id;
    $("typeBox").hidden = id !== "business";
    $("chips").innerHTML = needs(id).map(([n, en, hi]) =>
      `<label><input type="checkbox" id="p-${n}" value="${n}"><span>${two(en, hi)}</span></label>`).join("");
  }
  $("aud").addEventListener("change", () => setAsker($("aud").value));

  /* ---------- Language ---------- */

  function setLang(lang) {
    root.lang = lang;
    $("lang").textContent = lang === "hi" ? "English" : "हिंदी";
    $("lang").lang = lang === "hi" ? "en" : "hi";
    drawTypes();
    drawDone();
    if ($("chips").children.length) drawLive();
    queueMove();
    try { localStorage.setItem("dukaan-lang", lang); } catch {}
  }
  $("lang").addEventListener("click", () => setLang(isHi() ? "en" : "hi"));

  /* ---------- Business check ---------- */

  function drawCheck() {
    const missing = CHECKS.filter(([id]) => !$(id).checked);
    const score = CHECKS.length - missing.length;
    $("score").textContent = score;
    $("verdict").innerHTML = missing.length
      ? two(score > 3 ? "Good base. Fix these next:" : "Start with these:", score > 3 ? "नींव अच्छी है। अब ये ठीक करें:" : "शुरुआत इनसे करें:")
      : two("Your business is in good shape.", "आपका बिज़नेस बढ़िया चल रहा है।");
    $("fixes").innerHTML = missing.slice(0, 3).map((c) => `<li>${two(c[3], c[4])}</li>`).join("");
  }
  $("qs").addEventListener("change", drawCheck);
  $("checkGo").addEventListener("click", () => {
    setAsker("business");
    CHECKS.filter(([id]) => !$(id).checked).slice(0, 3).forEach((c) => { $("p-" + c[5]).checked = true; });
    openForm();
  });

  /* ---------- Form ---------- */

  let sent = null;

  function openForm() {
    sent = null;
    drawDone();
    drawLive();
    $("ask").scrollIntoView();
    $("name").focus({ preventScroll: true });
  }

  document.addEventListener("click", (e) => {
    const pick = (name) => e.target.closest(`[data-${name}]`)?.dataset[name];
    const build = pick("build"), problem = pick("problem"), need = pick("need");
    if (!build && !problem && !need) return;
    if (need) {
      const [asker, system] = NEEDS[need];
      setAsker(asker);
      $("p-" + system).checked = true;
    } else {
      setAsker(build || "business");
      if (problem) $("p-" + problem).checked = true;
      if (problem === "start") $("type").value = "new";
    }
    openForm();
  });

  function message(d) {
    const hi = isHi();
    const pick = (row) => (hi ? row[2] : row[1]);
    const type = TYPES.find(([id]) => id === d.type);
    const asker = person(d.aud);
    const probs = needs(d.aud).filter(([id]) => d.problems.includes(id)).map(pick);
    return [
      hi ? "नमस्ते DukaanAI!" : "Hello DukaanAI!",
      `${hi ? "नाम" : "Name"}: ${d.name}`,
      `${hi ? "शहर" : "City"}: ${d.city}`,
      `${hi ? "मैं हूँ" : "I am"}: ${hi ? asker.hi : asker.en}`,
      d.aud === "business" ? `${hi ? "बिज़नेस" : "Business"}: ${pick(type)}` : "",
      probs.length ? `${hi ? "मदद चाहिए" : "I need help with"}: ${probs.join(", ")}` : "",
      d.more
    ].filter(Boolean).join("\n");
  }

  function readForm() {
    const aud = $("aud").value;
    return {
      aud, name: $("name").value.trim(), city: $("city").value.trim(), type: $("type").value, more: $("more").value.trim(),
      problems: needs(aud).map(([id]) => id).filter((id) => $("p-" + id).checked)
    };
  }
  // The green bubble beside the form fills in as the visitor types.
  const drawLive = () => { $("live").textContent = message(readForm()); };
  ["input", "change"].forEach((type) => $("form").addEventListener(type, drawLive));

  function drawDone() {
    $("form").hidden = !!sent;
    $("form").style.display = sent ? "none" : "";
    $("done").classList.toggle("on", !!sent);
    if (!sent) return;
    const { whatsapp: number, email } = window.DUKAAN;
    const byMail = !number && !!email;
    $("msg").textContent = message(sent);
    $("wa").hidden = !number;
    $("wa").style.display = number ? "" : "none";
    $("mail").hidden = !byMail;
    $("noNumber").hidden = !!number || byMail;
    if (number) $("wa").href = `https://wa.me/${number}?text=${encodeURIComponent(message(sent))}`;
    if (byMail) $("mail").href = `mailto:${email}?subject=${encodeURIComponent("DukaanAI: " + sent.name + ", " + sent.city)}&body=${encodeURIComponent(message(sent).replace(/\n/g, "\r\n"))}`;
  }

  $("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = readForm();
    const missing = !data.name ? "name" : !data.city ? "city" : !data.problems.length && !data.more ? "more" : "";
    if (missing) {
      $("err").innerHTML = {
        name: two("Please write your name.", "कृपया अपना नाम लिखें।"),
        city: two("Please write your city or town.", "कृपया अपना शहर या कस्बा लिखें।"),
        more: two("Pick what you need or describe it in your words.", "अपनी ज़रूरत चुनें या अपने शब्दों में लिखें।")
      }[missing];
      $(missing).focus();
      return;
    }
    $("err").textContent = "";
    sent = data;
    drawDone();
    $("ask").scrollIntoView();
    $("done").focus({ preventScroll: true });
  });

  $("copy").addEventListener("click", async () => {
    let ok = true;
    try { await navigator.clipboard.writeText($("msg").textContent); } catch { ok = false; }
    $("copy").innerHTML = ok ? two("Copied", "कॉपी हो गया") : two("Select the text above to copy it", "ऊपर का टेक्स्ट चुनकर कॉपी करें");
    setTimeout(() => { $("copy").innerHTML = two("Copy message", "मैसेज कॉपी करें"); }, 2500);
  });
  $("edit").addEventListener("click", openForm);

  /* ---------- Moving tabs ---------- */

  const tracks = [...document.querySelectorAll(".track")];
  const stops = [...tracks[0].querySelectorAll("a")].map((a) => a.hash.slice(1));
  let waiting = false;

  function moveTabs() {
    waiting = false;
    const line = innerHeight * 0.4;
    const end = root.scrollHeight - innerHeight;
    let at = -1;
    stops.forEach((id, i) => { if ($(id).getBoundingClientRect().top <= line) at = i; });
    if (scrollY >= end - 4) at = stops.length - 1;
    tracks.forEach((track) => {
      const links = [...track.querySelectorAll("a")];
      links.forEach((a, i) => (i === at ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
      // Above the first section the marker rests on the first tab of the phone bar and hides in the top menu.
      const a = links[Math.max(at, 0)];
      if (at < 0 && track.classList.contains("dock")) a.setAttribute("aria-current", "true");
      track.style.setProperty("--x", a.offsetLeft + "px");
      track.style.setProperty("--w", (at < 0 && !track.classList.contains("dock") ? 0 : a.offsetWidth) + "px");
      track.style.setProperty("--p", end > 0 ? Math.min(1, scrollY / end) : 0);
    });
    // The dark picture grows to the full width of the screen as it scrolls up, and the logo folds to its mark.
    const top = $("hero").getBoundingClientRect().top;
    $("hero").style.setProperty("--grow", calm ? 0 : Math.min(1, Math.max(0, 1 - (top - 70) / (innerHeight * 0.45))));
    document.body.classList.toggle("moved", scrollY > 160);
  }
  function queueMove() {
    if (!waiting) { waiting = true; requestAnimationFrame(moveTabs); }
  }
  addEventListener("scroll", queueMove, { passive: true });
  addEventListener("resize", queueMove);
  document.fonts?.ready.then(queueMove);

  /* ---------- Motion ---------- */

  // The opening lines darken word by word.
  let n = 0;
  const walker = document.createTreeWalker($("intro"), NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  let last = null;
  texts.forEach((node) => {
    const lang = node.parentElement.className;
    if (lang !== last && node.parentElement.closest("strong")) n = 0;
    if (lang === "hi" && last === "en") texts.en = n, n = texts.hi ?? 0;
    if (lang === "en" && last === "hi") texts.hi = n, n = texts.en ?? 0;
    last = lang;
    const words = node.textContent.split(/(\s+)/).map((w) => {
      if (!w.trim()) return document.createTextNode(w);
      const s = document.createElement("span");
      s.className = "w"; s.textContent = w; s.style.animationDelay = 0.25 + n++ * 0.045 + "s";
      return s;
    });
    node.replaceWith(...words);
  });

  // Sections rise gently the first time they come into view.
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".rise").forEach((el) => seen.observe(el));

  // The email address shows beside the form once it is filled in.
  if (window.DUKAAN.email) {
    $("direct").hidden = false;
    $("address").textContent = window.DUKAAN.email;
    $("address").href = "mailto:" + window.DUKAAN.email;
  }

  let saved = "en";
  try { saved = localStorage.getItem("dukaan-lang") === "hi" ? "hi" : "en"; } catch {}
  setLang(saved);
  setAsker("business");
  drawCount();
  drawCheck();
  drawLive();
  moveTabs();
}
