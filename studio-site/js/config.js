/**
 * Every text and position of the five screens.
 *
 * Units: pixels of the 1920x1080 Figma frames (file "The Flying Idea —
 * Studio Frames", page "עמוד 3"). Text positions are the top-left of the
 * text box as in Figma; sizes and letter spacing are Figma's values.
 * To move or reword anything, change it here.
 */

export const FONTS = {
  display: "'Archivo Black', 'Archivo', 'Arial Black', sans-serif",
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
    head: P(185, 271, 70, 330, 1.6), title: P(150, 341, 70, 540, 0.71),
    shades: P(1082, 313, 200, 930, 0.95), tag: P(199, 795, 90, 1480, 0.85),
  } } },
  crop: { desktop: FULL, mobile: [120, 240, 1790, 640] },
  badge: { x: 156, y: 271, size: 60, num: { x: 234, y: 283, size: 35 } },
  copy: {
    lines: ['שלום ואיזה כיף שבאתם!', 'קצת בלה בלה בלה כמיטב המסורת', 'ועוד רגע אתם בפורטפוליו'],
    left: 395, top: 286, size: 20, lh: 25, weight: 500, color: COLORS.bright,
  },
  title: [
    { text: 'You’re', x: 150, y: 288, size: 278, ls: -21 },
    { text: 'welcome', x: 189, y: 506, size: 278, ls: -14 },
  ],
  // the smile under the glasses (drawn as a line, so it can be "signed")
  // the smile: a crescent like the rotated ')' in Figma (filled shape)
  smile: { x: 1411, y: 640, w: 245, h: 174 },
  tagline: { text: 'IT ALL STARTS HERE', under: 2, x: 150, y: 795, size: 35, w: 940, line: { y: 838, h: 4 } },
  // the glasses at rest (centre, width) — see objects/glasses.js
  glasses: { x: 1494, y: 491, w: 824 },
};

/* ---------------------------------------------------------------- 02 */
export const PROCESS = {
  id: 'process', index: '02', label: 'THE PROCESS', bg: '#EEEEF8', ref: 'tools/ref/new-02.jpg',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    text: P(143, 333, 70, 180, 1.25), desk: P(931, 197, 42, 880, 1.15),
  } } },
  crop: { desktop: FULL, mobile: [120, 300, 1720, 720] },
  badge: { x: 147, y: 333, size: 41, num: { x: 200, y: 343, size: 24 } },
  copy: {
    lines: ['לפני שמתחילים, לתהליך נכון יש משקל חשוב.', 'להבין מה צריך ומה נכון לנו עסקית, ואיך אנחנו עובדים חכם.', 'חושבים את זה, בונים את זה, ומעצבים מוצר יפה. נכון.'],
    left: 146, top: 432, size: 20, lh: 24, weight: 500, color: COLORS.bright,
  },
  title: [
    { text: 'TO THE', x: 143, y: 511, size: 150, ls: -16 },
    { text: 'PROCESS', x: 146, y: 648, size: 149, ls: -7.4 },
  ],
  tagline: { text: 'FROM STRATEGY TO EXECUTION', x: 145, y: 790, size: 24, w: 734, line: { y: 826, h: 3 } },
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
    right: 1774, top: 553, size: 20, lh: 25, weight: 500, color: COLORS.bright,
  },
  // device photo layers: frame px = x + refX * scale
  devices: { x: 648, y: -260, scale: 0.848 },
  hinge: { x0: 300, y0: 1127, x1: 840, y1: 1083 },
  phonePivot: { x: 860, y: 1160 },
};

/* ---------------------------------------------------------------- 04 */
export const WORKS = {
  id: 'works', index: '04', label: 'READY TO SEE?', bg: '#EEEEF8',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    head: P(134, 90, 70, 110, 1.35), copy: P(1100, 150, 120, 590, 1.25),
  } } },
  crop: { desktop: FULL, mobile: [60, 100, 1800, 950] },
  badge: { x: 138, y: 90, size: 41, num: { x: 191, y: 98, size: 24 } },
  title: [
    { text: 'ready', x: 138, y: 130, size: 116, ls: -5.8 },
    { text: 'TO SEE?', x: 134, y: 232, size: 162, ls: -8 },
  ],
  tagline: { text: 'SELECTED WORKS', x: 1100, y: 150, size: 24, ls: 15.9, line: { y: 188, h: 3 } },
  copy: {
    lines: ['כמה מהעבודות שאנחנו גאים בהן.', 'לחצו על עבודה כדי לראות אותה בגדול.'],
    right: 1760, top: 220, size: 22, lh: 30, weight: 500, color: COLORS.bright,
  },
  // the wall: every work whole, at its own proportions (ar = width / height)
  wall: { desktop: { x: 120, y: 430, w: 1680, h: 600, rows: [6, 5] }, mobile: { x: 50, y: 760, w: 980, h: 1100, rows: [3, 3, 2, 3] } },
  // the gallery: name / category show on hover and in the large view
  items: [
    { src: 'assets/works/w1.webp', name: 'טוב לדעת', cat: 'קמפיין פרינט', ar: 1 },
    { src: 'assets/works/w2.webp', name: 'FOREVER', cat: 'פוסטר מוצר', ar: 0.707 },
    { src: 'assets/works/v1.mp4', poster: 'assets/works/v1.jpg', name: 'תנחתו', cat: 'סרטון פרסומי', ar: 0.778 },
    { src: 'assets/works/w3.webp', name: 'FOREVER', cat: 'פוסטר מוצר', ar: 0.922 },
    { src: 'assets/works/w4.webp', name: 'KIRMORE', cat: 'פלאייר', ar: 1 },
    { src: 'assets/works/w5.webp', name: 'CHUMI SHENELZON', cat: 'מיתוג', ar: 1.335 },
    { src: 'assets/works/v2.mp4', poster: 'assets/works/v2.jpg', name: 'שיחה', cat: 'לוגו מונפש', ar: 1.778 },
    { src: 'assets/works/w6.webp', name: 'CHUMI SHENELZON', cat: 'אתר', ar: 1.5 },
    { src: 'assets/works/w7.webp', name: 'KIRMORE', cat: 'פלאייר', ar: 1.5 },
    { src: 'assets/works/w8.webp', name: 'ערוץ 14', cat: 'קורס עברית', ar: 1.106 },
    { src: 'assets/works/w9.webp', name: 'ערוץ 14', cat: 'מוצרי קידום', ar: 0.592 },
  ],
};

/* ---------------------------------------------------------------- 05 */
export const CONTACT = {
  id: 'contact', index: '05', label: 'SO LET’S TALK', bg: '#F1F1F7',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    head: P(132, 150, 60, 120, 0.86), info: P(138, 790, 70, 640, 1.25), form: P(1300, 220, 120, 950, 1.75),
  } } },
  crop: { desktop: FULL },
  badge: { x: 139, y: 150, size: 41, num: { x: 192, y: 158, size: 24 } },
  // the same build as 01: a huge two-line title with the blue object on it
  title: [
    { text: 'so let’s', x: 140, y: 196, size: 180, ls: -9 },
    { text: 'TALK', x: 132, y: 372, size: 300, ls: -15 },
  ],
  // the handset rests on the title, the smile hangs under it like on 01
  phone: { src: 'assets/scene/phone.png', x: 770, y: 86, w: 500 },
  smile: { x: 1000, y: 402, w: 230 },
  tagline: { text: 'LET’S MAKE IT HAPPEN', x: 138, y: 790, size: 26, w: 700, line: { y: 830, h: 4 } },
  copy: {
    lines: ['יש לכם רעיון? בואו נדבר.', 'נשמח לשמוע על הפרויקט הבא שלכם.'],
    left: 139, top: 870, size: 24, lh: 34, weight: 500, color: COLORS.bright,
  },
  // placeholders until the real details are provided
  details: [
    { key: 'EMAIL', value: '[אימייל]' },
    { key: 'PHONE', value: '[טלפון]' },
    { key: 'INSTAGRAM', value: '[אינסטגרם]' },
  ],
  detailsBox: { x: 139, y: 970 },
  // the form: real fields; sending needs a form service (see README)
  form: {
    x: 1300, y: 220, w: 480,
    title: 'השאירו פרטים ונחזור אליכם',
    fields: [
      { id: 'name', label: 'שם מלא', type: 'text', autocomplete: 'name' },
      { id: 'reach', label: 'טלפון או אימייל', type: 'text', autocomplete: 'email' },
      { id: 'msg', label: 'ספרו לנו על הפרויקט', type: 'textarea' },
    ],
    send: 'שליחה',
    sent: 'תודה! ההודעה נשלחה, נחזור אליכם בקרוב.',
  },
};

export const SCENES = [WELCOME, PROCESS, RESULT, WORKS, CONTACT];

/**
 * Scroll script: one master timeline, 0..100, scrubbed by scroll.
 * rest = the moment each screen is shown exactly as designed.
 */
export const TIMING = {
  total: 100,
  scrollLength: 10, // viewport heights
  t12: [4, 17],
  process: { build: [11, 22], rest: 25 },
  t23: [28, 37],
  result: { build: [34, 46], rest: 48 },
  t34: [51, 58],
  works: { build: [56, 64], colour: [62, 76], rest: 80 },
  t45: [86, 91],
  contact: { build: [88, 97], rest: 99 },
};

// resting moments used by the soft scroll lock and by the navigation
export const ANCHORS = [0, TIMING.process.rest, TIMING.result.rest, TIMING.works.rest, TIMING.contact.rest];
