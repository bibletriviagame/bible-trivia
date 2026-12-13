// ─────────────────────────────────────────────────────────────
// TOPICS you can choose in Practice.
// A question joins a topic by listing its id in "topics", for
// example topics: ["women", "wars"]. For a part of a bigger topic,
// write both ids with a colon, for example "jesus:miracles".
//
// To add a topic: add a line here, then tag questions with its id.
// ─────────────────────────────────────────────────────────────

window.TOPICS = [
  { id: "jesus", name: "Life of Jesus", parts: [
    { id: "birth",       name: "Birth and childhood" },
    { id: "baptism",     name: "Baptism and temptation" },
    { id: "disciples",   name: "Calling His disciples" },
    { id: "miracles",    name: "Miracles over nature" },
    { id: "healing",     name: "Healings" },
    { id: "raising",     name: "Raising the dead" },
    { id: "people",      name: "People He met" },
    { id: "lastweek",    name: "His last week" },
    { id: "cross",       name: "Trial and crucifixion" },
    { id: "risen",       name: "After the resurrection" },
    { id: "iam",         name: "The “I am” sayings" },
    { id: "sermon",      name: "Sermon on the Mount" },
    { id: "commands",    name: "Commands He gave" },
    { id: "answers",     name: "His answers to questions" },
    { id: "crosswords",  name: "Words from the cross" },
    { id: "predictions", name: "What He predicted" },
    { id: "scripture",   name: "Scripture He quoted" },
    { id: "heard",       name: "Who heard it?" }
  ]},
  { id: "women",   name: "Women of the Bible" },
  { id: "fathers", name: "Fathers and sons" },
  { id: "wars",    name: "Wars and battles" },
  { id: "prophecy", name: "Prophecy and fulfillment", parts: [
    { id: "jesus",       name: "Fulfilled in Jesus" },
    { id: "history",     name: "Fulfilled in Israel's history" },
    { id: "predictions", name: "Jesus' own predictions" }
  ]}
];
