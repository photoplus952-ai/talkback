/**
 * Every text and position of the seven screens.
 *
 * Units: pixels of the 1920x1080 Figma frames (file "The Flying Idea —
 * Studio Frames", page "עמוד 3"). Text positions are the top-left of the
 * text box as in Figma; sizes and letter spacing are Figma's values.
 * To move or reword anything, change it here.
 */

export const FONTS = {
  display: "'Archivo Black Fixed', 'Archivo Black', 'Archivo', 'Arial Black', sans-serif",
  text: "'Google Sans', 'Rubik', system-ui, sans-serif",
  latin: "'Google Sans', 'Google Sans Flex', 'Rubik', sans-serif",
};

export const COLORS = {
  cobalt: '#0024AA',
  bright: '#0838DE',
  echo1: '#A3B5F3',
  echo2: '#C8D2F4',
  ink: '#4B4A4E',
  navy: '#070C82',
  num: '#545456',
};

const FULL = [0, 0, 1920, 1080];
const PORTRAIT = [0, 0, 1080, 1920];
/** place a group whose box starts at (bx, by) at (X, Y) in the portrait frame, scaled by k */
const P = (bx, by, X, Y, k) => [X - bx * k, Y - by * k, k];

/* ---------------------------------------------------------------- 01 */
export const WELCOME = {
  id: 'welcome', index: '01', label: 'YOU’RE WELCOME', bg: '#F1F1F7', ref: 'tools/ref/new-01.png',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    head: P(156, 236, 70, 330, 1.6), title: P(150, 341, 70, 540, 0.71),
    shades: P(1082, 313, 200, 930, 0.95), tag: P(150, 832, 70, 1440, 1.2),
  } } },
  crop: { desktop: FULL, mobile: [120, 240, 1790, 640] },
  badge: { x: 156, y: 236, size: 60, num: { x: 234, y: 248, size: 35 } },
  copy: {
    lines: ['שלום ואיזה כיף שבאתם!', 'כמה כותרות קצרות ואנחנו לגמרי שם.', 'מוכנים?'],
    left: 316, top: 238, size: 20, lh: 29, weight: 500, color: COLORS.bright,
  },
  title: [
    { text: 'You’re', x: 150, y: 288, size: 278, ls: -21 },
    { text: 'welcome', x: 189, y: 506, size: 278, ls: -14 },
  ],
  // the smile under the glasses (drawn as a line, so it can be "signed")
  // the smile: a crescent like the rotated ')' in Figma (filled shape)
  smile: { x: 1411, y: 640, w: 245, h: 174 },
  tagline: { text: 'IT ALL STARTS HERE', under: 2, x: 150, y: 832, size: 35, w: 640, line: { y: 875, h: 4 } },
  // the glasses at rest (centre, width) — see objects/glasses.js
  glasses: { x: 1494, y: 491, w: 824 },
};

/* ---------------------------------------------------------------- 02 */
export const PROCESS = {
  id: 'process', index: '02', label: 'THE PROCESS', bg: '#EEEEF8', ref: 'tools/ref/new-02.jpg',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    text: P(143, 370, 70, 250, 1.25), desk: P(931, 197, 42, 880, 1.15),
  } } },
  crop: { desktop: FULL, mobile: [120, 300, 1720, 720] },
  badge: { x: 147, y: 370, size: 41, num: { x: 200, y: 380, size: 24 } },
  copy: {
    lines: ['לתהליך נכון יש משקל חשוב.', 'להבין מה צריך ומה נכון לנו עסקית, ואיך אנחנו עובדים חכם.', 'חושבים את זה, בונים את זה, ומעצבים מוצר יפה. נכון.'],
    left: 146, top: 418, size: 20, lh: 29, weight: 500, color: COLORS.bright,
  },
  title: [
    { text: 'TO THE', x: 143, y: 511, size: 150, ls: -16 },
    { text: 'PROCESS', x: 146, y: 648, size: 149, ls: -7.4 },
  ],
  tagline: { text: 'FROM STRATEGY TO EXECUTION', x: 145, y: 814, size: 24, w: 560, line: { y: 850, h: 3 } },
  // desk photo layers: frame px = deskX + refX * deskScale (layers are in the old frame's px)
  desk: { x: 931, y: 197, scale: 0.919, refY0: 826 },
  swatchPivot: { x: 186, y: 1318 },
  // where the glasses lie on the desk (desk-layer px)
  glassesOnDesk: { x: 470, y: 1330, w: 230 },
};

/* ---------------------------------------------------------------- 03 */
export const RESULT = {
  id: 'result', index: '03', label: 'THE RESULT', bg: '#ECEDFA', ref: 'tools/ref/new-03.jpg',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    type: P(138, 284, 70, 200, 1.3), devices: P(835, 290, 78, 850, 1.3), copy: P(1533, 553, 624, 1690, 1.6),
  } } },
  crop: { desktop: FULL, mobile: [110, 270, 1700, 700] },
  badge: { x: 140, y: 206, size: 41, num: { x: 193, y: 214, size: 24 } },
  title: [
    { text: 'And the', x: 138, y: 284, size: 116, ls: -5.8, role: 'small' },
    { text: 'RESULT', x: 138, y: 388, size: 162, ls: -12, role: 'main' },
    { text: 'THE RESULT', x: 138, y: 527, size: 109, ls: -5.4, role: 'echo', color: COLORS.echo1 },
    { text: 'THE RESULT', x: 138, y: 618, size: 109, ls: -5.4, role: 'echo', color: COLORS.echo2 },
  ],
  copy: {
    lines: ['וכאן נכנס עיצוב טוב', 'כשזה קורה, התוצאה מדברת', 'לבד. אנחנו כאן כדי לתת לה', 'את השפה שלה.'],
    right: 1774, top: 553, size: 20, lh: 29, weight: 500, color: COLORS.bright,
  },
  // device photo layers: frame px = x + refX * scale
  devices: { x: 648, y: -260, scale: 0.848 },
};

/* ---------------------------------------------------------------- 04 */
export const WORKS = {
  id: 'works', index: '04', label: 'SELECTED WORKS', bg: '#EEEEF8',
  layouts: { mobile: { crop: PORTRAIT } },
  crop: { desktop: FULL },
  badge: { x: 138, y: 90, size: 41, num: { x: 191, y: 98, size: 24 } },
  tagline: 'SELECTED WORKS',
  // the selected projects: one screen each. `word` is the huge name behind the works.
  projects: [
    { word: 'FOREVER', name: 'FOREVER', cat: 'פרסומי מוצר', items: [
      { src: 'assets/works/w2.webp', ar: 0.707 },
      { src: 'assets/works/w3.webp', ar: 0.922 },
    ] },
    { word: 'CHUMI', name: 'CHUMI SHENELZON', cat: 'קליניקת שנלזון · מיתוג מחדש ומעטפת שפה', items: [
      { src: 'assets/works/w5.webp', ar: 1.335, cap: 'מיתוג' },
      { src: 'assets/works/w6.webp', ar: 1.5, cap: 'אתר' },
    ] },
    { word: 'KIRMORE', name: 'KIRMORE', cat: 'טעימה מקמפיין פרסום', items: [
      { src: 'assets/works/w4.webp', ar: 1 },
      { src: 'assets/works/w7.webp', ar: 1.5 },
    ] },
  ],
  // where the works stand (frame px): side by side on a computer, one under the other on phones
  stage: {
    desktop: { box: [300, 190, 1320, 700], name: { top: 250, size: 300 }, vertical: false },
    mobile: { box: [60, 540, 960, 960], name: { top: 300, size: 190 }, vertical: true },
  },
};

/* ---------------------------------------------------------------- 04b */
export const MORE = {
  id: 'more', index: '04', label: 'MORE WORKS', bg: '#EEEEF8',
  layouts: { mobile: { crop: PORTRAIT } },
  crop: { desktop: FULL },
  badge: { x: 138, y: 90, size: 41, num: { x: 191, y: 98, size: 24 } },
  tagline: 'MORE WORKS',
  word: 'MORE WORKS',
  // all the works, running in one strip (the selected ones too)
  items: [
    { src: 'assets/works/w5.webp', ar: 1.335, name: 'CHUMI SHENELZON', cat: 'מיתוג' },
    { src: 'assets/works/w2.webp', ar: 0.707, name: 'FOREVER', cat: 'פוסטר מוצר' },
    { src: 'assets/works/w7.webp', ar: 1.5, name: 'KIRMORE', cat: 'פלאייר' },
    { src: 'assets/works/v2.mp4', poster: 'assets/works/v2.jpg', ar: 1.778, name: 'שיחה', cat: 'לוגו מונפש' },
    { src: 'assets/works/w8.webp', ar: 1.106, name: 'ערוץ 14', cat: 'קורס עברית' },
    { src: 'assets/works/w1.webp', ar: 1, name: 'טוב לדעת', cat: 'קמפיין פרינט' },
    { src: 'assets/works/w6.webp', ar: 1.5, name: 'CHUMI SHENELZON', cat: 'אתר' },
    { src: 'assets/works/w3.webp', ar: 0.922, name: 'FOREVER', cat: 'פוסטר מוצר' },
    { src: 'assets/works/v1.mp4', poster: 'assets/works/v1.jpg', ar: 0.778, name: 'תנחתו', cat: 'סרטון פרסומי' },
    { src: 'assets/works/w4.webp', ar: 1, name: 'KIRMORE', cat: 'פלאייר' },
    { src: 'assets/works/w9.webp', ar: 0.592, name: 'ערוץ 14', cat: 'מוצרי קידום' },
  ],
  strip: {
    desktop: { top: 340, h: 420, word: [150, 800], size: 250 },
    mobile: { top: 600, h: 820, word: [300, 1460], size: 220 },
  },
};

/* ---------------------------------------------------------------- 05 */
export const CHANNEL = {
  id: 'channel', index: '05', label: 'CHANNEL 14', bg: '#0024AA',
  layouts: { mobile: { crop: PORTRAIT } },
  crop: { desktop: FULL },
  badge: { x: 138, y: 90, size: 41, num: { x: 191, y: 98, size: 24 } },
  tagline: 'ON AIR',
  // the channel's logo (top right) once the file is provided, e.g. 'assets/works/ch14-logo.png'
  logo: 'assets/scene/ch14-logo.png', badgeLogo: 'assets/scene/ch14-badge-white.png', badgeLogoColor: 'assets/scene/ch14-badge.png',
  word: 'CHANNEL 14',
  name: 'CHANNEL 14',
  cat: 'עכשיו 14 · גרפיקה לשידור ולמסכי האולפן',
  // the tab's own page (top-right tab on every screen)
  subtitle: 'גרפיקה למסכי האולפן, לשידור ולדיגיטל · עכשיו 14',
  // screen 05 shows these two large
  items: [
    { src: 'assets/works/ch14-screen-pilber.webp', ar: 1.443, cap: 'גרפיקה בשידור' },
    { src: 'assets/works/ch14-quote-trump.webp', ar: 1.713, cap: 'כרטיס ציטוט' },
  ],
  // the Channel 14 page: the studio as its opening picture, then every work
  hero: { src: 'assets/works/ch14-studio-wide.webp', ar: 1.777, cap: 'גרפיקה למסכי האולפן' },
  tv: 'assets/works/ch14-tv.webp',
  intro: 'גרפיקה שרצה כל יום על המסך: כרטיסי ציטוט, גרפיקה לשידור החי ותוכן למסכי האולפן של עכשיו 14.',
  all: [
    { src: 'assets/works/ch14-screen-pilber.webp', ar: 1.443, cap: 'גרפיקה בשידור' },
    { src: 'assets/works/ch14-studio-onefamily.webp', ar: 0.563, cap: 'גרפיקה למסכי האולפן · OneFamily' },
    { src: 'assets/works/ch14-screen-elections.webp', ar: 1.778, cap: 'גרפיקה בשידור · בחירות' },
    { src: 'assets/works/ch14-quote-trump.webp', ar: 1.713, cap: 'כרטיס ציטוט' },
    { src: 'assets/works/ch14-quote-ashkenazi.webp', ar: 0.799, cap: 'כרטיס ציטוט' },
    { src: 'assets/works/ch14-quote-barrot.webp', ar: 1.778, cap: 'כרטיס ציטוט' },
    { src: 'assets/works/ch14-quote-bengurion.webp', ar: 1.775, cap: 'כרטיס ציטוט' },
    { src: 'assets/works/w8.webp', ar: 1.106, cap: 'קורס עברית' },
    { src: 'assets/works/w9.webp', ar: 0.592, cap: 'מוצרי קידום' },
  ],

  stage: {
    desktop: { box: [440, 350, 1040, 520], name: { top: 150, size: 210 }, vertical: false },
    mobile: { box: [60, 540, 960, 960], name: { top: 300, size: 150 }, vertical: true },
  },
};

/* ---------------------------------------------------------------- 06 */
export const SKILLS = {
  id: 'skills', index: '06', label: 'WHAT WE DO', bg: '#EEEEF8',
  layouts: { mobile: { crop: PORTRAIT } },
  crop: { desktop: FULL },
  badge: { x: 138, y: 90, size: 41, num: { x: 191, y: 98, size: 24 } },
  tagline: 'WHAT WE DO',
  tools: { groups: [
    { label: 'DESIGN TOOLS', tags: ['Figma', 'Photoshop', 'Illustrator', 'Premiere', 'After Effects'] },
    { label: 'AI TOOLS', tags: ['Claude Code', 'ChatGPT', 'ועוד'] },
  ] },
  // left: the heading with its echo lines; right: the six fields in a 2 x 3 grid (frame px)
  title: { word1: 'what', word2: 'WE DO' },
  layout: {
    desktop: { head: [138, 190], grid: [860, 190, 922, 2], cellH: 262, tools: [138, 820, 600], mouse: [455, 150, 330] },
    mobile: { head: [60, 160], grid: [60, 690, 960, 1], cellH: 168, tools: [60, 1720, 960], mouse: [600, 110, 330] },
  },
  items: [
    { en: 'BRANDING', he: 'מיתוג וקריאייטיב', line: 'זהות חזותית שזוכרים, מהרעיון ועד השפה המלאה.', chips: ['לוגו', 'זהות חזותית', 'ארט', 'קריאייטיב'] },
    { en: 'DIGITAL', he: 'אתרים ו־UX/UI', line: 'אתרים ואפליקציות שנוח ונעים להשתמש בהם.', chips: ['אפיון', 'UX/UI', 'עיצוב אתרים', 'בניית אתרים', 'שפה דיגיטלית לסושיאל ורשתות', 'ייעול תהליכי עבודה ב־AI'] },
    { en: 'BROADCAST', he: 'עיצוב לשידור', line: 'כל מה שרואים על המסך ובאולפן.', chips: ['מסכי שידור', 'סטים לאולפן', 'הפקות שפה ויזואלית לאולפן', 'פתיחים'] },
    { en: 'MOTION', he: 'וידאו, אנימציה וצילום', line: 'תוכן שזז ומספר סיפור.', chips: ['סרטונים', 'לוגו מונפש', 'צילומי תדמית', 'סושיאל'] },
    { en: 'MARKETING', he: 'אסטרטגיה וקופי', line: 'קמפיינים ומילים שמביאים לקוחות.', chips: ['אסטרטגיות שיווק', 'בניית פתרונות למוצר', 'שיווק ומכירות', 'קופי'] },
    { en: 'PRINT', he: 'פרינט ודפוס', line: 'מודפס, מדויק ומוכן לדפוס.', chips: ['פלאיירים', 'פוסטרים', 'הכנה לדפוס']},
  ],
};

/* ---------------------------------------------------------------- 07 */
export const CONTACT = {
  id: 'contact', index: '07', label: 'LET’S TALK', bg: '#EEEEF8',
  layouts: { mobile: { crop: PORTRAIT } },
  crop: { desktop: FULL },
  badge: { x: 138, y: 90, size: 41, num: { x: 191, y: 98, size: 24 } },
  tagline: 'GET IN TOUCH',
  // top: the title (pale, a cobalt "spotlight" follows the pointer) and the handset;
  // middle: three magnetic buttons; bottom: a cobalt band with the form in one row
  layout: {
    desktop: { title: [0, 160, 1920, 250], phone: [1530, 90, 230], tiles: [138, 470, 1644, 230, 1], band: 770, form: [138, 840, 1644] },
    mobile: { title: [60, 170, 960, 230], phone: [760, 130, 250], tiles: [60, 640, 960, 190, 0], band: 1300, form: [60, 1370, 960] },
  },
  intro: 'השאירו פרטים ונחזור אליכם עוד היום',
  // placeholders until the real details are provided; a click copies the value
  details: [
    { key: 'WHATSAPP', value: '055-663-8335', he: 'שלחו הודעה' },
    { key: 'EMAIL', value: 'nechama952@gmail.com', he: 'כתבו מייל' },
    { key: 'INSTAGRAM', value: 'n.desighn.app', he: 'עקבו' },
  ],
  form: {
    fields: [
      { id: 'name', label: 'שם', type: 'text', autocomplete: 'name' },
      { id: 'reach', label: 'טלפון או אימייל', type: 'text', autocomplete: 'email' },
      { id: 'msg', label: 'על מה נדבר?', type: 'text', autocomplete: 'off' },
    ],
    send: 'שליחה',
    sent: 'תודה! נחזור אליכם בקרוב.',
  },
};
export const SCENES = [WELCOME, PROCESS, RESULT, WORKS, CHANNEL, SKILLS, CONTACT]; // nav order (MORE belongs to 04)

/**
 * Scroll script: one master timeline, 0..100, scrubbed by scroll.
 * rest = the moment each screen is shown exactly as designed.
 */
export const TIMING = {
  total: 136,
  scrollLength: 15, // viewport heights
  t12: [4, 17],
  process: { build: [8, 20], rest: 23 },
  t23: [27, 36],
  result: { build: [33, 45], rest: 47 },
  t34: [50, 57],
  works: { build: [55, 61], rest: 62 },
  t4m: [65, 70],
  more: { build: [68, 73], rest: 76 }, // a long, calm stop: the gallery is used here
  t4c: [85, 91],
  channel: { build: [88, 97], rest: 99 },
  tcs: [102, 107],
  skills: { build: [105, 110], rest: 111 },
  tsc: [114, 119],
  contact: { build: [116, 125], rest: 127 },
};

export const ANCHORS = [0, TIMING.process.rest, TIMING.result.rest, TIMING.works.rest, TIMING.channel.rest, TIMING.skills.rest, TIMING.contact.rest];
// stretches where the scroll moves content (gallery, cards): no snapping inside
// extra resting moments for the soft lock (not in the nav)
export const SNAPS = [TIMING.more.rest];
export const FREE = [];
