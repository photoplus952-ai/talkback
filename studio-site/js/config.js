/**
 * Every text and position of the seven screens.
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
    head: P(134, 90, 60, 40, 1.3), copy: P(1100, 150, 60, 470, 1.25),
  } } },
  crop: { desktop: FULL },
  badge: { x: 138, y: 90, size: 41, num: { x: 191, y: 98, size: 24 } },
  title: [
    { text: 'ready', x: 138, y: 130, size: 116, ls: -5.8 },
    { text: 'TO SEE?', x: 134, y: 232, size: 162, ls: -8 },
  ],
  tagline: { text: 'SELECTED WORKS', x: 1100, y: 150, size: 24, ls: 15.9, line: { y: 188, h: 3 } },
  copy: {
    lines: ['כמה מהעבודות שאנחנו גאים בהן, לפי תחום.', 'לחצו על עבודה כדי לראות אותה בגדול.'],
    left: 1100, top: 220, size: 22, lh: 30, weight: 500, color: COLORS.bright,
  },
  // the works, in groups. ar = width / height (every work is shown whole)
  groups: [
    { en: 'PRINT & ADS', he: 'פרינט ופרסום', items: [
      { src: 'assets/works/w1.webp', name: 'טוב לדעת', cat: 'קמפיין פרינט', ar: 1 },
      { src: 'assets/works/w2.webp', name: 'FOREVER', cat: 'פוסטר מוצר', ar: 0.707 },
      { src: 'assets/works/w3.webp', name: 'FOREVER', cat: 'פוסטר מוצר', ar: 0.922 },
      { src: 'assets/works/w4.webp', name: 'KIRMORE', cat: 'פלאייר', ar: 1 },
      { src: 'assets/works/w7.webp', name: 'KIRMORE', cat: 'פלאייר', ar: 1.5 },
    ] },
    { en: 'BRANDING & WEB', he: 'מיתוג ואתרים', items: [
      { src: 'assets/works/w5.webp', name: 'CHUMI SHENELZON', cat: 'מיתוג', ar: 1.335 },
      { src: 'assets/works/w6.webp', name: 'CHUMI SHENELZON', cat: 'אתר', ar: 1.5 },
    ] },
    { en: 'MOTION', he: 'וידאו ואנימציה', items: [
      { src: 'assets/works/v1.mp4', poster: 'assets/works/v1.jpg', name: 'תנחתו', cat: 'סרטון פרסומי', ar: 0.778 },
      { src: 'assets/works/v2.mp4', poster: 'assets/works/v2.jpg', name: 'שיחה', cat: 'לוגו מונפש', ar: 1.778 },
    ] },
  ],
  // how the groups sit: each line is one justified row; {g, n} = n works of group g
  // (all rows share the title's left edge x and the page's right edge x + w)
  gallery: {
    desktop: { x: 138, y: 450, w: 1644, gap: 18, groupGap: 70, label: 64, lineGap: 56, bottom: 60,
      lines: [[{ g: 0, n: 5 }], [{ g: 1, n: 2 }, { g: 2, n: 2 }]] },
    mobile: { x: 60, y: 760, w: 960, gap: 16, groupGap: 0, label: 80, lineGap: 40, bottom: 260,
      lines: [[{ g: 0, n: 3 }], [{ g: 0, n: 2 }], [{ g: 1, n: 2 }], [{ g: 2, n: 2 }]] },
  },
};

/* ---------------------------------------------------------------- 05 */
export const CHANNEL = {
  id: 'channel', index: '05', label: 'ON AIR', bg: '#0024AA',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    head: P(138, 150, 60, 110, 1.05), works: P(880, 160, 30, 960, 1.1),
  } } },
  crop: { desktop: FULL },
  badge: { x: 138, y: 150, size: 41, num: { x: 191, y: 158, size: 24 } },
  live: { x: 260, y: 150, text: 'LIVE' },
  title: [
    { text: 'ON', x: 128, y: 196, size: 300, ls: -15, color: '#FFFFFF' },
    { text: 'AIR', x: 128, y: 470, size: 300, ls: -15, color: '#FFFFFF' },
  ],
  tagline: { text: 'CHANNEL 14', x: 138, y: 820, size: 26, w: 520, color: '#FFFFFF', line: { y: 860, h: 4 } },
  copy: {
    lines: ['פרויקט נבחר: עיצוב עבור ערוץ 14.', 'קורס עברית, מוצרי קידום ועוד.'],
    left: 138, top: 892, size: 24, lh: 34, weight: 500, color: '#DCE3FF',
  },
  items: [
    { src: 'assets/works/w8.webp', name: 'ערוץ 14', cat: 'קורס עברית', ar: 1.106, x: 880, y: 250, w: 640, rot: -3 },
    { src: 'assets/works/w9.webp', name: 'ערוץ 14', cat: 'מוצרי קידום', ar: 0.592, x: 1400, y: 160, w: 400, rot: 4 },
  ],
};

/* ---------------------------------------------------------------- 06 */
export const SKILLS = {
  id: 'skills', index: '06', label: 'WHAT WE DO', bg: '#EEEEF8',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    head: P(138, 110, 60, 90, 1.25),
  } } },
  crop: { desktop: FULL },
  badge: { x: 138, y: 110, size: 41, num: { x: 191, y: 118, size: 24 } },
  title: [
    { text: 'what', x: 138, y: 150, size: 116, ls: -5.8 },
    { text: 'WE DO', x: 132, y: 252, size: 162, ls: -8 },
  ],
  tagline: { text: 'SKILLS & TOOLS', x: 1100, y: 170, size: 24, ls: 15.9, line: { y: 208, h: 3 } },
  copy: {
    lines: ['כל מה שצריך כדי שרעיון יהפוך לעיצוב שעובד.', 'העבירו את העכבר על יכולת כדי לראות דוגמה.'],
    left: 1100, top: 240, size: 22, lh: 30, weight: 500, color: COLORS.bright,
  },
  // the list: three groups side by side (one column on phones); frame px
  list: {
    desktop: { x: 138, y: 420, w: 1644, cols: 3, colGap: 56, head: 70, row: 100, bottom: 0 },
    mobile: { x: 60, y: 520, w: 960, cols: 1, colGap: 0, head: 96, row: 132, gapAfter: 40, bottom: 300 },
  },
  groups: [
    { en: 'DESIGN', he: 'עיצוב', items: [
      { en: 'UX / UI', he: 'אפיון ועיצוב UX/UI', line: 'מערכות ואפליקציות שנוח ונעים להשתמש בהן.', img: 'assets/works/w6.webp' },
      { en: 'WEB', he: 'עיצוב ובניית אתרים', line: 'מהסקיצה הראשונה ועד אתר חי ועובד.', img: 'assets/works/w6.webp' },
      { en: 'BRANDING', he: 'מיתוג ועיצוב חזותי חזק', line: 'זהות ברורה ובולטת שזוכרים.', img: 'assets/works/w5.webp' },
      { en: 'ART', he: 'ארט וקריאייטיב', line: 'רעיונות מקוריים שתופסים את העין.', img: 'assets/works/w2.webp' },
      { en: 'ADOBE', he: 'שליטה מלאה בתוכנות Adobe', line: 'פוטושופ, אילוסטרייטור, אינדיזיין, אפטר אפקטס ועוד.', img: 'assets/works/w3.webp' },
    ] },
    { en: 'BROADCAST & VIDEO', he: 'שידור ווידאו', items: [
      { en: 'STUDIO', he: 'עיצוב מסכים וסטים לאולפן', line: 'מסכי שידור ותפאורה לאולפני טלוויזיה.', img: 'assets/works/w8.webp' },
      { en: 'BROADCAST', he: 'עיצוב ופיתוח שפת אולפן', line: 'שפה גרפית שלמה לשידור: פתיחים, כותרות ומעברים.', img: 'assets/works/v2.jpg' },
      { en: 'MOTION', he: 'וידאו ואנימציה', line: 'סרטונים, לוגו מונפש ותוכן שזז.', img: 'assets/works/v1.jpg' },
      { en: 'PHOTO', he: 'צילום תוכן, תדמית וסושיאל', line: 'צילומים שמספרים את הסיפור של המותג.', img: 'assets/works/w7.webp' },
    ] },
    { en: 'MARKETING & CONTENT', he: 'שיווק ותוכן', items: [
      { en: 'STRATEGY', he: 'אסטרטגיית פרסום, שיווק ומכירות', line: 'תכנון קמפיינים שמביאים לקוחות.', img: 'assets/works/w1.webp' },
      { en: 'COPY', he: 'קופי וכתיבה שיווקית', line: 'מילים שמדברות לקהל ומביאות תוצאות.', img: 'assets/works/w1.webp' },
      { en: 'AI', he: 'בינה מלאכותית', line: 'כלים חכמים שמזרזים ומעשירים את העבודה.', img: 'assets/works/w4.webp' },
      { en: 'PRINT', he: 'פרינט והכנה לדפוס', line: 'קבצים מוכנים לדפוס, מדויקים עד המילימטר.', img: 'assets/works/w4.webp' },
    ] },
  ],
};

/* ---------------------------------------------------------------- 07 */
export const CONTACT = {
  id: 'contact', index: '07', label: 'SO LET’S TALK', bg: '#F1F1F7',
  layouts: { mobile: { crop: PORTRAIT, groups: {
    head: [540 - 960 * 0.82, 190, 0.82], form: [540 - 960 * 1.75, -260, 1.75],
  } } },
  crop: { desktop: FULL },
  // everything is centred on the page (cx); y = top of each line
  cx: 960,
  badge: { y: 40, size: 41, num: { size: 24 } },
  title: [
    { text: 'so let’s', y: 84, size: 120, ls: -6 },
    { text: 'TALK', y: 186, size: 250, ls: -12 },
  ],
  // the handset rests on the top-right of TALK, the smile hangs under it
  phone: { src: 'assets/scene/phone.png', dx: 300, y: 124, w: 300 },
  smile: { dx: 130, y: 440, w: 150 },
  form: {
    y: 562, w: 900, mobileW: 560,
    title: 'יש לכם רעיון? בואו נדבר.',
    fields: [
      { id: 'name', label: 'שם מלא', type: 'text', autocomplete: 'name', half: true },
      { id: 'reach', label: 'טלפון או אימייל', type: 'text', autocomplete: 'email', half: true },
      { id: 'msg', label: 'ספרו לנו על הפרויקט', type: 'textarea' },
    ],
    send: 'שליחה',
    sent: 'תודה! ההודעה נשלחה, נחזור אליכם בקרוב.',
  },
  // placeholders until the real details are provided
  details: [
    { key: 'EMAIL', value: '[אימייל]' },
    { key: 'PHONE', value: '[טלפון]' },
    { key: 'INSTAGRAM', value: '[אינסטגרם]' },
  ],
};
export const SCENES = [WELCOME, PROCESS, RESULT, WORKS, CHANNEL, SKILLS, CONTACT];

/**
 * Scroll script: one master timeline, 0..100, scrubbed by scroll.
 * rest = the moment each screen is shown exactly as designed.
 */
export const TIMING = {
  total: 131,
  scrollLength: 14, // viewport heights
  t12: [4, 17],
  process: { build: [8, 20], rest: 23 },
  t23: [27, 36],
  result: { build: [33, 45], rest: 47 },
  t34: [50, 57],
  works: { build: [55, 62], rest: 63, pan: [64, 77], colour: [60, 76] },
  t4c: [80, 86],
  channel: { build: [83, 92], rest: 94 },
  tcs: [97, 102],
  skills: { build: [100, 105], rest: 106, slide: [107, 117] },
  tsc: [119, 124],
  contact: { build: [121, 128], rest: 130 },
};

// resting moments used by the soft scroll lock and by the navigation
export const ANCHORS = [0, TIMING.process.rest, TIMING.result.rest, TIMING.works.rest, TIMING.channel.rest, TIMING.skills.rest, TIMING.contact.rest];
// stretches where the scroll moves content (gallery, cards): no snapping inside
export const FREE = [[TIMING.works.rest + 0.5, TIMING.works.pan[1] + 1.5], [TIMING.skills.rest + 0.5, TIMING.skills.slide[1] + 1.5]];
