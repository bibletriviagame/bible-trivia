# Bible Trivia

A Bible quiz game that runs in any web browser.

- **Today's challenge:** 10 questions (4 easy, 3 medium, 3 hard), the same set all day and a new set each day. Only your first try of the day is saved; replays are just for fun. There is no streak counter and no record of missed days.
- **The menu (☰, top right):** Home, Play by book, Play by topic, Bible map (coming later) and Settings. The start screen keeps only Today's challenge, a **Play again** button for your last practice choice, and **Choose a book or topic**, which opens the menu.
- **Play by book:** the 66 books in seven groups (The Law, History, Poetry and Wisdom, Prophets, Gospels and Acts, Letters, Revelation). Tap a group to open it, then tap a book, or **Play all of** the group. **Find a book** searches by name. Books without questions yet are faded and say "Coming soon". A question's book comes from its reference, so a new question shows up under its book automatically.
- **Practice by topic:** choose topics (Life of Jesus, Women of the Bible, Fathers and sons, Wars and battles, Prophecy and fulfillment), or none to mix everything, and a difficulty (mixed, easy, medium or hard). Life of Jesus can be narrowed to one part of His life, such as Healings or Words from the cross. Prophecy and fulfillment can be narrowed to Fulfilled in Jesus, Fulfilled in Israel's history, or Jesus' own predictions. All topics are open from the start. Practice has a **Look it up** button that opens the chapter holding the answer (no highlight). Using it gives half points and no speed bonus.
- **Built-in Bible:** after each answer the game shows the verse, and **Read all of…** opens the whole chapter with the answer highlighted. The arrows move to the previous or next chapter. References in the end-of-round list open too.

## Question rules

- Every answer is stated plainly in the verse given as its reference. No questions that need interpretation.
- Questions come only from the 66 books of the Protestant Bible.
- Wrong answers must change the meaning, not just the wording, so nobody is marked wrong for knowing a verse from another translation.
- Prophecy questions use only prophecies whose fulfillment the Bible itself states ("this was to fulfill…", "just as he had said"), or the plain words of a prophecy. Nothing about what a prophecy might mean or point to.
- The Berean Standard Bible is the default translation.

## What each file does

| File | What it is | Change it when you want to… |
|---|---|---|
| `index.html` | The page: the screens and buttons | add a new screen or button |
| `style.css` | Colors, fonts and layout | change how it looks |
| `js/config.js` | Settings: points, bonus timer, round length, translations | change how scoring works |
| `data/topics.js` | The topic list, including the parts of Jesus' life | add a topic |
| `data/questions.js` | General questions | add or fix questions |
| `data/questions-jesus.js` | Life of Jesus questions | add or fix questions |
| `data/questions-topics.js` | Women, Fathers and sons, Wars and battles | add or fix questions |
| `data/questions-prophecy.js` | Prophecy and fulfillment | add or fix questions |
| `data/questions-genesis.js` | Genesis, written section by section (now: chapters 1–11) | add or fix Genesis questions |
| `tools/check-questions.js` | Checks every answer against its verse (run `node tools/check-questions.js`) | |
| `data/bible/BSB/` | The full Berean Standard Bible, one file per book (public domain, from BereanBible.com) | add a translation (new folder) |
| `data/bible/books.js` | The 66 books in order, with chapter counts | |
| `js/bible.js` | Loads one book at a time and opens chapters | |
| `js/game.js` | The rules of the game | change how the game plays |
| `manifest.json`, `icons/` | Name and icon for the phone home screen | change the app icon |

## Scoring

- Easy 10 points, medium 20, hard 30 (set in `js/config.js`).
- Speed bonus: up to half the points again. It steps down every 4 seconds and is gone after 20 (for example +10, +8, +6, +4, +2). It is never a time limit: you can take as long as you like and still get full points.
- Relaxed pace (in Settings) turns off the timer and the speed bonus.
- Your best score is saved in the browser on that device.

## Switching translations

Questions only store a reference such as `"John 3:16"`, never the verse words, so changing translation never touches the questions. To add another translation (for example the World English Bible), put its book files in `data/bible/WEB/` and add it to `TRANSLATIONS` in `js/config.js`. The translation menu is in Settings. The first one listed is the default (currently BSB).

## Playing it on your own computer

Download the whole `bible-trivia` folder, keeping all its files together, and double-click `index.html`.

## Putting it online (GitHub Pages)

1. Sign up at github.com. Your username becomes part of the game's address.
2. Click **+** (top right) → **New repository**. Name it `bible-trivia`, choose **Public**, leave everything else unticked, and click **Create repository**.
3. On the new page, click **uploading an existing file**. Open this folder, select everything inside it (not the folder itself), and drag it onto the page. Wait for every file to appear, then click **Commit changes**.
4. Click **Settings** → **Pages**. Under "Branch", choose **main** and **/ (root)**, then click **Save**.
5. After a minute or two, refresh. The address appears at the top: `https://YOUR-USERNAME.github.io/bible-trivia/`

To update the game later: in the repository, click **Add file** → **Upload files**, drag in the changed files, and click **Commit changes**. The site updates within a few minutes.
