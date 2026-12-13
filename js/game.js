// ─────────────────────────────────────────────────────────────
// GAME LOGIC
// Reads questions from data/questions.js, settings from
// js/config.js, and Bible text through js/bible.js.
// ─────────────────────────────────────────────────────────────
{
  const C = window.CONFIG;
  const $ = id => document.getElementById(id);
  const LETTERS = ["A", "B", "C", "D"];

  // Saved on this device only (best score and chosen translation)
  const store = {
    get(k, d) { try { const v = localStorage.getItem("bibleTrivia." + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("bibleTrivia." + k, JSON.stringify(v)); } catch {} }
  };

  // Everything about the current round lives here
  let state = {
    screen: "start",
    mode: "practice", // "daily" or "practice"
    day: "",          // the date of the daily challenge being played
    level: store.get("level", "mixed"),   // "mixed", "easy", "medium" or "hard"
    topics: store.get("topics", []),      // chosen topic ids; none chosen = every question
    parts: store.get("parts", { jesus: store.get("part", "") }), // chosen part of each topic, "" = all of it
    translation: store.get("translation", C.TRANSLATIONS[0].id),
    pick: null,    // what this practice round is about: a book or group of books, or topics
    hinted: false, // did the player use "Look it up" on this question?
    round: [],     // the questions picked for this round, with mixed-up answers
    i: 0,          // which question we are on
    score: 0,
    log: []        // what the player answered
  };
  // If a saved translation is no longer offered, use the default
  if (!C.TRANSLATIONS.some(t => t.id === state.translation)) state.translation = C.TRANSLATIONS[0].id;
  let shownAt = 0, ticking = 0, answered = false, shownBonus = -1;
  let relaxed = store.get("relaxed", false);

  // The speed bonus a question is worth after "secs" seconds.
  // It steps down evenly: for a medium question +10, +8, +6, +4, +2, then 0.
  function bonusAt(q, secs) {
    if (relaxed || state.hinted) return 0;
    const most = Math.round(C.points[q.level] * C.bonusShare);
    const stepsLeft = Math.min(C.bonusSteps, Math.max(0, Math.ceil((1 - secs / C.bonusSeconds) * C.bonusSteps)));
    return Math.round(most * stepsLeft / C.bonusSteps);
  }

  // Mix up a list. "rnd" lets the daily challenge mix the same way all day.
  const shuffle = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Today's date on this device, like "2026-12-12"
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  // A random number maker that always gives the same numbers for the same word.
  // Feeding it the date gives one fixed set of questions per day.
  function seeded(word) {
    let h = 1779033703;
    for (const ch of word) h = Math.imul(h ^ ch.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19;
    return () => {
      h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }

  const LEVEL_NAMES = { easy: "Easy", medium: "Medium", hard: "Hard", mixed: "Mixed" };
  const TOPICS = window.TOPICS;

  // The name to show for a topic id like "women" or "jesus:healing"
  function topicName(id) {
    const [main, sub] = id.split(":");
    const t = TOPICS.find(x => x.id === main);
    if (!t) return "";
    const p = sub && (t.parts || []).find(x => x.id === sub);
    return p ? `${t.name} \u00b7 ${p.name}` : t.name;
  }

  // ── What the player chose to practice ──
  // A "pick" is either
  //   { kind: "book",  books: ["Genesis"], name: "Genesis", level }  (one book or a group of books)
  //   { kind: "topic", topics: ["women"], parts: {}, level }          (no topics = every question)

  // Which book a question comes from, from its reference ("Acts 9:3" -> "Acts")
  const bookOf = q => (Bible.parse(q.ref) || {}).book;

  // Psalms is stored as "Psalm" (as in "Psalm 23:1"), but the book is called Psalms
  const bookName = name => name === "Psalm" ? "Psalms" : name;

  // Does a question's topic tag match the chosen topics?
  function matches(tag, pick) {
    const [main, sub] = tag.split(":");
    return pick.topics.includes(main) && (!pick.parts[main] || sub === pick.parts[main]);
  }

  // The questions that fit a pick (and its difficulty)
  function practicePool(pick) {
    return window.QUESTIONS.filter(q =>
      (pick.level === "mixed" || q.level === pick.level) &&
      (pick.kind === "book" ? pick.books.includes(bookOf(q)) :
        !pick.topics.length || (q.topics || []).some(t => matches(t, pick))));
  }

  // The topics chosen right now on the Play by topic page
  const topicPick = () => ({ kind: "topic", topics: [...state.topics], parts: { ...state.parts }, level: state.level });

  // A short name for a pick, like "Genesis" or "Women of the Bible + Wars and battles"
  function pickName(pick) {
    if (pick.kind === "book") return pick.name;
    if (!pick.topics.length) return "All topics";
    return pick.topics.map(t => topicName(pick.parts[t] ? t + ":" + pick.parts[t] : t)).join(" + ");
  }

  // The label shown above a question: its topic if it has one, otherwise its category
  function labelFor(q) {
    const tags = q.topics || [];
    const p = state.pick;
    const tag = tags.find(t => state.mode === "practice" && p && p.kind === "topic" && p.topics.length && matches(t, p)) || tags[0];
    const label = tag ? topicName(tag) : (q.category || "");
    // When playing a group of books, also say which book the question is from
    if (state.mode === "practice" && p && p.kind === "book" && p.books.length > 1) return bookName(bookOf(q)) + (label ? ` \u00b7 ${label}` : "");
    return label;
  }

  // A short key for the best score of this exact choice and difficulty
  // (topic keys are unchanged from earlier versions, so old best scores still count)
  function bestKey(pick) {
    if (pick.kind === "book") return "best." + pick.level + ".book." + pick.name;
    return "best." + pick.level + (pick.topics.length ? "." + [...pick.topics].sort().map(t => pick.parts[t] ? t + ":" + pick.parts[t] : t).join("+") : "");
  }

  const SCREENS = ["start", "books", "topicsPage", "settings", "quiz", "end"];
  const PAGES = ["books", "topicsPage", "settings"]; // the pages opened from the menu

  function show(name) {
    state.screen = name;
    for (const s of SCREENS) $(s).hidden = s !== name;
    window.scrollTo(0, 0);
  }

  function bestText(pick) {
    const b = store.get(bestKey(pick), 0);
    return b ? `Your best score with these choices: ${b} points` : "";
  }

  // ── Topic buttons ──
  function renderTopics() {
    const box = $("topics");
    box.innerHTML = "";
    const add = (id, name) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = name;
      b.setAttribute("aria-pressed", id ? state.topics.includes(id) : !state.topics.length);
      b.addEventListener("click", () => {
        if (!id) state.topics = [];
        else state.topics = state.topics.includes(id) ? state.topics.filter(x => x !== id) : [...state.topics, id];
        store.set("topics", state.topics);
        renderTopics();
        box.querySelectorAll("button")[id ? TOPICS.findIndex(t => t.id === id) + 1 : 0].focus();
      });
      box.append(b);
    };
    add("", "All topics");
    for (const t of TOPICS) add(t.id, t.name);

    // Each chosen topic that has parts gets a menu to narrow it down
    const box2 = $("parts");
    box2.innerHTML = "";
    for (const t of TOPICS) {
      if (!t.parts || !state.topics.includes(t.id)) continue;
      const label = document.createElement("label");
      label.htmlFor = "part-" + t.id;
      label.textContent = t.id === "jesus" ? "Part of Jesus' life" : `Part of ${t.name}`;
      const sel = document.createElement("select");
      sel.id = "part-" + t.id;
      const all = document.createElement("option");
      all.value = ""; all.textContent = t.id === "jesus" ? "All of His life" : "All of it";
      sel.append(all);
      for (const p of t.parts) {
        const o = document.createElement("option");
        o.value = p.id; o.textContent = p.name;
        sel.append(o);
      }
      sel.value = state.parts[t.id] || "";
      sel.addEventListener("change", () => { state.parts[t.id] = sel.value; store.set("parts", state.parts); updatePool(); });
      box2.append(label, sel);
    }
    updatePool();
  }

  function updatePool() {
    const n = practicePool(topicPick()).length;
    $("poolInfo").textContent = n
      ? `${n} question${n === 1 ? "" : "s"} to choose from.` + (n < C.questionsPerRound ? ` This round will have ${n}.` : "")
      : "No questions match yet. Try another difficulty or topic.";
    $("play").disabled = !n;
    $("best").textContent = bestText(topicPick());
  }

  // What the start screen says about today's challenge
  function dailyText() {
    const d = store.get("daily", null);
    if (d && d.day === today()) {
      $("daily").textContent = "Play it again for fun";
      return `Done for today: ${d.score} points, ${d.right} of ${d.total} right. A new set will be ready tomorrow.`;
    }
    $("daily").textContent = "Play today's challenge";
    return "10 questions, from easy to hard. The same set all day, a new one tomorrow.";
  }

  // ── Start screen ──
  function startScreen() {
    $("dailyInfo").textContent = dailyText();
    // "Play again" repeats the last practice choice, if there is one
    const last = store.get("last", null);
    const n = last ? practicePool(last).length : 0;
    $("lastBox").hidden = !n;
    if (n) {
      $("replay").textContent = `Play ${pickName(last)} (${LEVEL_NAMES[last.level]})`;
      $("lastBest").textContent = bestText(last);
    }
    show("start");
  }

  // ── Difficulty menus (one on the book page, one on the topic page) ──
  for (const sel of document.querySelectorAll(".levelPick")) {
    for (const [v, t] of [["mixed", "Mixed (all levels)"], ["easy", `Easy (${C.points.easy} points a question)`], ["medium", `Medium (${C.points.medium} points a question)`], ["hard", `Hard (${C.points.hard} points a question)`]]) {
      const o = document.createElement("option");
      o.value = v; o.textContent = t;
      sel.append(o);
    }
    sel.addEventListener("change", () => {
      state.level = sel.value;
      store.set("level", state.level);
      if (state.screen === "books") renderBooks(); else updatePool();
    });
  }

  // ── Play by book ──
  // The groups, by where they start and end in the list of 66 books
  const GROUPS = [
    { name: "The Law", from: "Genesis", to: "Deuteronomy" },
    { name: "History", from: "Joshua", to: "Esther" },
    { name: "Poetry and Wisdom", from: "Job", to: "Song of Solomon" },
    { name: "Prophets", from: "Isaiah", to: "Malachi" },
    { name: "Gospels and Acts", from: "Matthew", to: "Acts" },
    { name: "Letters", from: "Romans", to: "Jude" },
    { name: "Revelation", from: "Revelation", to: "Revelation" }
  ].map(g => {
    const names = Bible.books.map(b => b.name);
    return { ...g, books: names.slice(names.indexOf(g.from), names.indexOf(g.to) + 1) };
  });

  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  function renderBooks() {
    $("levelBooks").value = state.level;
    const open = new Set([...document.querySelectorAll(".group[open]")].map(d => d.dataset.name));
    const box = $("groups");
    box.innerHTML = "";
    // How many questions each book has: at the chosen difficulty, and at any
    const all = {}, now = {};
    for (const q of window.QUESTIONS) {
      const b = bookOf(q);
      all[b] = (all[b] || 0) + 1;
      if (state.level === "mixed" || q.level === state.level) now[b] = (now[b] || 0) + 1;
    }
    for (const g of GROUPS) {
      const d = document.createElement("details");
      d.className = "group";
      d.dataset.name = g.name;
      d.open = open.has(g.name);
      const total = g.books.reduce((n, b) => n + (now[b] || 0), 0);
      const sum = document.createElement("summary");
      const span = document.createElement("span");
      const title = document.createElement("b");
      title.textContent = g.name;
      const info = document.createElement("small");
      const range = g.books.length > 1 ? `${bookName(g.from)} to ${bookName(g.to)}` : "1 book";
      info.textContent = `${range} \u00b7 ` + (total ? plural(total, "question") : "Coming soon");
      span.append(title, info);
      sum.append(span);
      const body = document.createElement("div");
      body.className = "groupBody";
      if (total && g.books.length > 1) {
        const allBtn = document.createElement("button");
        allBtn.className = "ghost playAll";
        allBtn.textContent = `Play all of ${g.name}`;
        allBtn.addEventListener("click", () => newRound({ kind: "book", books: g.books, name: g.name, level: state.level }));
        body.append(allBtn);
      }
      const list = document.createElement("div");
      list.className = "bookList";
      for (const b of g.books) {
        const btn = document.createElement("button");
        btn.className = "bookRow";
        btn.dataset.find = bookName(b).toLowerCase();
        const name = document.createElement("span");
        name.textContent = bookName(b);
        const count = document.createElement("small");
        if (now[b]) count.textContent = plural(now[b], "question");
        else count.textContent = all[b] ? "None at this difficulty" : "Coming soon";
        btn.disabled = !now[b];
        btn.append(name, count);
        btn.addEventListener("click", () => newRound({ kind: "book", books: [b], name: bookName(b), level: state.level }));
        list.append(btn);
      }
      body.append(list);
      d.append(sum, body);
      box.append(d);
    }
    findBook();
  }

  // "Find a book": show only the books whose names match what was typed
  function findBook() {
    const want = $("findBook").value.trim().toLowerCase().replace(/\s+/g, " ");
    let any = false;
    for (const d of document.querySelectorAll(".group")) {
      let hits = 0;
      for (const row of d.querySelectorAll(".bookRow")) {
        const hit = !want || row.dataset.find.includes(want) || row.dataset.find.replace(/ /g, "").includes(want.replace(/ /g, ""));
        row.hidden = !hit;
        if (hit) hits++;
      }
      d.hidden = !hits;
      const all = d.querySelector(".playAll");
      if (all) all.hidden = !!want;
      if (want && hits) d.open = true;
      if (hits) any = true;
    }
    $("noBook").hidden = any;
  }
  let searched = false;
  $("findBook").addEventListener("input", () => {
    // When the search box is emptied, fold the groups back up
    if (!$("findBook").value.trim() && searched) for (const d of document.querySelectorAll(".group")) d.open = false;
    searched = !!$("findBook").value.trim();
    findBook();
  });

  // ── Settings ──
  function renderSettings() {
    $("translation").innerHTML = "";
    for (const t of C.TRANSLATIONS) {
      const o = document.createElement("option");
      o.value = t.id; o.textContent = t.name;
      $("translation").append(o);
    }
    $("translation").value = state.translation;
    $("relaxed").checked = relaxed;
  }

  // ── Opening pages, and the phone's Back button ──
  function openPage(name, fromHistory) {
    if (name === "start") { startScreen(); if (!fromHistory) history.replaceState(null, ""); return; }
    if (name === "books") renderBooks();
    if (name === "topicsPage") { $("levelTopics").value = state.level; renderTopics(); }
    if (name === "settings") renderSettings();
    if (!fromHistory) {
      // Opening a page from another page replaces it, so Back always returns to the start screen
      if (PAGES.includes(state.screen)) history.replaceState({ page: name }, "");
      else history.pushState({ page: name }, "");
    }
    show(name);
  }
  window.addEventListener("popstate", e => {
    if ($("menu").hidden === false) closeMenu(false);
    const page = e.state && e.state.page;
    if (page) openPage(page, true);
    else if (PAGES.includes(state.screen)) startScreen();
    // During a round, Back does nothing, so a round is never lost by accident
  });
  function goBack() {
    if (history.state && history.state.page) history.back(); else startScreen();
  }

  // ── Menu ──
  let menuFrom = null;
  function openMenu() {
    menuFrom = document.activeElement;
    $("menu").hidden = false;
    document.body.style.overflow = "hidden";
    for (const b of $("menu").querySelectorAll("[data-go]")) b.toggleAttribute("aria-current", b.dataset.go === state.screen);
    $("mClose").focus();
  }
  function closeMenu(refocus = true) {
    $("menu").hidden = true;
    document.body.style.overflow = "";
    if (refocus && menuFrom) menuFrom.focus({ preventScroll: true });
  }

  const withChoices = (q, rnd) => ({ ...q, choices: shuffle([q.answer, ...q.wrong], rnd) });

  function newRound(pick) {
    const pool = practicePool(pick);
    if (!pool.length) return;
    state.mode = "practice";
    state.pick = pick;
    store.set("last", pick);
    // Leaving a menu page for a round: Back no longer goes to that page
    if (history.state && history.state.page) history.replaceState(null, "");
    state.round = shuffle(pool).slice(0, C.questionsPerRound).map(q => withChoices(q));
    begin();
  }

  function newDaily() {
    state.mode = "daily";
    state.day = today();
    const rnd = seeded("bible-trivia " + state.day);
    state.round = [];
    for (const level of ["easy", "medium", "hard"]) {
      const pool = window.QUESTIONS.filter(q => q.level === level);
      state.round.push(...shuffle(pool, rnd).slice(0, C.daily[level]).map(q => withChoices(q, rnd)));
    }
    begin();
  }

  function begin() {
    state.i = 0; state.score = 0; state.log = [];
    show("quiz");
    ask();
  }

  // ── Question screen ──
  function ask() {
    const q = state.round[state.i];
    answered = false;
    state.hinted = false;
    // "Look it up" is for practice only; the daily challenge stays a fair test
    $("hint").hidden = state.mode === "daily";
    $("hint").textContent = "Look it up (half points, no speed bonus)";
    // Start loading this question's book now, so it opens instantly later
    const r = Bible.parse(q.ref);
    if (r) Bible.load(state.translation, r.book).catch(() => {});
    $("count").textContent = `Question ${state.i + 1} of ${state.round.length}`;
    $("score").textContent = `${state.score} points`;
    $("cat").textContent = `${labelFor(q)} \u00b7 ${LEVEL_NAMES[q.level]}` + (state.mode === "daily" ? " \u00b7 Today's challenge" : "");
    $("question").textContent = q.question;
    $("feedback").hidden = true;
    const box = $("choices");
    box.innerHTML = "";
    q.choices.forEach((c, n) => {
      const b = document.createElement("button");
      const l = document.createElement("b");
      l.textContent = LETTERS[n];
      b.append(l, document.createTextNode(c));
      b.addEventListener("click", () => pick(n));
      box.append(b);
    });
    shownAt = performance.now();
    shownBonus = -1;
    cancelAnimationFrame(ticking);
    $("pace").hidden = relaxed;
    if (!relaxed) tick();
  }

  // The soft bar fades as the speed bonus runs out, and the label
  // shows what the bonus is worth right now
  function tick() {
    const secs = (performance.now() - shownAt) / 1000;
    const left = Math.max(0, 1 - secs / C.bonusSeconds);
    $("timer").style.width = (left * 100) + "%";
    const b = bonusAt(state.round[state.i], secs);
    if (b !== shownBonus) {
      shownBonus = b;
      $("bonusLabel").textContent = b ? `+${b} speed bonus` : "Take your time";
    }
    if (left > 0 && !answered && !state.hinted) ticking = requestAnimationFrame(tick);
  }

  function pick(n) {
    if (answered) return;
    answered = true;
    cancelAnimationFrame(ticking);
    const q = state.round[state.i];
    const correct = q.choices[n] === q.answer;
    const secs = (performance.now() - shownAt) / 1000;
    const full = C.points[q.level];
    const base = state.hinted ? Math.round(full * C.hintShare) : full;
    const bonus = correct ? bonusAt(q, secs) : 0;
    const gained = correct ? base + bonus : 0;
    state.score += gained;
    state.log.push({ question: q.question, answer: q.answer, chosen: q.choices[n], correct, gained, ref: q.ref, hinted: state.hinted });
    $("hint").hidden = true;

    [...$("choices").children].forEach((b, k) => {
      b.disabled = true;
      if (q.choices[k] === q.answer) b.className = "right";
      else if (k === n) b.className = "wrong";
      else b.className = "dim";
    });

    const r = $("result");
    r.className = correct ? "good" : "bad";
    r.textContent = correct
      ? `Correct! +${base} points` + (bonus ? ` and +${bonus} speed bonus` : "") + (state.hinted ? " (half points for looking it up)" : "")
      : `Not quite. The answer is ${q.answer}.`;
    showVerse(q.ref);
    $("score").textContent = `${state.score} points`;
    $("next").textContent = state.i + 1 < state.round.length ? "Next question" : "See my score";
    $("feedback").hidden = false;
    $("next").focus({ preventScroll: true });
  }

  // Show the verse(s) behind the answer, from the full Bible text
  function showVerse(ref) {
    const bq = $("verse"), r = Bible.parse(ref);
    bq.textContent = "Loading the verse\u2026";
    $("chapter").hidden = !r;
    if (!r) { bq.textContent = ref; return; }
    $("chapter").textContent = `Read all of ${r.book} ${r.chapter}`;
    Bible.load(state.translation, r.book).then(book => {
      const verses = (book[r.chapter - 1] || []).slice(r.from - 1, r.to).filter(Boolean);
      const cite = document.createElement("cite");
      cite.textContent = `${ref} (${state.translation})`;
      bq.textContent = verses.join(" ");
      bq.append(cite);
    }).catch(() => { bq.textContent = `Read it in ${ref}`; });
  }

  // ── Bible reader ──
  let reading = null, returnFocus = null;

  // Open a chapter. "mark" is a reference whose verses to highlight.
  function openReader(book, chapter, mark, help = "") {
    reading = { book, chapter, mark };
    if ($("reader").hidden) returnFocus = document.activeElement;
    $("reader").hidden = false;
    document.body.style.overflow = "hidden";
    $("rHelp").textContent = help;
    $("rTitle").textContent = `${book} ${chapter}`;
    $("rPrev").disabled = !Bible.step(book, chapter, -1);
    $("rNext").disabled = !Bible.step(book, chapter, 1);
    $("rText").textContent = "Loading\u2026";
    $("rBody").scrollTop = 0;
    $("rClose").focus({ preventScroll: true });
    Bible.load(state.translation, book).then(b => {
      if (!reading || reading.book !== book || reading.chapter !== chapter) return;
      const box = $("rText");
      box.textContent = "";
      const hit = mark && mark.book === book && mark.chapter === chapter ? mark : null;
      let first = null;
      (b[chapter - 1] || []).forEach((text, k) => {
        if (!text) return;
        const v = k + 1;
        const sup = document.createElement("sup");
        sup.textContent = v;
        const lit = hit && v >= hit.from && v <= hit.to;
        const span = document.createElement(lit ? "mark" : "span");
        span.append(sup, document.createTextNode(text + " "));
        box.append(span);
        if (lit && !first) first = span;
      });
      if (first) first.scrollIntoView({ block: "center" });
    }).catch(() => { $("rText").textContent = "Sorry, this chapter could not be opened."; });
  }

  function closeReader() {
    $("reader").hidden = true;
    document.body.style.overflow = "";
    reading = null;
    if (returnFocus) returnFocus.focus({ preventScroll: true });
  }

  function stepReader(dir) {
    const to = reading && Bible.step(reading.book, reading.chapter, dir);
    if (to) openReader(to.book, to.chapter, reading.mark, $("rHelp").textContent);
  }

  // "Look it up": open the chapter without showing which verse has the answer
  function lookItUp() {
    const q = state.round[state.i], r = Bible.parse(q.ref);
    if (!r || answered) return;
    state.hinted = true;
    cancelAnimationFrame(ticking);
    $("timer").style.width = "0%";
    $("bonusLabel").textContent = "No speed bonus for this one. Take your time";
    $("hint").textContent = `Open ${r.book} ${r.chapter} again`;
    openReader(r.book, r.chapter, null, "The answer is somewhere in this chapter. Close it when you're ready to answer.");
  }

  function next() {
    state.i++;
    if (state.i < state.round.length) ask(); else finish();
  }

  // ── End screen ──
  function finish() {
    const right = state.log.filter(a => a.correct).length;
    $("final").textContent = `${state.score} points`;
    $("summary").textContent = `You answered ${right} of ${state.log.length} correctly.`;
    if (state.mode === "daily") {
      // Only the first try of the day is kept. Replays are just for fun.
      const d = store.get("daily", null);
      const first = !(d && d.day === state.day);
      if (first) store.set("daily", { day: state.day, score: state.score, right, total: state.log.length });
      $("endTitle").textContent = "Today's challenge complete";
      $("best2").textContent = first ? "A new set will be ready tomorrow." : `Your first try today: ${d.score} points.`;
      $("again").textContent = "Back to start";
      $("home").hidden = true;
    } else {
      const key = bestKey(state.pick);
      const isBest = state.score > store.get(key, 0);
      if (isBest) store.set(key, state.score);
      if (isBest && state.score) $("summary").textContent += " That's a new best score!";
      $("endTitle").textContent = pickName(state.pick);
      $("best2").textContent = isBest ? "" : bestText(state.pick);
      $("again").textContent = "Play again";
      $("home").hidden = false;
    }
    const ol = $("review");
    ol.innerHTML = "";
    for (const a of state.log) {
      const li = document.createElement("li");
      const mark = document.createElement("span");
      mark.className = a.correct ? "ok" : "no";
      mark.textContent = a.correct ? `+${a.gained} ` : "Missed ";
      li.append(mark, document.createTextNode(`${a.question} Answer: ${a.answer}. `));
      const r = Bible.parse(a.ref);
      if (r) {
        const b = document.createElement("button");
        b.className = "ref";
        b.textContent = a.ref;
        b.addEventListener("click", () => openReader(r.book, r.chapter, r));
        li.append(b);
      }
      ol.append(li);
    }
    show("end");
  }

  // ── Buttons and keys ──
  $("play").addEventListener("click", () => newRound(topicPick()));
  $("again").addEventListener("click", () => state.mode === "daily" ? startScreen() : newRound(state.pick));
  $("replay").addEventListener("click", () => { const last = store.get("last", null); if (last) newRound(last); });
  $("choose").addEventListener("click", openMenu);
  for (const b of document.querySelectorAll("[data-menu]")) b.addEventListener("click", openMenu);
  for (const b of document.querySelectorAll("[data-back]")) b.addEventListener("click", goBack);
  for (const b of document.querySelectorAll("[data-go]")) b.addEventListener("click", () => { closeMenu(false); openPage(b.dataset.go); });
  $("mClose").addEventListener("click", () => closeMenu());
  $("menu").addEventListener("click", e => { if (e.target === $("menu")) closeMenu(); });
  $("daily").addEventListener("click", newDaily);
  $("home").addEventListener("click", startScreen);
  $("next").addEventListener("click", next);
  $("hint").addEventListener("click", lookItUp);
  $("relaxed").addEventListener("change", e => { relaxed = e.target.checked; store.set("relaxed", relaxed); });
  $("chapter").addEventListener("click", () => { const r = Bible.parse(state.round[state.i].ref); if (r) openReader(r.book, r.chapter, r); });
  $("rClose").addEventListener("click", closeReader);
  $("rPrev").addEventListener("click", () => stepReader(-1));
  $("rNext").addEventListener("click", () => stepReader(1));
  $("translation").addEventListener("change", e => { state.translation = e.target.value; store.set("translation", state.translation); });
  document.addEventListener("keydown", e => {
    if (!$("menu").hidden) { if (e.key === "Escape") closeMenu(); return; }
    if (!$("reader").hidden) {
      if (e.key === "Escape") closeReader();
      else if (e.key === "ArrowLeft") stepReader(-1);
      else if (e.key === "ArrowRight") stepReader(1);
      return;
    }
    if (state.screen !== "quiz" || e.target.tagName === "SELECT") return;
    const n = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
    if (!answered && n >= 0 && n < $("choices").children.length) pick(n);
  });

  // ── Begin ──
  // Inside Claude, the round in progress survives a page update.
  window.claude?.hot?.snapshot?.(() => state);
  function boot(saved) {
    if (saved && saved.round && saved.round.length) {
      state = { ...state, ...saved };
      if (state.screen === "quiz") { show("quiz"); ask(); return; }
      if (state.screen === "end" && (state.mode === "daily" || state.pick)) { finish(); return; }
      if (PAGES.includes(state.screen)) { openPage(state.screen, true); return; }
    }
    startScreen();
  }
  window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}
