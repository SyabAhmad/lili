/* ============================================================
   LILI — her writing lives here.
   To publish a new poem / quote / story: copy any block below,
   change the words, and give it a new id. That's all.
   type: "poem" | "quote" | "story"
   body: one string per line (poems) or paragraph (stories).
         "" inside a poem = a blank line between stanzas.
   ============================================================ */

export const WORKS = [
  {
    id: "the-quiet-hour",
    type: "poem",
    title: "The Quiet Hour",
    year: "2026",
    note: "Written at the hour when the house sleeps and the heart finally speaks.",
    excerpt: "When the house is sleeping\nand the lamp is low\u2026",
    body: [
      "When the house is sleeping",
      "and the lamp is low,",
      "I keep the words I could not say",
      "like letters folded slow.",
      "",
      "They do not beg for answers,",
      "they only ask to stay \u2014",
      "small paper boats of all I felt,",
      "released at break of day.",
      "",
      "And morning finds them softer,",
      "as all small truths become:",
      "I loved, I lost, I started over \u2014",
      "and I am still becoming one.",
    ],
  },
  {
    id: "soft-heart",
    type: "quote",
    title: "A Soft Heart",
    year: "2026",
    note: "",
    excerpt: "\u201cShe kept her softest words for the hardest days, and still found strength in them.\u201d",
    body: ["\u201cShe kept her softest words for the hardest days, and still found strength in them.\u201d"],
  },
  {
    id: "one-letter",
    type: "story",
    title: "The Letter She Never Sent",
    year: "2026",
    note: "From a short story in progress.",
    excerpt: "There are letters we fold into drawers,\nand drawers we never open again\u2026",
    body: [
      "There are letters we fold into drawers, and drawers we never open again. Hers lived beneath the winter scarves, beside a ticket stub and a photograph gone gold at the edges \u2014 everything she had meant to say, kept like pressed flowers between pages nobody would read.",
      "She wrote it on the last evening of October, when the light went early and the rain made the windows pearl. \u2018I was not angry,\u2019 the letter began, and then she stopped, because anger would have been simpler. Simpler, and less true.",
      "What she wrote instead took four pages and the whole of her courage. When it was finished she folded it once \u2014 not twice, not neatly \u2014 and understood that some letters are not sent to the person they name. They are sent to the woman who needed, finally, to say it aloud, even if only to the rain.",
    ],
  },
  {
    id: "after-the-storm",
    type: "poem",
    title: "After the Storm",
    year: "2026",
    note: "",
    excerpt: "The storm did not ask my permission\u2026",
    body: [
      "The storm did not ask my permission \u2014",
      "the good ones never do.",
      "It took the roof, the roses,",
      "and the version of me I knew.",
      "",
      "But look: the garden, ruined,",
      "is greener than before.",
      "Some losses are just doors, love,",
      "that we were standing in front of.",
    ],
  },
  {
    id: "what-women-know",
    type: "quote",
    title: "What Women Know",
    year: "2026",
    note: "",
    excerpt: "\u201cA woman who reads is never lonely; a woman who writes is never lost.\u201d",
    body: ["\u201cA woman who reads is never lonely; a woman who writes is never lost.\u201d"],
  },
  {
    id: "small-things",
    type: "poem",
    title: "Small Things",
    year: "2026",
    note: "For every woman holding a household, a heart, and a hope together.",
    excerpt: "Teacups rinsed and set to dry,\na child's small shoe by the door\u2026",
    body: [
      "Teacups rinsed and set to dry,",
      "a child's small shoe by the door \u2014",
      "the world is held by hands like mine,",
      "who ask for little more.",
      "",
      "A page read late, a prayer said soft,",
      "a dress mended once again:",
      "small things, all of them,",
      "and somehow \u2014 everything.",
    ],
  },
  {
    id: "the-window-seat",
    type: "story",
    title: "The Window Seat",
    year: "2026",
    note: "Opening pages of a novel in progress.",
    excerpt: "The train carried her past towns she had only read about\u2026",
    body: [
      "The train carried her past towns she had only ever read about, their names unfurling like titles: places with rivers, places with long winters, places where, she imagined, a different life might fit her shoulders better.",
      "\u2018Tickets, please,\u2019 said the conductor, and she handed over hers with a hand that trembled only slightly \u2014 the way a compass trembles: not lost, merely deciding.",
      "In her bag: one borrowed novel, one notebook, and a blue scarf her mother had pressed into her palm at the station with the words, \u2018Come back when you\u2019re ready, love. Not a day sooner.\u2019 She had not cried until the train moved. Then she cried the way women in novels cry \u2014 quietly, beautifully, and without apology.",
    ],
  },
  {
    id: "becoming",
    type: "quote",
    title: "Becoming",
    year: "2026",
    note: "",
    excerpt: "\u201cShe was not broken. She was becoming \u2014 and becoming takes exactly as long as it takes.\u201d",
    body: ["\u201cShe was not broken. She was becoming \u2014 and becoming takes exactly as long as it takes.\u201d"],
  },
  {
    id: "night-letter",
    type: "poem",
    title: "A Letter to the Night",
    year: "2026",
    note: "Read this one slowly, aloud if you can.",
    excerpt: "Dear night, you have heard me mercy-less and true\u2026",
    body: [
      "Dear night, you have heard me,",
      "mercy-less and true \u2014",
      "and never once repeated",
      "a single word I gave you.",
      "",
      "So here is one more secret,",
      "the softest of them all:",
      "I am not afraid of the dark, dear night.",
      "I am afraid of staying small.",
      "",
      "Keep this one between us.",
      "And watch me, quietly, grow.",
    ],
  },
];

/* Extra one-liners for the "A Line to Carry" section */
export const CARRY_LINES = [
  ...WORKS.filter((w) => w.type === "quote").map((w) => w.body[0]),
  "\u201cWrite it down before the feeling forgets the words.\u201d",
  "\u201cHer favourite chapter was the one where she began again.\u201d",
  "\u201cEven the moon is allowed her dark nights.\u201d",
  "\u201cTenderness is not weakness. It is strength that refuses to harden.\u201d",
];

export const TYPE_LABEL = { poem: "Poem", quote: "Quote", story: "Story" };
export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
