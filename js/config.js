// ─────────────────────────────────────────────────────────────
// SETTINGS: change numbers here to change how the game plays.
// ─────────────────────────────────────────────────────────────

window.CONFIG = {
  // Questions in one round
  questionsPerRound: 10,

  // Points for a right answer at each level
  points: { easy: 10, medium: 20, hard: 30 },

  // Speed bonus: answer quickly to earn up to half the points again.
  // It is never a time limit: after it runs out you still get full
  // points for a right answer, just no bonus.
  // The bonus steps down evenly over this many seconds, in this many
  // steps (20 seconds and 5 steps = it changes every 4 seconds).
  bonusSeconds: 20,
  bonusSteps: 5,
  bonusShare: 0.5,

  // Daily challenge: how many questions of each level it mixes.
  // You get the same set for the whole day, and a new set
  // appears the next day. There is no streak to keep up.
  daily: { easy: 4, medium: 3, hard: 3 },

  // Points when you use "Look it up" (practice rounds only):
  // this share of the normal points, and no speed bonus.
  hintShare: 0.5,

  // Translations the player can choose. The first one is the default.
  // Each one needs its full text in data/bible/<id>/, one file per book.
  // To add the World English Bible later, add its files to
  // data/bible/WEB/ and add this line to the list:
  //   { id: "WEB", name: "World English Bible" }
  // (The translation menu appears once there is more than one.)
  TRANSLATIONS: [
    { id: "BSB", name: "Berean Standard Bible" }
  ]
};
