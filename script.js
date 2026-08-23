/* ======================================================
   SHOURYA / 25 — CUSTOM MEDIA
   ======================================================
   Photos and songs live here. Put files in the matching
   folder, use the matching filename, refresh the page.
   Missing files never break anything — the site shows a
   quiet placeholder instead.
   ====================================================== */

const MEDIA = {

  childhood: [
    "assets/photos/childhood/childhood-01.jpg",
    "assets/photos/childhood/childhood-03.jpg",
    "assets/photos/childhood/childhood-04.jpg",
  ],
  childhoodVideo: "assets/photos/childhood/childhood-02.mp4",

  family: [
    "assets/photos/family/family-01.jpg",
    "assets/photos/family/family-02.jpg",
    "assets/photos/family/family-03.jpg",
    "assets/photos/family/family-04.jpg",
    "assets/photos/family/family-05.jpg",
  ],

  mum: [
    "assets/photos/mum/mum-01.jpg",
    "assets/photos/mum/mum-02.jpg",
    "assets/photos/mum/mum-03.jpg",
    "assets/photos/mum/mum-04.jpg",
  ],

  us: [
    "assets/photos/us/us-01.jpg",
    "assets/photos/us/us-02.jpg",
    "assets/photos/us/us-03.jpg",
    "assets/photos/us/us-04.jpg",
    "assets/photos/us/us-05.jpg",
    "assets/photos/us/us-06.jpg",
    "assets/photos/us/us-07.jpg",
    "assets/photos/us/us-08.jpg",
    "assets/photos/us/us-09.jpg",
  ],

};

/* ======================================================
   THE KISS JAR (Chapter 17)
   ======================================================
   One kiss for every day apart, minus every day actually
   spent together. Add future together-periods here — the
   calculation updates automatically, nothing else needs
   to change.
   ====================================================== */
const KISS_JAR_START_DATE = "2025-10-11";

const TOGETHER_PERIODS = [
    {
        start: "2025-12-18",
        end: "2025-12-26",
        label: "Christmas with you \u2764\uFE0F"
    },
    {
        start: "2026-01-04",
        end: "2026-01-11",
        label: "Those January days together \u2764\uFE0F"
    }
];

/* Stylised lipstick kiss mark, reused (tinted via currentColor) to
   give the jar visual density without one DOM node per kiss. */
const KISS_MARK_SVG = '<svg viewBox="0 0 32 18" width="30" height="17" fill="currentColor" aria-hidden="true"><path d="M16 2C11 2 7 5 4 8C7 7 10 9 12 11C13 9 15 8 16 8C17 8 19 9 20 11C22 9 25 7 28 8C25 5 21 2 16 2Z"/><path d="M4 8C2 10 2 13 5 15C8 17 12 16 14 13C12 12 10 11 8 11C6 11 5 9 4 8Z"/><path d="M28 8C30 10 30 13 27 15C24 17 20 16 18 13C20 12 22 11 24 11C26 11 27 9 28 8Z"/></svg>';

/* ======================================================
   SHOURYA / 25 — CUSTOMIZE EVERYTHING HERE
   ======================================================
   This is the ONLY file you should need to edit to make
   this website yours. Find the section, change the text,
   save, and refresh. Nothing below "END OF CUSTOMIZATION
   ZONE" needs to be touched.
   ====================================================== */

const SHOURYA_DATA = {

  /* ---------------------------------------------------
     PERSONAL INFORMATION
     --------------------------------------------------- */
  personal: {
    name: "Shourya",
    birthDate: "23.08.2001",
    birthdayThisYear: "23.08.2026",
    age: 25,
    fromCity: "India",
    toCity: "London",
  },

  /* ---------------------------------------------------
     HAPPY 25 — extra birthday message (Chapter 02)
     --------------------------------------------------- */
  happyBirthdayNote: "Happy 25th birthday to my favourite human. \u2764\uFE0F\n\n25!!! I genuinely don't know when we got here.\n\nSomehow, the two people who found their way back to each other became us \u2014 and I couldn't be more proud of the man you've become.\n\nHappy 25th, my B. \u2764\uFE0F",

  /* ---------------------------------------------------
     CHILDHOOD / FAMILY / MUM (Chapter 03 — Before I Knew You)
     --------------------------------------------------- */
  before: {
    intro: "Before you became my B, you were <strong>someone's little boy.</strong>",
    afterChildhood: "Long before I knew you, there was already a whole life shaping the person I'd eventually get to love.",
    familyHeading: "The People Who Made You You",
    mumOpening: "And then there's the love that came before mine.",
    mumBody: "I know how much she means to you. And I know she'd be incredibly proud of the man you've become.",
    mumFinal: "I hope you always carry a little piece of that love with you. \uD83E\uDDFF\u2764\uFE0F",
  },

  /* ---------------------------------------------------
     THE BOY BEHIND THE NAME — editorial traits (Chapter 04)
     --------------------------------------------------- */
  traits: [
    { title: "The Ambition", desc: "You genuinely want to build something meaningful with your life. I've always found that quietly magnetic." },
    { title: "The Intelligence", desc: "You are incredibly intelligent and capable, even in the moments you doubt yourself the most." },
    { title: "The Work Ethic", desc: "You work incredibly hard for the things you actually care about, even when no one's watching." },
    { title: "The Determination", desc: "You keep going when things get difficult, which is a quieter kind of strength than people give it credit for." },
    { title: "The Heart", desc: "Underneath everything, you're emotionally deep and caring \u2014 far more than you let most people see." },
    { title: "The Vulnerability", desc: "You trust me enough to open up, to cry, to talk about the hard things, and to let me comfort you. I don't take that lightly." },
    { title: "The Humour", desc: "You know exactly how to make me laugh, usually at the worst possible moment, always on purpose." },
    { title: "The Chaos", desc: "You can go from serious and emotional to absolute menace in approximately 0.5 seconds." },
    { title: "The Stubbornness", desc: "You will disagree with me simply because you can. I know this. You know I know this. Nothing changes." },
  ],
  portraitPhoto: "us-01.jpg", // main portrait for Chapter 04

  /* ---------------------------------------------------
     IF I HAD TO DESCRIBE YOU — word reveal (Chapter 05)
     --------------------------------------------------- */
  descriptorWords: [
    "ambition","intelligence","stubbornness","humour","kindness","chaos","vulnerability","determination","home"
  ],

  /* ---------------------------------------------------
     OUR STORY — timeline (Chapter 06)
     --------------------------------------------------- */
  timeline: [
    {
      label: "2018",
      title: "You and I met.",
      date: "2018",
      text: "Three months of us before life took us in different directions.",
      photo: "us-02.jpg"
    },
    {
      label: "The Years Between",
      title: "Some stories don't end when you think they do.",
      date: "The years between",
      text: "Different cities, different chapters, different versions of both of us \u2014 and somehow, still, an ending that never quite finished writing itself.",
      photo: ""
    },
    {
      label: "November 2023",
      title: "We found our way back to each other.",
      date: "November 2023",
      text: "One day the silence just changed \u2014 a message, a moment, and suddenly it was different again.",
      photo: "us-03.jpg"
    },
    {
      label: "29 March 2024",
      title: "The day you finally asked me out.",
      date: "29.03.2024",
      text: "I've never really been the person to chase someone. But somehow, with you, I wanted you enough to wait for you to ask.",
      photo: "us-04.jpg"
    },
    {
      label: "Two Years +",
      title: "Somehow, that little chapter became us.",
      date: "Today",
      text: "And here we are \u2014 still choosing each other, from India to London. \u2764\uFE0F",
      photo: "us-05.jpg"
    },
  ],

  /* ---------------------------------------------------
     OUR GREATEST HITS — memory reel (Chapter 07)
     --------------------------------------------------- */
  memories: [
    { date: "Ongoing", place: "Every night", title: "The Late-Night Calls", desc: "Somehow, the calls became one of my favourite parts of my day.", photo: "us-06.jpg" },
    { date: "", place: "", title: "The Staycations", desc: "Those spontaneous little escapes where we got to forget about everything else and just be us.", photo: "us-07.jpg" },
    { date: "", place: "Novotel", title: "Novotel", desc: "The pool. The time together. The fact that for a little while, distance didn't exist.", photo: "" },
    { date: "", place: "", title: "The One-Year Anniversary", desc: "The day I danced my heart out while you sat there smiling at me.", photo: "" },
    { date: "", place: "", title: "Being Together", desc: "The ordinary hours that never felt ordinary because we were finally in the same place.", photo: "" },
    { date: "", place: "", title: "Safe Space", desc: "Not one memory. Just one of the things we've quietly become for each other.", photo: "" },
    { date: "", place: "", title: "Watching You Achieve", desc: "Getting to watch you work for something and then being there when you finally get it.", photo: "" },
  ],

  /* ---------------------------------------------------
     INSIDE JOKES — things only we understand (Chapter 08)
     --------------------------------------------------- */
  insideJokes: [
    { prompt: "Chloe", reveal: "An imaginary woman who has somehow become a recurring character in our relationship. I dislike her considering she doesn't even exist.", tag: "Fictional But Concerning" },
    { prompt: "Rage-Baiting", reveal: "You know exactly what you're doing. Every single time.", tag: "A Skill, Apparently" },
    { prompt: "\u201cRelax bb\u201d", reveal: "The phrase that has never once successfully made me relax.", tag: "Vocabulary" },
    { prompt: "Disagreeing With Me", reveal: "Sometimes I genuinely think you disagree with me simply because you enjoy watching me react.", tag: "A Pattern" },
    { prompt: "The Jealousy Threshold", reveal: "Apparently, mine is entertainment.", tag: "Noted And Filed" },
  ],

  /* ---------------------------------------------------
     SHOURYA STARTER PACK — moodboard (Chapter 09)
     --------------------------------------------------- */
  starterPack: [
    { cat: "Drink Of Choice", val: "Whisky" },
    { cat: "Also Drink Of Choice", val: "Single Malts" },
    { cat: "The Gin Exception", val: "Hendrick's" },
    { cat: "His People", val: "The Boys" },
    { cat: "His City", val: "London" },
    { cat: "Always Playing", val: "Music" },
    { cat: "The Grind", val: "Law / LLM" },
    { cat: "The Drive", val: "Ambition" },
    { cat: "The Weekends", val: "Random Adventures" },
    { cat: "The Favourite Hobby", val: "Rage-Baiting His Girlfriend" },
  ],

  /* ---------------------------------------------------
     A DAY IN THE LIFE OF SHOURYA (Chapter 10) — playful roast
     --------------------------------------------------- */
  dayInLife: [
    { time: "London", text: "Somewhere in the middle of a very full day." },
    { time: "Law / LLM", text: "Working incredibly hard, whether he admits it or not." },
    { time: "The Boys", text: "Mandatory chaos, scheduled or otherwise." },
    { time: "Whisky", text: "Optional. Rarely skipped." },
    { time: "Overthinking", text: "Convinced something might go wrong." },
    { time: "Rage-Baiting Muskan", text: "The unofficial daily sport." },
    { time: "\u201cRelax bb\u201d", text: "Said to someone who will not, in fact, relax." },
    { time: "Doing It Anyway", text: "Brilliantly. Every time." },
  ],
  dayInLifeOutro: "Somehow, he still gets everything done.",

  /* ---------------------------------------------------
     THE LITTLE THINGS I NOTICE (Chapter 11)
     --------------------------------------------------- */
  littleThings: [
    "The way you call me \u201cbb.\u201d",
    "Your laugh.",
    "The long video calls neither of us wants to end.",
    "The way you let me into the vulnerable parts of your life.",
    "The way you open up when you're struggling, instead of shutting me out.",
    "Trusting me enough to cry in front of me.",
    "Letting me comfort you when you miss home.",
    "Telling me what's actually going on in your head.",
    "Making me laugh even when I'm annoyed at you.",
    "The soft, vulnerable B underneath all the rage-baiting menace. \u2764\uFE0F",
  ],

  /* ---------------------------------------------------
     YOU DON'T KNOW THIS, BUT... (Chapter 12)
     --------------------------------------------------- */
  confessions: [
    "Sometimes I look at our old pictures for no reason.",
    "I remember tiny things you've completely forgotten.",
    "I still get excited when your name appears on my phone.",
    "Sometimes I miss you in completely ordinary moments.",
    "I love the version of you that not everyone gets to see.",
    "I'm proud of you even when you aren't proud of yourself.",
  ],

  /* ---------------------------------------------------
     25 THINGS I LOVE ABOUT YOU (Chapter 13)
     Must have exactly 25 entries.
     --------------------------------------------------- */
  twentyFiveThings: [
    "Your intelligence.",
    "Your ambition.",
    "Your determination.",
    "Your work ethic.",
    "Your laugh.",
    "The way you call me bb.",
    "Your humour.",
    "The way you make me laugh when I'm annoyed.",
    "Your ridiculous rage-baiting.",
    "Your stubbornness.",
    "Your vulnerability.",
    "The way you trust me.",
    "Your emotional depth.",
    "Your kindness.",
    "Your resilience.",
    "The way you keep going.",
    "The way you let me into your real life.",
    "The way you make me feel safe.",
    "The way I can completely be myself with you.",
    "The way you care so deeply.",
    "The way you make ordinary moments special.",
    "The way you let me be there for you.",
    "The person you're becoming.",
    "Being my best friend, safe space and favourite person.",
    "Because after everything, through every version of us, through every mile between us, it's still you. \u2764\uFE0F",
  ],

  /* ---------------------------------------------------
     WHAT YOU DON'T REALISE YOU GAVE ME (Chapter 14)
     --------------------------------------------------- */
  gifts: [
    "a safe space","someone to call","someone to laugh with","someone to miss",
    "someone to grow with","someone who lets me be myself","someone who trusts me with his vulnerable side",
    "memories","comfort","confidence"
  ],

  /* ---------------------------------------------------
     OUR DISTANCE — counters + notes (Chapter 15)
     --------------------------------------------------- */
  distance: {
    milesApart: 4180,
    calls: 260,
    videoCalls: 140,
    timezonesSurvived: 2,
    memoriesMade: 100,
    iMissYouCount: 999,
  },
  distanceNotes: [
    "Late-night calls", "Video calls", "Different schedules", "Waiting",
    "Missing each other", "Planning visits", "Making the most of physical time",
    "Not being able to simply hug after a difficult day",
  ],

  /* ---------------------------------------------------
     DIFFERENT CITIES. SAME US. (Chapter 16)
     --------------------------------------------------- */
  distanceLessons: [
    "That love can exist in ordinary phone calls.",
    "That \u201cgoodnight\u201d can sometimes mean \u201cI wish you were here.\u201d",
    "That missing someone can become part of your everyday life.",
    "That waiting can be worth it.",
    "That being apart doesn't mean being disconnected.",
  ],

  /* ---------------------------------------------------
     THE KISS JAR (Chapter 17) — tap messages + closing line
     --------------------------------------------------- */
  kissJar: {
    tapMessages: [
      "One for missing you. \u2764\uFE0F",
      "One because I wish you were here.",
      "One because London is too far.",
      "One because I need a hug.",
      "One because you're my B. \u2764\uFE0F",
      "One because I love you.",
      "One because I obviously owe you one. \uD83D\uDC8B",
      "One for every time I wished I could just teleport to you.",
      "One because you're my favourite person.",
      "One because distance is annoying.",
      "One because I miss my B. \uD83E\uDDFF\u2764\uFE0F",
      "One because... obviously. \uD83D\uDC8B",
    ],
    closingMessage: "Some kisses are owed.\nSome are collected.\nAll of them are yours. \u2764\uFE0F",
    secretPrompt: "PS. I fully intend to collect all of these in person.",
    secretReveal: "Starting the second I see you. \uD83D\uDC8B\u2764\uFE0F",
  },

  /* ---------------------------------------------------
     IF I COULD FREEZE ONE MOMENT (Chapter 18)
     --------------------------------------------------- */
  freezeFrame: {
    photo: "us-09.jpg",
    story: "Right here. Your face against mine, your arm around me, everything else blurred out for a second \u2014 that's the one I'd live in forever."
  },

  /* ---------------------------------------------------
     THE FUTURE WE HAVEN'T LIVED YET (Chapter 19)
     --------------------------------------------------- */
  futurePlans: [
    { title: "More Birthdays Together", desc: "This one from a distance. The next ones, hopefully, not." },
    { title: "More Staycations", desc: "Because we're apparently very good at those." },
    { title: "Spontaneous Plans", desc: "The ones neither of us saw coming." },
    { title: "Ordinary Mornings", desc: "The kind that don't need an occasion to matter." },
    { title: "Travelling", desc: "New places, same two people." },
    { title: "Laughing", desc: "At everything. Especially each other." },
    { title: "Watching You Achieve", desc: "Every goal you're quietly working toward." },
    { title: "Career Growth", desc: "Being there through all of it, not just the highlights." },
    { title: "Being In The Same Place More", desc: "The thing I want more than almost anything else. \u2764\uFE0F" },
    { title: "Memories We Haven't Imagined Yet", desc: "The best ones always surprise us anyway." },
  ],

  /* ---------------------------------------------------
     OUR UNFINISHED BUCKET LIST (Chapter 20)
     --------------------------------------------------- */
  bucketList: [
    { text: "A birthday together in London", checked: false },
    { text: "A spontaneous trip", checked: false },
    { text: "A ridiculous road trip", checked: false },
    { text: "More staycations", checked: false },
    { text: "Find a restaurant that becomes \u201cours\u201d", checked: false },
    { text: "Cook something neither of us knows how to cook", checked: false },
    { text: "Have a completely ordinary day together", checked: false },
    { text: "Take a photo we'll still love years later", checked: false },
    { text: "Celebrate an unreasonable number of birthdays together", checked: false },
    { text: "Everything we haven't imagined yet", checked: false },
  ],

  /* ---------------------------------------------------
     THE SHOURYA ARCHIVE (Chapter 21)
     --------------------------------------------------- */
  archive: [
    { name: "Our Photos", tag: "Folder", items: ["Add a photo caption here.", "Add another here."] },
    { name: "Our Memories", tag: "Folder", items: ["Describe a favourite memory here."] },
    { name: "Ridiculous Conversations", tag: "Folder", items: ["Paste a chaotic conversation excerpt here."] },
    { name: "Screenshots", tag: "Folder", items: ["Describe a screenshot worth saving forever."] },
    { name: "Things I Saved", tag: "Folder", items: ["A message, a voice note, a random thing \u2014 describe it here."] },
    { name: "The Chloe Files", tag: "Classified", items: ["Evidence file #1: she still doesn't exist.", "Evidence file #2: I remain unbothered by this fact, personally, at all, in any way."] },
    { name: "Favourite Moments", tag: "Folder", items: ["Write your favourite moment here."] },
    { name: "The Distance Years", tag: "Folder", items: ["A note about what those years actually taught you both."] },
  ],

  /* ---------------------------------------------------
     THE THINGS I WANT FOR YOU (Chapter 22)
     --------------------------------------------------- */
  wishes: [
    "I want 25 to be your year of becoming everything you already know you're capable of being.",
    "I hope you get the job you genuinely want.",
    "I hope you find real career growth and financial independence.",
    "I hope your confidence catches up to how capable you actually are.",
    "I hope you're less hard on yourself than you've been.",
    "I hope you have new experiences that surprise you.",
    "I hope you find happiness, and peace, and beautiful memories.",
    "I hope every achievement feels like it belongs to you, because it does.",
  ],
  mumBlessing: [
    "I know aunty would be so incredibly proud of you.",
    "I hope you always carry that love and blessing with you wherever life takes you. \uD83E\uDDFF\u2764\uFE0F",
  ],

  /* ---------------------------------------------------
     ONE DAY, WHEN WE LOOK BACK (Chapter 23)
     --------------------------------------------------- */
  lookBackLines: [
    "The distance.",
    "The calls.",
    "The waiting.",
    "The birthdays apart.",
    "The staycations.",
    "The moments together.",
    "The stupid arguments.",
    "The laughter.",
    "Missing each other.",
    "Growing together.",
  ],
  lookBackFinal: "One day, we'll look back at this version of us. And hopefully, we'll laugh at how far away everything once felt. And we'll realise we were already building something beautiful.",

  /* ---------------------------------------------------
     VAULT — PASSWORD + CONTENT (Chapter 24)
     --------------------------------------------------- */
  vaultPassword: "Bageera",
  vaultHint: "the one pet you loved the most",
  vaultContent: [
    { label: "Private Message", text: "You found it.\n\nI knew you would. \uD83D\uDE02\n\nThere isn't actually some huge secret hiding behind this door.\n\nIt's just a tiny reminder that somewhere in India, there's a girl who spent way too much time making this entire thing for you.\n\nI wanted you to have something you could keep.\n\nSomething you could come back to on a random day when you miss me.\n\nAnd maybe one day, years from now, you can open this again and remember exactly who you were at 25.\n\nAnd exactly how ridiculously loved you were.\n\n\u2764\uFE0F" },
    { label: "A Little Piece of Us to Keep", photo: "us-08.jpg" },
    // { label: "Video", videoUrl: "assets/video/your-video.mp4" },
    // { label: "Voice Note", audioUrl: "assets/music/your-voice-note.mp3" },
  ],

  /* ---------------------------------------------------
     THE LETTER (Chapter 25) — used exactly as written.
     Do not paraphrase, shorten, or "correct" this text.
     --------------------------------------------------- */
  letter: {
    paragraphs: [
      "Happy 25th birthday to my favourite human \u2764\uFE0F",
      "25!!! I genuinely don't know when we got here. It feels like yesterday we were just two people finding our way back to each other and now somehow I've had the privilege of watching you grow through so many different versions of yourself. And I couldn't be more proud of the man you've become.",
      "You're my boyfriend, my best friend, my safe place, my peace, my favourite person to annoy and, unfortunately for me, the biggest rage-baiter I've ever met. \uD83D\uDE02 I still don't understand how you can disagree with me with such confidence even when you know I'm right. And then there's Chloe... honestly, I hope she knows how much I dislike her considering she doesn't even exist. \uD83D\uDE2D\uD83D\uDE02 But somehow all these stupid little things have become some of my favourite parts of us.",
      "Behind all the teasing and all the madness, you're genuinely one of the most special people I've ever had in my life. I've seen how hard you work, how much you care about the things you want and how much you've grown. I know sometimes you put so much pressure on yourself, but I wish you could see yourself the way I see you. There's so much waiting for you, B. 25 is just the beginning of everything you're going to build for yourself.",
      "And I know aunty would be so incredibly proud of you. \u2764\uFE0F I'm sure she's looking down at you, watching everything you've achieved and wishing you nothing but happiness, success and everything your heart wants. I hope you always carry that love and blessing with you.",
      "Tumhare liye jitna bhi karun kam hi lagega bb, because you genuinely deserve the best life. And I hope I get to be there through all of it \u2014 for the big achievements, the tiny victories, the stupid arguments, the Chloe stories I absolutely don't need, and every version of you that comes next. \uD83D\uDE02\u2764\uFE0F",
      "Thank you for being my person, for making me laugh, for giving me a place where I can be completely myself and for becoming such a huge part of my life without me even realising how deeply you'd become one.",
      "Happy 25th, my B. \u2764\uFE0FI hope this year gives you reasons to be proud of yourself, reasons to smile every day and so many beautiful things that you look back one day and realise this was the year everything started falling into place.",
      "I'm always going to be your biggest cheerleader, your annoying little guardian angel and the person sitting here rooting for you a little too loudly\u2764\uFE0F.",
      "Happy birthday, my heart. Forever by your side. \uD83E\uDDFF\u2764\uFE0F",
    ],
  },

  /* ---------------------------------------------------
     PHOTOS — legacy filename-based fields resolve here
     (childhood/family/mum/us use MEDIA above instead)
     --------------------------------------------------- */
  photos: {
    directory: "assets/photos/us/",
  },

  /* ---------------------------------------------------
     EASTER EGGS — edit the reveal text freely
     --------------------------------------------------- */
  easterEggs: {
    nameClicksNeeded: 5,
    nameReveal: "Yes.\nYou really are my favourite.",
    starReveal: "Okay fine.\nI love you more.",
    idleDelayMs: 45000,
    idleMessage1: "Still here?",
    idleMessage2: "Good.\nI made this because I wanted you to stay a little longer.",
    hidden25Reveal: "You're really 25 now.\nI'm sorry.",
  },
};

/* ======================================================
   END OF CUSTOMIZATION ZONE
   Nothing below this line needs to be touched to
   personalise the site — it's all rendering + interaction
   logic. (This file also still contains the same
   architecture as before: data in, DOM out, one section
   at a time.)
   ====================================================== */

(function(){
  "use strict";

  const $ = (sel, ctx) => (ctx||document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx||document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Resolve a photo reference: either a full "assets/..." path
     (used by MEDIA.childhood/family/mum/us) or a bare filename
     that should be joined to SHOURYA_DATA.photos.directory. */
  const photoPath = (name) => {
    if(!name) return '';
    if(name.startsWith('assets/')) return name;
    return SHOURYA_DATA.photos.directory + name;
  };

  /* ---------- Photo element w/ graceful placeholder ---------- */
  function makePhoto(filename, alt, className){
    const wrap = document.createElement('div');
    if(className) wrap.className = className;
    if(!filename){
      const ph = document.createElement('div');
      ph.className = 'placeholder-label';
      ph.textContent = alt ? alt.toUpperCase() : 'YOUR PHOTO HERE';
      wrap.appendChild(ph);
      wrap.style.position = 'relative';
      return wrap;
    }
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = alt || '';
    img.src = photoPath(filename);
    img.addEventListener('error', () => {
      img.remove();
      const ph = document.createElement('div');
      ph.className = 'placeholder-label';
      ph.textContent = 'YOUR PHOTO HERE';
      wrap.appendChild(ph);
    }, { once:true });
    wrap.appendChild(img);
    return wrap;
  }

  /* ==================================================
     SECTION 01 — INVITATION SEQUENCE
     ================================================== */
  function initInvitation(){
    const inv = $('#invitation');
    const lines = $$('.inv-sequence [data-seq]', inv);
    lines.forEach((el, i) => {
      setTimeout(() => el.classList.add('show'), reduceMotion ? 0 : 500 + i * 850);
    });
    $('#enterBtn').addEventListener('click', () => {
      inv.classList.add('is-leaving');
      document.body.classList.add('site-entered');
      $('#siteNav').classList.add('is-active');
      $('#progressRail').classList.add('is-active');
      setTimeout(() => { inv.style.display = 'none'; }, reduceMotion ? 0 : 1450);
    }, { once:true });
  }

  /* ==================================================
     NAV / CHAPTER PANEL / PROGRESS
     Chapters are numbered 02–25 via each section's
     data-num attribute (Chapter 01 is the Invitation,
     experienced before the main site begins).
     ================================================== */
  const TOTAL_CHAPTERS = 25;

  function initNav(){
    const sections = $$('main .section');
    const progFill = $('#navProgressBar');
    const progText = $('#navProgressText');
    const railFill = $('#railFill');
    const chapterList = $('#chapterList');

    sections.forEach((sec) => {
      const num = sec.dataset.num || '';
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + sec.id;
      const label = sec.dataset.chapter || sec.id;
      a.innerHTML = `<span class="num">${num}</span><span>${label}</span>`;
      li.appendChild(a);
      chapterList.appendChild(li);
    });

    $('#chapterToggle').addEventListener('click', () => $('#chapterPanel').classList.add('is-open'));
    $('#chapterClose').addEventListener('click', () => $('#chapterPanel').classList.remove('is-open'));
    $$('#chapterList a').forEach(a => a.addEventListener('click', () => $('#chapterPanel').classList.remove('is-open')));

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const num = parseInt(entry.target.dataset.num, 10) || 1;
          const pct = Math.round((num/TOTAL_CHAPTERS)*100);
          progFill.style.setProperty('--p', pct + '%');
          progText.textContent = String(num).padStart(2,'0') + ' / ' + String(TOTAL_CHAPTERS).padStart(2,'0');
          railFill.style.setProperty('--rp', pct + '%');
        }
      });
    }, { threshold: 0.5 });
    sections.forEach(s => io.observe(s));
  }

  /* ==================================================
     SCROLL REVEAL (generic)
     ================================================== */
  function initReveal(){
    if(reduceMotion){
      $$('.reveal').forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    $$('.reveal').forEach(el => io.observe(el));
  }

  /* ==================================================
     CHAPTER 03 — BEFORE I KNEW YOU (childhood/family/mum)
     ================================================== */
  function renderBefore(){
    const b = SHOURYA_DATA.before;
    $('#beforeIntro').innerHTML = b.intro;
    $('#beforeAfterChildhood').textContent = b.afterChildhood;
    $('#beforeFamilyHeading').textContent = b.familyHeading;
    $('#mumOpening').textContent = b.mumOpening;
    $('#mumBody').textContent = b.mumBody;
    $('#mumFinal').textContent = b.mumFinal;

    renderPhotoSequence('#mount-childhood', MEDIA.childhood, 'Childhood photo', '');
    renderChildhoodVideo();
    renderPhotoSequence('#mount-family', MEDIA.family, 'Family photo', 'family-grid');
    renderPhotoSequence('#mount-mum', MEDIA.mum, 'Photo with mum', 'mum-grid');
  }
  function renderChildhoodVideo(){
    const mount = $('#mount-childhood-video');
    if(!mount || !MEDIA.childhoodVideo) return;
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.className = 'childhood-video-el';
    const source = document.createElement('source');
    source.src = MEDIA.childhoodVideo;
    video.appendChild(source);
    video.addEventListener('error', () => mount.remove(), { once:true });
    mount.appendChild(video);
  }
  function renderPhotoSequence(mountSel, list, alt, extraClass){
    const mount = $(mountSel);
    if(!mount) return;
    if(extraClass) mount.classList.add(extraClass);
    list.forEach((path) => {
      const item = makePhoto(path, alt, 'seq-photo');
      item.addEventListener('click', () => openLightbox(path, alt, true));
      mount.appendChild(item);
    });
    const items = $$('.seq-photo', mount);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if(entry.isIntersecting){
          setTimeout(()=> entry.target.classList.add('on'), reduceMotion?0:i*180);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    items.forEach(it => io.observe(it));
  }

  /* ==================================================
     CHAPTER 04 — PROFILE TRAITS
     ================================================== */
  function renderTraits(){
    const mount = $('#mount-traits');
    SHOURYA_DATA.traits.forEach((t, i) => {
      const div = document.createElement('div');
      div.className = 'trait reveal';
      div.innerHTML = `<div class="trait-head"><span class="idx">${String(i+1).padStart(2,'0')}</span><span>${t.title}</span></div><div class="trait-desc">${t.desc}</div>`;
      mount.appendChild(div);
    });
    $('#profilePortrait').appendChild(makePhoto(SHOURYA_DATA.portraitPhoto, 'Portrait of Shourya'));
  }

  /* ==================================================
     CHAPTER 05 — WORD REVEAL
     ================================================== */
  function initWordReveal(){
    const stage = $('#wordStage');
    const words = SHOURYA_DATA.descriptorWords;
    words.forEach(w => {
      const span = document.createElement('span');
      span.textContent = w;
      stage.appendChild(span);
    });
    const spans = $$('span', stage);
    let i = 0;
    let started = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting && !started){
          started = true;
          const step = () => {
            if(i > 0) spans[i-1].classList.remove('on');
            if(i < spans.length){
              spans[i].classList.add('on');
              i++;
              setTimeout(step, reduceMotion ? 50 : 650);
            } else {
              $('#wordFinal').classList.add('on');
            }
          };
          step();
        }
      });
    }, { threshold: 0.6 });
    io.observe(stage);
  }

  /* ==================================================
     CHAPTER 06 — TIMELINE (Our Story)
     ================================================== */
  function renderTimeline(){
    const mount = $('#mount-timeline');
    SHOURYA_DATA.timeline.forEach((item) => {
      const el = document.createElement('div');
      el.className = 'timeline-item reveal';
      el.innerHTML = `
        <div class="timeline-label">${item.label}</div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-date">${item.date}</div>
        <div class="timeline-body"><div class="timeline-body-inner"><p>${item.text}</p></div></div>
      `;
      const body = $('.timeline-body-inner', el);
      if(item.photo) body.appendChild(makePhoto(item.photo, item.title));
      el.addEventListener('click', () => el.classList.toggle('is-open'));
      mount.appendChild(el);
    });
  }

  /* ==================================================
     CHAPTER 07 — MEMORY REEL (Greatest Hits)
     ================================================== */
  function renderReel(){
    const mount = $('#mount-reel');
    SHOURYA_DATA.memories.forEach((m) => {
      const el = document.createElement('div');
      el.className = 'reel-item reveal';
      const photoWrap = makePhoto(m.photo, m.title, 'reel-photo');
      const text = document.createElement('div');
      const metaLine = [m.date, m.place].filter(Boolean).join(' — ');
      text.innerHTML = `${metaLine ? `<div class="reel-meta">${metaLine}</div>` : ''}<div class="reel-title">${m.title}</div><div class="reel-desc">${m.desc}</div>`;
      el.appendChild(photoWrap);
      el.appendChild(text);
      photoWrap.style.cursor = 'zoom-in';
      photoWrap.addEventListener('click', () => openLightbox(m.photo, m.title));
      mount.appendChild(el);
    });
  }

  /* ==================================================
     CHAPTER 08 — INSIDE JOKES
     ================================================== */
  function renderJokes(){
    const mount = $('#mount-jokes');
    SHOURYA_DATA.insideJokes.forEach((j) => {
      const card = document.createElement('div');
      card.className = 'joke-card reveal';
      card.innerHTML = `<div class="joke-prompt">${j.prompt}</div><div class="joke-reveal">${j.reveal}</div><div class="joke-tag">${j.tag}</div>`;
      card.addEventListener('click', () => card.classList.toggle('is-open'));
      mount.appendChild(card);
    });
  }

  /* ==================================================
     CHAPTER 09 — STARTER PACK
     ================================================== */
  function renderStarterPack(){
    const mount = $('#mount-starterpack');
    SHOURYA_DATA.starterPack.forEach((item) => {
      const tile = document.createElement('div');
      tile.className = 'mood-tile reveal';
      tile.innerHTML = `<div class="mood-cat">${item.cat}</div><div class="mood-val">${item.val}</div>`;
      mount.appendChild(tile);
    });
  }

  /* ==================================================
     CHAPTER 10 — DAY IN LIFE
     ================================================== */
  function renderDay(){
    const mount = $('#mount-day');
    SHOURYA_DATA.dayInLife.forEach((d) => {
      const row = document.createElement('div');
      row.className = 'day-item reveal';
      row.innerHTML = `<div class="day-time">${d.time}</div><div class="day-text">${d.text}</div>`;
      mount.appendChild(row);
    });
    $('#dayOutro').textContent = SHOURYA_DATA.dayInLifeOutro;
  }

  /* ==================================================
     CHAPTER 11 — LITTLE THINGS
     ================================================== */
  function renderLittleThings(){
    const mount = $('#mount-littlethings');
    SHOURYA_DATA.littleThings.forEach((t) => {
      const p = document.createElement('div');
      p.className = 'quiet-item reveal';
      p.textContent = t;
      mount.appendChild(p);
    });
  }

  /* ==================================================
     CHAPTER 12 — CONFESSIONS
     ================================================== */
  function renderConfessions(){
    const mount = $('#mount-confessions');
    SHOURYA_DATA.confessions.forEach((c) => {
      const note = document.createElement('div');
      note.className = 'confession-note reveal';
      note.textContent = c;
      mount.appendChild(note);
    });
  }

  /* ==================================================
     CHAPTER 13 — 25 THINGS
     ================================================== */
  function renderTwentyFive(){
    const mount = $('#mount-25grid');
    const detail = $('#thing-detail');
    SHOURYA_DATA.twentyFiveThings.slice(0,25).forEach((reason, i) => {
      const num = document.createElement('div');
      num.className = 'thing-num';
      num.textContent = String(i+1).padStart(2,'0');
      num.tabIndex = 0;
      num.setAttribute('role','button');
      const openIt = () => {
        $$('.thing-num', mount).forEach(n => n.classList.remove('is-open'));
        num.classList.add('is-open');
        detail.textContent = reason;
        if(i === 24){
          setTimeout(() => {
            detail.innerHTML = reason + '<br><br><span style="color:var(--gold)">25 is not enough. I could keep going.</span>';
          }, 900);
        }
      };
      num.addEventListener('click', openIt);
      num.addEventListener('keypress', (e) => { if(e.key === 'Enter') openIt(); });
      mount.appendChild(num);
    });
  }

  /* ==================================================
     CHAPTER 14 — GIFT WORDS
     ================================================== */
  function initGiftWords(){
    const mount = $('#mount-giftwords');
    SHOURYA_DATA.gifts.forEach(g => {
      const span = document.createElement('span');
      span.className = 'gift-word';
      span.textContent = g;
      mount.appendChild(span);
    });
    const spans = $$('.gift-word', mount);
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          spans.forEach((s,i) => setTimeout(()=>s.classList.add('on'), reduceMotion?0:i*180));
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(mount);
  }

  /* ==================================================
     CHAPTER 15 — DISTANCE COUNTERS + NOTES
     ================================================== */
  function renderDistance(){
    const mount = $('#mount-counters');
    const d = SHOURYA_DATA.distance;
    const entries = [
      ['Miles Apart', d.milesApart],
      ['Calls', d.calls],
      ['Video Calls', d.videoCalls],
      ['Timezones Survived', d.timezonesSurvived],
      ['Memories Made', d.memoriesMade],
      ['"I Miss You" Count', d.iMissYouCount],
    ];
    entries.forEach(([label, val]) => {
      const c = document.createElement('div');
      c.className = 'counter reveal';
      c.innerHTML = `<div class="counter-num" data-target="${val}">0</div><div class="counter-label">${label}</div>`;
      mount.appendChild(c);
    });
    const nums = $$('.counter-num', mount);
    const io = new IntersectionObserver((entries2) => {
      entries2.forEach(entry => {
        if(entry.isIntersecting){
          animateCount(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    nums.forEach(n => io.observe(n));

    const notesMount = $('#mount-distancenotes');
    SHOURYA_DATA.distanceNotes.forEach(n => {
      const chip = document.createElement('div');
      chip.className = 'distance-note reveal';
      chip.textContent = n;
      notesMount.appendChild(chip);
    });
  }
  function animateCount(el){
    const target = parseInt(el.dataset.target, 10) || 0;
    if(reduceMotion){ el.textContent = target.toLocaleString(); return; }
    const dur = 1400;
    const start = performance.now();
    function tick(now){
      const p = Math.min(1, (now - start)/dur);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if(p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ==================================================
     CHAPTER 16 — DIFFERENT CITIES. SAME US.
     ================================================== */
  function renderLessons(){
    const mount = $('#mount-lessons');
    SHOURYA_DATA.distanceLessons.forEach(l => {
      const p = document.createElement('div');
      p.className = 'taught-item reveal';
      p.textContent = l;
      mount.appendChild(p);
    });
  }

  /* ==================================================
     CHAPTER 17 — THE KISS JAR
     One kiss for every calendar day apart since
     KISS_JAR_START_DATE, minus every day actually spent
     together (TOGETHER_PERIODS, inclusive, defined at the
     top of this file). Recalculates live off real dates —
     nothing here is hardcoded.
     ================================================== */
  function parseISODate(str){
    const parts = String(str||'').split('-').map(Number);
    if(parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(Date.UTC(parts[0], parts[1]-1, parts[2]));
  }
  function daysBetweenInclusive(a, b){
    return Math.round((b.getTime() - a.getTime()) / 86400000) + 1;
  }
  function computeKissJar(){
    const start = parseISODate(KISS_JAR_START_DATE);
    const now = new Date();
    const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    if(!start || today < start) return { kisses: 0, together: 0 };

    const totalDays = daysBetweenInclusive(start, today);

    let togetherDays = 0;
    (Array.isArray(TOGETHER_PERIODS) ? TOGETHER_PERIODS : []).forEach(period => {
      const pStart = parseISODate(period.start);
      let pEnd = parseISODate(period.end);
      if(!pStart || !pEnd) return;
      if(pStart > today) return;              // hasn't happened yet — don't subtract it early
      if(pEnd > today) pEnd = today;           // clip an in-progress period to today
      if(pEnd < start) return;                 // fully before the jar began
      const clippedStart = pStart < start ? start : pStart;
      togetherDays += daysBetweenInclusive(clippedStart, pEnd);
    });

    const kisses = Math.max(0, totalDays - togetherDays);
    return { kisses, together: togetherDays };
  }

  function getCaughtCount(){
    try {
      const v = window.localStorage.getItem('kissJarCaught');
      const n = v ? parseInt(v, 10) : 0;
      return isNaN(n) ? 0 : n;
    } catch(e){ return 0; }
  }
  function setCaughtCount(n){
    try { window.localStorage.setItem('kissJarCaught', String(n)); } catch(e){ /* storage unavailable — carry on */ }
  }

  function renderKissMarks(mount){
    if(!mount) return;
    const COUNT = 22;
    const tones = ['var(--wine-soft)', 'var(--wine)', 'var(--gold-soft)'];
    for(let i = 0; i < COUNT; i++){
      const mark = document.createElement('div');
      mark.className = 'kiss-mark';
      const left = 8 + Math.random() * 84;
      const top = 20 + Math.random() * 74;
      const rot = -30 + Math.random() * 60;
      const scale = 0.6 + Math.random() * 0.7;
      const tone = tones[i % tones.length];
      mark.style.left = left + '%';
      mark.style.top = top + '%';
      mark.style.transform = `translate(-50%,-50%) rotate(${rot}deg) scale(${scale})`;
      mark.style.color = tone;
      mark.style.opacity = String(0.35 + Math.random() * 0.4);
      mark.innerHTML = KISS_MARK_SVG;
      mount.appendChild(mark);
    }
  }

  function spawnFloatingKiss(container){
    if(!container) return;
    const el = document.createElement('div');
    el.className = 'kiss-float-mark';
    el.textContent = Math.random() > 0.5 ? '\u2764\uFE0F' : '\uD83D\uDC8B';
    el.style.left = (38 + Math.random() * 24) + '%';
    container.appendChild(el);
    const remove = () => el.remove();
    el.addEventListener('animationend', remove, { once:true });
    setTimeout(remove, 2200);
  }

  function renderKissJar(){
    const numEl = $('#kissCountNum');
    if(!numEl) return; // chapter not present — fail gracefully

    const { kisses, together } = computeKissJar();

    numEl.dataset.target = String(kisses);
    const numIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          animateCount(numEl);
          numIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    numIo.observe(numEl);

    const togetherLine = $('#kissTogetherLine');
    if(togetherLine) togetherLine.textContent = `${together} day${together === 1 ? '' : 's'} were different.`;
    const detailTogether = $('#kissDetailTogether');
    if(detailTogether) detailTogether.textContent = String(together);
    const detailApart = $('#kissDetailApart');
    if(detailApart) detailApart.textContent = String(kisses);

    const marksMount = $('#kissJarMarks');
    renderKissMarks(marksMount);

    const jar = $('#kissJar');
    const floatMount = $('#kissJarFloat');
    const caughtLine = $('#kissCaughtLine');
    const messages = (SHOURYA_DATA.kissJar && SHOURYA_DATA.kissJar.tapMessages) || [];
    let caught = getCaughtCount();
    const updateCaughtLine = () => {
      if(caughtLine) caughtLine.textContent = caught > 0 ? `Kisses caught: ${caught}` : '';
    };
    updateCaughtLine();

    if(jar){
      jar.addEventListener('click', () => {
        spawnFloatingKiss(floatMount);
        jar.classList.add('is-glowing');
        setTimeout(() => jar.classList.remove('is-glowing'), 650);
        if(messages.length){
          const msg = messages[Math.floor(Math.random() * messages.length)];
          showEggToast(msg);
        }
        if('vibrate' in navigator){
          try { navigator.vibrate(12); } catch(e){ /* ignore */ }
        }
        caught++;
        setCaughtCount(caught);
        updateCaughtLine();
      });
    }

    const closingEl = $('#kissJarClosing');
    if(closingEl && SHOURYA_DATA.kissJar && SHOURYA_DATA.kissJar.closingMessage){
      closingEl.innerHTML = SHOURYA_DATA.kissJar.closingMessage.split('\n').map(l => `<span>${l}</span>`).join('<br>');
    }

    const secret = $('#kissSecret');
    const secretReveal = $('#kissSecretReveal');
    if(secret && secretReveal && SHOURYA_DATA.kissJar){
      let revealed = false;
      const triggerSecret = () => {
        if(revealed) return;
        revealed = true;
        secretReveal.textContent = SHOURYA_DATA.kissJar.secretReveal || '';
        secretReveal.classList.add('show');
      };
      secret.addEventListener('click', triggerSecret);
      secret.addEventListener('keypress', (e) => { if(e.key === 'Enter') triggerSecret(); });
    }
  }

  /* ==================================================
     CHAPTER 18 — FREEZE FRAME
     ================================================== */
  function renderFreeze(){
    const wrap = $('#freezePhoto');
    wrap.appendChild(makePhoto(SHOURYA_DATA.freezeFrame.photo, 'The frozen moment'));
    $('#freezeStory').textContent = SHOURYA_DATA.freezeFrame.story;
  }

  /* ==================================================
     CHAPTER 19 — FUTURE CARDS
     ================================================== */
  function renderFuture(){
    const mount = $('#mount-future');
    SHOURYA_DATA.futurePlans.forEach(f => {
      const c = document.createElement('div');
      c.className = 'future-card reveal';
      c.innerHTML = `<div class="future-title">${f.title}</div><div class="future-desc">${f.desc}</div>`;
      mount.appendChild(c);
    });
  }

  /* ==================================================
     CHAPTER 20 — BUCKET LIST
     ================================================== */
  function renderBucket(){
    const mount = $('#mount-bucket');
    SHOURYA_DATA.bucketList.forEach(b => {
      const row = document.createElement('div');
      row.className = 'bucket-item reveal' + (b.checked ? ' checked' : '');
      row.innerHTML = `<div class="bucket-box"></div><div class="bucket-text">${b.text}</div>`;
      row.addEventListener('click', () => row.classList.toggle('checked'));
      mount.appendChild(row);
    });
  }

  /* ==================================================
     CHAPTER 21 — ARCHIVE
     ================================================== */
  function renderArchive(){
    const mount = $('#mount-archive');
    SHOURYA_DATA.archive.forEach(a => {
      const folder = document.createElement('div');
      folder.className = 'archive-folder reveal';
      folder.innerHTML = `<div class="archive-icon">${a.tag}</div><div class="archive-name">${a.name}</div><div class="archive-count">${a.items.length} item${a.items.length===1?'':'s'}</div>`;
      folder.addEventListener('click', () => openArchiveModal(a));
      mount.appendChild(folder);
    });
  }
  function openArchiveModal(folder){
    const lb = $('#lightbox');
    const content = $('#lightboxContent');
    content.innerHTML = '';
    const fig = document.createElement('div');
    fig.style.maxWidth = '520px';
    fig.style.textAlign = 'left';
    fig.style.color = 'var(--ivory)';
    fig.innerHTML = `<h3 style="font-family:var(--font-display);font-size:1.6rem;margin-bottom:1rem;">${folder.name}</h3>`;
    folder.items.forEach(it => {
      const p = document.createElement('p');
      p.style.fontFamily = 'var(--font-display)';
      p.style.fontStyle = 'italic';
      p.style.margin = '.7rem 0';
      p.style.color = 'var(--ivory-dim)';
      p.textContent = it;
      fig.appendChild(p);
    });
    content.appendChild(fig);
    lb.classList.add('is-open');
  }

  /* ==================================================
     CHAPTER 22 — WISHES + MUM BLESSING
     ================================================== */
  function renderWishes(){
    const mount = $('#mount-wishes');
    SHOURYA_DATA.wishes.forEach(w => {
      const p = document.createElement('div');
      p.className = 'wish-item reveal';
      p.textContent = w;
      mount.appendChild(p);
    });
    const blessingMount = $('#mount-mumblessing');
    SHOURYA_DATA.mumBlessing.forEach(l => {
      const p = document.createElement('p');
      p.className = 'reveal';
      p.textContent = l;
      blessingMount.appendChild(p);
    });
  }

  /* ==================================================
     CHAPTER 23 — LOOK BACK
     ================================================== */
  function renderLookback(){
    const mount = $('#mount-lookback');
    SHOURYA_DATA.lookBackLines.forEach(l => {
      const p = document.createElement('div');
      p.className = 'lookback-item reveal';
      p.textContent = l;
      mount.appendChild(p);
    });
    $('#lookbackFinal').textContent = SHOURYA_DATA.lookBackFinal;
  }

  /* ==================================================
     CHAPTER 24 — VAULT
     ================================================== */
  function initVault(){
    $('#vaultHintText').textContent = SHOURYA_DATA.vaultHint;
    const form = $('#vaultForm');
    const input = $('#vaultInput');
    const err = $('#vaultError');
    const content = $('#vaultContent');
    const mount = $('#mount-vault');

    SHOURYA_DATA.vaultContent.forEach(v => {
      const item = document.createElement('div');
      item.className = 'vault-item';
      const h4 = document.createElement('h4');
      h4.textContent = v.label;
      item.appendChild(h4);
      if(v.text){
        v.text.split('\n\n').forEach(para => {
          const p = document.createElement('p');
          p.textContent = para;
          item.appendChild(p);
        });
      }
      if(v.url){
        const p = document.createElement('p');
        const a = document.createElement('a');
        a.href = v.url; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = 'Open surprise \u2192';
        p.appendChild(a);
        item.appendChild(p);
      }
      if(v.videoUrl){
        const video = document.createElement('video');
        video.controls = true;
        video.style.cssText = 'width:100%;border-radius:2px;margin-top:.6rem;';
        const source = document.createElement('source');
        source.src = v.videoUrl;
        video.appendChild(source);
        item.appendChild(video);
      }
      if(v.audioUrl){
        const audio = document.createElement('audio');
        audio.controls = true;
        audio.style.cssText = 'width:100%;margin-top:.6rem;';
        const source = document.createElement('source');
        source.src = v.audioUrl;
        audio.appendChild(source);
        item.appendChild(audio);
      }
      if(v.photo){
        const p = makePhoto(v.photo, v.caption || v.label);
        p.style.marginTop = '.8rem';
        p.style.borderRadius = '2px';
        p.style.overflow = 'hidden';
        item.appendChild(p);
        if(v.caption){
          const cap = document.createElement('p');
          cap.style.marginTop = '.5rem';
          cap.style.fontSize = '.8rem';
          cap.textContent = v.caption;
          item.appendChild(cap);
        }
      }
      mount.appendChild(item);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (input.value || '').trim().toLowerCase();
      if(val === SHOURYA_DATA.vaultPassword.toLowerCase()){
        content.classList.add('is-open');
        err.textContent = '';
        form.style.display = 'none';
        $('.vault-lock').style.display = 'none';
        $('#vaultHint').style.display = 'none';
      } else {
        err.textContent = "That's not quite it. Try again.";
        input.value = '';
        input.focus();
      }
    });
  }

  /* ==================================================
     CHAPTER 25 — THE LETTER + CLOSING SEQUENCE
     The letter and the final scene live in one chapter,
     as one continuous scroll — the letter reveals first,
     then fades toward the closing lines beneath it.
     ================================================== */
  function renderLetter(){
    const mount = $('#mount-letter');
    SHOURYA_DATA.letter.paragraphs.forEach(p => {
      const el = document.createElement('p');
      el.textContent = p;
      mount.appendChild(el);
    });

    const paras = $$('p', mount);
    if(reduceMotion){ paras.forEach(p=>p.classList.add('on')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('on'); });
    }, { threshold: 0.5 });
    paras.forEach(p => io.observe(p));
  }

  function initFinale(){
    const finale = $('#letterFinale');
    const lines = $$('[data-fseq]', finale);
    let triggered = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting && !triggered){
          triggered = true;
          lines.forEach((el,i) => setTimeout(()=>el.classList.add('show'), reduceMotion?0:i*900));
          setTimeout(()=> $('#finaleHint').classList.add('show'), reduceMotion?0:lines.length*900 + 800);
        }
      });
    }, { threshold: 0.5 });
    io.observe(finale);
  }

  /* ==================================================
     LIGHTBOX (used by reel / sequence photos)
     ================================================== */
  function openLightbox(filename, caption, isRawPath){
    if(!filename) return;
    const lb = $('#lightbox');
    const content = $('#lightboxContent');
    content.innerHTML = '';
    const figure = document.createElement('figure');
    const img = document.createElement('img');
    img.src = isRawPath ? filename : photoPath(filename);
    img.alt = caption || '';
    img.addEventListener('error', () => { img.remove(); });
    figure.appendChild(img);
    if(caption){
      const cap = document.createElement('figcaption');
      cap.textContent = caption;
      figure.appendChild(cap);
    }
    content.appendChild(figure);
    lb.classList.add('is-open');
  }
  function initLightbox(){
    $('#lightboxClose').addEventListener('click', () => $('#lightbox').classList.remove('is-open'));
    $('#lightbox').addEventListener('click', (e) => { if(e.target.id === 'lightbox') $('#lightbox').classList.remove('is-open'); });
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape') $('#lightbox').classList.remove('is-open'); });
  }

  /* ==================================================
     EASTER EGGS
     ================================================== */
  function showEggToast(msg){
    const toast = $('#eggToast');
    toast.innerHTML = msg.split('\n').map(l => `<div>${l}</div>`).join('');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4200);
  }
  function initEasterEggs(){
    const eggs = SHOURYA_DATA.easterEggs;

    // Egg 1: click name repeatedly
    let nameClicks = 0;
    $$('.js-name-egg').forEach(el => {
      el.addEventListener('click', () => {
        nameClicks++;
        if(nameClicks >= eggs.nameClicksNeeded){
          showEggToast(eggs.nameReveal);
          nameClicks = 0;
        }
      });
    });

    // Egg 2: hidden star
    $$('.hidden-star').forEach(star => {
      star.addEventListener('click', (e) => {
        e.stopPropagation();
        showEggToast(eggs.starReveal);
      });
    });

    // Egg 3: idle message
    let idleTimer;
    let idleShown = false;
    function resetIdle(){
      clearTimeout(idleTimer);
      if(idleShown) return;
      idleTimer = setTimeout(() => {
        idleShown = true;
        showEggToast(eggs.idleMessage1);
        setTimeout(() => showEggToast(eggs.idleMessage2), 2600);
      }, eggs.idleDelayMs);
    }
    ['mousemove','scroll','keydown','touchstart'].forEach(ev => document.addEventListener(ev, resetIdle, { passive:true }));
    resetIdle();

    // Egg 4: hidden 25
    $$('.hidden-25').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        showEggToast(eggs.hidden25Reveal);
      });
    });
  }

  /* ==================================================
     HAPPY 25 — render extra birthday note (Chapter 02)
     ================================================== */
  function renderHappyNote(){
    const mount = $('#happyNote');
    if(!mount) return;
    const lines = SHOURYA_DATA.happyBirthdayNote.split('\n\n');
    lines.forEach(l => {
      const p = document.createElement('p');
      p.className = 'reveal';
      p.textContent = l;
      mount.appendChild(p);
    });
  }

  /* ==================================================
     INIT
     ================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initInvitation();
    initNav();
    renderHappyNote();
    renderBefore();
    renderTraits();
    initWordReveal();
    renderTimeline();
    renderReel();
    renderJokes();
    renderStarterPack();
    renderDay();
    renderLittleThings();
    renderConfessions();
    renderTwentyFive();
    initGiftWords();
    renderDistance();
    renderLessons();
    renderKissJar();
    renderFreeze();
    renderFuture();
    renderBucket();
    renderArchive();
    renderWishes();
    renderLookback();
    initVault();
    renderLetter();
    initFinale();
    initLightbox();
    initEasterEggs();
    initReveal();

    // Chapter transition flash between sections (subtle letterbox pulse)
    if(!reduceMotion){
      let lastSection = null;
      const secs = $$('main .section');
      const io2 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if(entry.isIntersecting && entry.target !== lastSection){
            lastSection = entry.target;
            document.body.classList.add('chapter-transition');
            setTimeout(() => document.body.classList.remove('chapter-transition'), 500);
          }
        });
      }, { threshold: 0.6 });
      secs.forEach(s => io2.observe(s));
    }
  });

})();
