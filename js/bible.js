// ─────────────────────────────────────────────────────────────
// BIBLE TEXT
// The full text of each translation lives in data/bible/<ID>/,
// one file per book (for example data/bible/BSB/john.js).
// A book is only loaded when the game needs it, so the game
// stays quick to open.
// ─────────────────────────────────────────────────────────────
{
  const cache = {};    // "BSB|John" -> chapters (a list of lists of verses)
  const waiting = {};  // "BSB|John" -> the loading in progress

  // Each book file calls this when it has loaded
  window.bibleLoaded = (tr, book, chapters) => { cache[tr + "|" + book] = chapters; };

  const books = window.BIBLE_BOOKS;
  const find = name => books.find(b => b.name === name);

  window.Bible = {
    books,

    // Load one book. Gives back its chapters, or an error if the file is missing.
    load(tr, name) {
      const key = tr + "|" + name;
      if (cache[key]) return Promise.resolve(cache[key]);
      if (waiting[key]) return waiting[key];
      const book = find(name);
      if (!book) return Promise.reject(new Error("Unknown book: " + name));
      waiting[key] = new Promise((ok, fail) => {
        const s = document.createElement("script");
        s.src = `data/bible/${tr}/${book.file}.js`;
        s.onload = () => cache[key] ? ok(cache[key]) : fail(new Error("Book did not load"));
        s.onerror = () => { delete waiting[key]; fail(new Error("Could not load " + name)); };
        document.head.append(s);
      });
      return waiting[key];
    },

    // Turn "Exodus 3:10-11" into { book: "Exodus", chapter: 3, from: 10, to: 11 }
    parse(ref) {
      const m = /^(.+) (\d+):(\d+)(?:-(\d+))?$/.exec(ref || "");
      if (!m || !find(m[1])) return null;
      return { book: m[1], chapter: +m[2], from: +m[3], to: +(m[4] || m[3]) };
    },

    // The chapter before or after, crossing into the next book when needed
    step(book, chapter, dir) {
      let i = books.findIndex(b => b.name === book), c = chapter + dir;
      if (c < 1) { if (--i < 0) return null; c = books[i].chapters; }
      else if (c > books[i].chapters) { if (++i >= books.length) return null; c = 1; }
      return { book: books[i].name, chapter: c };
    }
  };
}
