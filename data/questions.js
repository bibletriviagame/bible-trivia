// ─────────────────────────────────────────────────────────────
// QUESTIONS
// To add a question, copy one block { ... }, paste it at the end
// of the list, and change the words. Keep the commas between blocks.
//
//   level:    "easy", "medium" or "hard"
//   category: a group name, shown above the question
//   topics:   (optional) topic ids from data/topics.js, like ["women"]
//   question: the question text
//   answer:   the correct answer
//   wrong:    three wrong answers
//   ref:      where to read about it, like "John 3:16" or "Luke 1:30-31".
//             Spell the book as the Berean Bible does (see the list in
//             data/bible/books.js), for example "Psalm", not "Psalms".
//
// Rule for every question: the answer must be stated plainly in
// the verse given in "ref". No questions that need interpretation.
// Books: the 66 books of the Protestant Bible.
//
// Rule for wrong answers: a wrong answer must change the MEANING,
// not just the wording. It must never be something a person who
// knows the verse from another translation could pick. So no
// same-meaning words (eternal / everlasting), no word-order or
// small-word changes, no spelling or name-form differences
// (Savior / Saviour, the LORD / Yahweh). Instead change a key word
// (life -> faith), an idea (not perish -> not be grieved), or a
// person, place or number. And no confusingly worded questions.
//
// The game mixes up the order of the answers each time, so the
// correct answer can be written first here.
// ─────────────────────────────────────────────────────────────

window.QUESTIONS = [
  { level: "easy", category: "Beginnings",
    question: "What did God create when He first said, \u201cLet there be\u2026\u201d?",
    answer: "Light", wrong: ["Water", "Animals", "Man"],
    ref: "Genesis 1:3" },

  { level: "easy", category: "Beginnings",
    question: "According to the Bible's first verse, what did God create in the beginning?",
    answer: "The heavens and the earth", wrong: ["The sun and the moon", "The animals", "The first man"],
    ref: "Genesis 1:1" },

  { level: "easy", category: "Beginnings",
    question: "In which garden did God place Adam?",
    answer: "Eden", wrong: ["Gethsemane", "Babylon", "Goshen"],
    ref: "Genesis 2:8" },

  { level: "easy", category: "Beginnings",
    question: "Who built the ark?",
    answer: "Noah", wrong: ["Abraham", "Moses", "Adam"],
    ref: "Genesis 6:13-14" },

  { level: "easy", category: "Exodus",
    question: "Who led the Israelites out of Egypt?",
    answer: "Moses", wrong: ["Joshua", "Joseph", "Elijah"],
    ref: "Exodus 3:10-11" },

  { level: "easy", category: "Kings", topics: ["wars"],
    question: "Who defeated the Philistine giant Goliath with a sling and a stone?",
    answer: "David", wrong: ["Saul", "Samson", "Solomon"],
    ref: "1 Samuel 17:50" },

  { level: "easy", category: "Prophets",
    question: "Which prophet was swallowed by a great fish?",
    answer: "Jonah", wrong: ["Elijah", "Isaiah", "Daniel"],
    ref: "Jonah 1:17" },

  { level: "easy", category: "Prophets",
    question: "Who was thrown into a den of lions?",
    answer: "Daniel", wrong: ["Jeremiah", "Joseph", "Ezekiel"],
    ref: "Daniel 6:16" },

  { level: "easy", category: "Gospels", topics: ["jesus:birth"],
    question: "In which town was Jesus born?",
    answer: "Bethlehem", wrong: ["Nazareth", "Jerusalem", "Capernaum"],
    ref: "Matthew 2:1" },

  { level: "easy", category: "Gospels", topics: ["jesus:birth", "women"],
    question: "Who was the mother of Jesus?",
    answer: "Mary", wrong: ["Martha", "Elizabeth", "Sarah"],
    ref: "Luke 1:30-31" },

  { level: "easy", category: "Gospels", topics: ["jesus:disciples"],
    question: "How many apostles did Jesus appoint?",
    answer: "Twelve", wrong: ["Seven", "Ten", "Forty"],
    ref: "Mark 3:14" },

  { level: "easy", category: "Gospels", topics: ["jesus:lastweek"],
    question: "Which disciple denied knowing Jesus three times?",
    answer: "Peter", wrong: ["John", "Thomas", "Judas"],
    ref: "Luke 22:61" },

  { level: "easy", category: "Gospels",
    question: "In John 3:16, whom did God give because He loved the world?",
    answer: "His Son", wrong: ["His angels", "His law", "His prophets"],
    ref: "John 3:16" },

  { level: "easy", category: "Gospels", topics: ["jesus:baptism"],
    question: "In which river was Jesus baptized?",
    answer: "The Jordan", wrong: ["The Nile", "The Euphrates", "The Tigris"],
    ref: "Mark 1:9" },

  { level: "easy", category: "Gospels", topics: ["jesus:miracles"],
    question: "What did Jesus turn water into at the wedding in Cana?",
    answer: "Wine", wrong: ["Oil", "Milk", "Bread"],
    ref: "John 2:9" },

  // ── More easy ──
  { level: "easy", category: "Beginnings",
    question: "For how many days and nights did rain fall on the earth in the flood?",
    answer: "Forty", wrong: ["Seven", "Twelve", "One hundred"],
    ref: "Genesis 7:12" },

  { level: "easy", category: "Beginnings", topics: ["women"],
    question: "What name did Adam give his wife?",
    answer: "Eve", wrong: ["Sarah", "Leah", "Hannah"],
    ref: "Genesis 3:20" },

  { level: "easy", category: "Beginnings", topics: ["fathers"],
    question: "Which son of Jacob was sold by his brothers to Ishmaelite traders?",
    answer: "Joseph", wrong: ["Benjamin", "Judah", "Reuben"],
    ref: "Genesis 37:28" },

  { level: "easy", category: "Exodus",
    question: "Which sea did the Israelites pass through as on dry land?",
    answer: "The Red Sea", wrong: ["The Dead Sea", "The Sea of Galilee", "The Great Sea"],
    ref: "Hebrews 11:29" },

  { level: "easy", category: "Gospels", topics: ["jesus:miracles"],
    question: "When Jesus fed the crowd of about five thousand men, what food did the disciples have?",
    answer: "Five loaves and two fish", wrong: ["Seven loaves and a few fish", "Two loaves and five fish", "Twelve baskets of bread"],
    ref: "Matthew 14:17" },

  // ── Medium ──
  { level: "medium", category: "Beginnings", topics: ["women"],
    question: "What new name did God give to Sarai, Abraham's wife?",
    answer: "Sarah", wrong: ["Rebekah", "Rachel", "Miriam"],
    ref: "Genesis 17:15" },

  { level: "medium", category: "Beginnings", topics: ["fathers"],
    question: "Which son was born to Abraham when Abraham was one hundred years old?",
    answer: "Isaac", wrong: ["Ishmael", "Jacob", "Esau"],
    ref: "Genesis 21:5" },

  { level: "medium", category: "Beginnings", topics: ["fathers"],
    question: "What did Esau sell to his brother Jacob?",
    answer: "His birthright", wrong: ["His land", "His flocks", "His coat"],
    ref: "Genesis 25:33" },

  { level: "medium", category: "Beginnings",
    question: "Whose name did God change to Israel?",
    answer: "Jacob", wrong: ["Abraham", "Isaac", "Joseph"],
    ref: "Genesis 32:28" },

  { level: "medium", category: "Exodus",
    question: "Which brother of Moses did God say would speak to the people for him?",
    answer: "Aaron", wrong: ["Joshua", "Caleb", "Korah"],
    ref: "Exodus 4:14-16" },

  { level: "medium", category: "Exodus",
    question: "For how many years did the LORD make Israel wander in the wilderness?",
    answer: "Forty", wrong: ["Seven", "Twelve", "Seventy"],
    ref: "Numbers 32:13" },

  { level: "medium", category: "Conquest",
    question: "Whom did the LORD tell to lead the people across the Jordan after Moses died?",
    answer: "Joshua", wrong: ["Aaron", "Caleb", "Gideon"],
    ref: "Joshua 1:1-2" },

  { level: "medium", category: "Conquest", topics: ["wars"],
    question: "By faith, the walls of which city fell after the people marched around them for seven days?",
    answer: "Jericho", wrong: ["Ai", "Jerusalem", "Hebron"],
    ref: "Hebrews 11:30" },

  { level: "medium", category: "Judges", topics: ["women"],
    question: "Who had Samson's hair shaved off while he slept?",
    answer: "Delilah", wrong: ["Jezebel", "Deborah", "Rahab"],
    ref: "Judges 16:18-19" },

  { level: "medium", category: "Judges", topics: ["women"],
    question: "Ruth returned from Moab to Bethlehem with which woman, her mother-in-law?",
    answer: "Naomi", wrong: ["Orpah", "Hannah", "Abigail"],
    ref: "Ruth 1:22" },

  { level: "medium", category: "Kings",
    question: "Which king built the house of the LORD and finished it?",
    answer: "Solomon", wrong: ["David", "Saul", "Hezekiah"],
    ref: "1 Kings 6:14" },

  { level: "medium", category: "Prophets",
    question: "Which prophet went up to heaven in a whirlwind?",
    answer: "Elijah", wrong: ["Elisha", "Isaiah", "Samuel"],
    ref: "2 Kings 2:11" },

  { level: "medium", category: "History", topics: ["women"],
    question: "Which queen said, \u201cIf I perish, I perish\u201d?",
    answer: "Esther", wrong: ["Vashti", "Jezebel", "The queen of Sheba"],
    ref: "Esther 4:15-16" },

  { level: "medium", category: "Gospels", topics: ["jesus:baptism"],
    question: "Jesus came from Galilee to the Jordan to be baptized by whom?",
    answer: "John", wrong: ["Peter", "Andrew", "Elijah"],
    ref: "Matthew 3:13" },

  { level: "medium", category: "Gospels", topics: ["jesus:disciples"],
    question: "Which man sitting at the tax booth did Jesus call, saying \u201cFollow Me\u201d?",
    answer: "Matthew", wrong: ["Zacchaeus", "Thomas", "Philip"],
    ref: "Matthew 9:9" },

  { level: "medium", category: "Gospels", topics: ["jesus:people"],
    question: "Who climbed a sycamore tree to see Jesus?",
    answer: "Zacchaeus", wrong: ["Nicodemus", "Bartimaeus", "Lazarus"],
    ref: "Luke 19:2-4" },

  { level: "medium", category: "Gospels", topics: ["jesus:lastweek"],
    question: "How many pieces of silver did the chief priests give Judas?",
    answer: "Thirty", wrong: ["Ten", "Twenty", "Forty"],
    ref: "Matthew 26:15" },

  { level: "medium", category: "Gospels", topics: ["jesus:people", "women"],
    question: "Lazarus of Bethany was the brother of which two sisters?",
    answer: "Mary and Martha", wrong: ["Ruth and Orpah", "Leah and Rachel", "Mary and Elizabeth"],
    ref: "John 11:1-2" },

  { level: "medium", category: "Gospels", topics: ["jesus:cross"],
    question: "Who released Barabbas and handed Jesus over to be crucified?",
    answer: "Pilate", wrong: ["Herod", "Caiaphas", "Caesar"],
    ref: "Mark 15:15" },

  { level: "medium", category: "Gospels", topics: ["jesus:cross"],
    question: "What is the Hebrew name of the Place of the Skull, where Jesus was crucified?",
    answer: "Golgotha", wrong: ["Gethsemane", "Bethany", "Gabbatha"],
    ref: "John 19:17" },

  { level: "medium", category: "Early church",
    question: "Saul was nearing which city when a light from heaven flashed around him?",
    answer: "Damascus", wrong: ["Antioch", "Jerusalem", "Tarsus"],
    ref: "Acts 9:3" },

  // ── Hard ──
  { level: "hard", category: "Beginnings",
    question: "How many years did Methuselah live?",
    answer: "969", wrong: ["930", "950", "777"],
    ref: "Genesis 5:27" },

  { level: "hard", category: "Beginnings",
    question: "What was Abraham's name before God changed it?",
    answer: "Abram", wrong: ["Terah", "Nahor", "Haran"],
    ref: "Genesis 17:5" },

  { level: "hard", category: "Beginnings", topics: ["women"],
    question: "Jacob worked for Rachel but woke to find he had married whom?",
    answer: "Leah", wrong: ["Bilhah", "Zilpah", "Dinah"],
    ref: "Genesis 29:25" },

  { level: "hard", category: "Beginnings", topics: ["fathers"],
    question: "How many sons did Jacob have?",
    answer: "Twelve", wrong: ["Ten", "Seven", "Eleven"],
    ref: "Genesis 35:22" },

  { level: "hard", category: "Exodus",
    question: "Moses was tending the flock of his father-in-law, the priest of Midian. What was his name?",
    answer: "Jethro", wrong: ["Laban", "Balaam", "Eli"],
    ref: "Exodus 3:1" },

  { level: "hard", category: "Judges", topics: ["wars"],
    question: "With how many men did the LORD tell Gideon He would save Israel?",
    answer: "Three hundred", wrong: ["Ten thousand", "One thousand", "Twelve"],
    ref: "Judges 7:7" },

  { level: "hard", category: "Judges", topics: ["wars"],
    question: "Which left-handed man did the LORD raise up to deliver Israel from Eglon, king of Moab?",
    answer: "Ehud", wrong: ["Othniel", "Shamgar", "Jephthah"],
    ref: "Judges 3:15" },

  { level: "hard", category: "Judges", topics: ["women"],
    question: "Whom did Ruth marry in Bethlehem?",
    answer: "Boaz", wrong: ["Obed", "Elimelech", "Jesse"],
    ref: "Ruth 4:13" },

  { level: "hard", category: "Kings",
    question: "Which prophet said to King David, \u201cYou are the man!\u201d?",
    answer: "Nathan", wrong: ["Samuel", "Gad", "Elijah"],
    ref: "2 Samuel 12:7" },

  { level: "hard", category: "Prophets",
    question: "Gehazi was the servant of which prophet?",
    answer: "Elisha", wrong: ["Elijah", "Jeremiah", "Amos"],
    ref: "2 Kings 5:20" },

  { level: "hard", category: "Prophets",
    question: "What filled the valley the LORD showed Ezekiel?",
    answer: "Bones", wrong: ["Water", "Fire", "Sheep"],
    ref: "Ezekiel 37:1" },

  { level: "hard", category: "Prophets",
    question: "At whose feast did the fingers of a man's hand appear and write on the wall?",
    answer: "King Belshazzar", wrong: ["King Nebuchadnezzar", "King Darius", "King Cyrus"],
    ref: "Daniel 5:1-5" },

  { level: "hard", category: "Prophets",
    question: "Which king was furious with Shadrach, Meshach and Abednego and had the furnace heated seven times hotter?",
    answer: "Nebuchadnezzar", wrong: ["Belshazzar", "Darius", "Ahasuerus"],
    ref: "Daniel 3:19" },

  { level: "hard", category: "Prophets",
    question: "Which prophet's book says a ruler over Israel will come out of Bethlehem Ephrathah?",
    answer: "Micah", wrong: ["Isaiah", "Hosea", "Malachi"],
    ref: "Micah 5:2" },

  { level: "hard", category: "History",
    question: "Who said, \u201cCome, let us rebuild the wall of Jerusalem\u201d?",
    answer: "Nehemiah", wrong: ["Ezra", "Zerubbabel", "Haggai"],
    ref: "Nehemiah 2:17" },

  { level: "hard", category: "Gospels", topics: ["fathers"],
    question: "What was the name of John the Baptist's father?",
    answer: "Zechariah", wrong: ["Joseph", "Simeon", "Joachim"],
    ref: "Luke 1:13" },

  { level: "hard", category: "Gospels", topics: ["jesus:raising"],
    question: "When Jesus arrived, how many days had Lazarus already been in the tomb?",
    answer: "Four", wrong: ["Two", "Three", "Seven"],
    ref: "John 11:17" },

  { level: "hard", category: "Early church",
    question: "Who was chosen by lot to be added to the eleven apostles?",
    answer: "Matthias", wrong: ["Barsabbas", "Barnabas", "Silas"],
    ref: "Acts 1:26" },

  { level: "hard", category: "Early church",
    question: "Who was stoned while calling out, \u201cLord Jesus, receive my spirit\u201d?",
    answer: "Stephen", wrong: ["James", "Philip", "Paul"],
    ref: "Acts 7:59" },

  { level: "hard", category: "Early church",
    question: "Philip heard the Ethiopian official reading which prophet?",
    answer: "Isaiah", wrong: ["Jeremiah", "Daniel", "Jonah"],
    ref: "Acts 8:30" },

  { level: "hard", category: "Early church",
    question: "The Holy Spirit said to set apart which man, along with Saul, for the work?",
    answer: "Barnabas", wrong: ["Silas", "Timothy", "Mark"],
    ref: "Acts 13:2" },

  { level: "hard", category: "Revelation",
    question: "On which island was John when he received the revelation?",
    answer: "Patmos", wrong: ["Cyprus", "Crete", "Malta"],
    ref: "Revelation 1:9" }
];
