// Speaker Database
const PANEL_DISCUSSION = {
  topic: '«Сильный бизнес. Живые люди. Как достигать результатов, не\u00A0истощая себя и\u00A0команду»',
  topicLabel: 'Панельная дискуссия на\u00A0тему:'
};

const RESEARCH_PRESENTATION_TOPIC = 'Презентация исследования «Рейтинг работодателей Казахстана\u00A02026»';

const speakersData = {
  'renata-nureyeva': {
    name: 'Рената Нуреева',
    position: 'CEO\u00A0&amp; Founder, ProHunters',
    photo: 'img/speakers/renata-nureyeva.jpg',
    initials: 'РН',
    bio: '<p>Компания\u00A0ProHunters закрывает вакансии ключевых специалистов и\u00A0руководителей для\u00A0среднего и\u00A0крупного бизнеса в\u00A0Казахстане, Центральной\u00A0Азии, ОАЭ, Европе, Африке и\u00A0США.</p>',
    topic: RESEARCH_PRESENTATION_TOPIC
  },
  'zaura-karakozhaeva': {
    name: 'Заура Каракожаева',
    position: '<span class="nowrap">Консультант-аналитик</span> ProHunters\u00A0· HR\u00A0Advisor, NCOC',
    photo: 'img/speakers/zaura-karakozhaeva.jpg',
    initials: 'ЗК',
    bio: '<p>14\u00A0лет опыта в\u00A0HR и\u00A0Total\u00A0Rewards. Эксперт по\u00A0компенсациям, аналитике зарплат, грейдированию и\u00A0бюджету персонала. Соавтор исследования «Рейтинг работодателей Казахстана».</p>',
    topic: RESEARCH_PRESENTATION_TOPIC
  },
  'natalia-timofeeva': {
    name: 'Наталья Тимофеева',
    position: 'Внешний консультант ProHunters\u00A0· <span class="nowrap">ex-HRD</span> KPMG и\u00A0Исламского банка',
    photo: 'img/speakers/natalia-timofeeva.jpg',
    initials: 'НТ',
    bio: '<p>Более 15\u00A0лет в\u00A0международных компаниях в\u00A0IT, телекоме, финансах и\u00A0консалтинге. Эксперт по\u00A0вознаграждению, организационном проектировании и\u00A0<span class="nowrap">HR-аналитике</span>. Лауреат премии «Хрустальная\u00A0пирамида».</p>',
    topic: RESEARCH_PRESENTATION_TOPIC
  },
  'asel-mashanova': {
    name: 'Асель Машанова',
    position: 'Сооснователь LULU\u00A0Group',
    photo: 'img/speakers/asel-mashanova.jpg',
    initials: 'АМ',
    bio: '<p>Предприниматель, создатель проектов LULU, Metabody, Meta\u00A0Farm и\u00A0Sau\u00A0Apothecary на\u00A0пересечении красоты, здоровья и\u00A0осознанного образа жизни.</p>',
    topic: '«Как быть успешным в\u00A0мире технологий и\u00A0оставаться собой»'
  },
  'galiya-khamitova': {
    name: 'Галия Хамитова',
    position: 'Президент Erickson Coaching International Central\u00A0Asia',
    photo: 'img/speakers/galiya-khamitova.jpg',
    initials: 'ГХ',
    bio: '<p>Профессиональный коуч PCC\u00A0ICF, <span class="nowrap">ментор-коуч</span> и\u00A0<span class="nowrap">коуч-супервизор</span> с\u00A0квалификациями ICF и\u00A0EMCC. Более 6\u00A0000\u00A0часов индивидуального коучинга <span class="nowrap">топ-руководителей</span>.</p>',
    ...PANEL_DISCUSSION
  },
  'karashash-dzhuzeeva': {
    name: 'Карашаш Джузеева',
    position: 'Предприниматель, издатель Vintage\u00A0Kazakhstan',
    photo: 'img/speakers/karashash-dzhuzeeva.jpg',
    initials: 'КД',
    bio: '<p>Медиаменеджер и\u00A0общественный деятель. Основатель и\u00A0издатель журнала Vintage\u00A0Kazakhstan. Развивает предпринимательские и\u00A0культурные проекты.</p>',
    ...PANEL_DISCUSSION
  },
  'ilyas-bakirov': {
    name: 'Ильяс Бакиров',
    position: 'Основатель и\u00A0управляющий партнёр MKS\u00A0Kusto\u00A0Logistics',
    photo: 'img/speakers/ilyas-bakirov.jpg',
    initials: 'ИБ',
    bio: '<p>Предприниматель, учредитель Bakirov Construction Group и\u00A0член благотворительного фонда BIRLIK.</p>',
    ...PANEL_DISCUSSION
  },
  'maksat-zharasbaev': {
    name: 'Максат Жарасбаев',
    position: 'Генеральный директор Inditex\u00A0Kazakhstan\u00A0· Country\u00A0Manager',
    photo: 'img/speakers/maksat-zharasbaev.jpg',
    initials: 'МЖ',
    bio: '<p>Руководитель бизнеса Inditex в\u00A0Казахстане с\u00A0международным опытом в\u00A0ритейле и\u00A0управлении персоналом. Ранее занимал руководящие <span class="nowrap">HR-позиции</span> в\u00A0международной структуре группы.</p>',
    ...PANEL_DISCUSSION
  },
  'moldir-seidan': {
    name: 'Молдир Сейдан',
    position: 'Основатель HR\u00A0KEY\u00A0· <span class="nowrap">HR-предприниматель</span>\u00A0· Executive\u00A0Coach',
    photo: 'img/speakers/moldir-seidan.jpg',
    initials: 'МС',
    bio: '<p>Более 15\u00A0лет в\u00A0HR. Советник CEO ANORBANK, сертифицированный <span class="nowrap">executive-коуч</span>, автор подкастов о\u00A0бизнесе. Пятикратный победитель премии «<span class="nowrap">HR-бренд</span> Центральная\u00A0Азия» от\u00A0HeadHunter.</p>',
    topic: '«Эволюция карьеры: от\u00A0амбиций к\u00A0свободе»'
  },
  'grigory-shanin': {
    name: 'Григорий Шанин',
    position: 'Ведущий и\u00A0модератор мероприятия.',
    photo: 'img/speakers/grigory-shanin.jpg',
    initials: 'ГШ',
    bio: '<p>Создаёт атмосферу живого диалога и\u00A0помогает гостям включаться в\u00A0обсуждение.</p>',
    topic: null
  },
  'aida-shagiyeva': {
    name: 'Аида Шагиева',
    position: 'Операционный директор ProHunters',
    photo: 'img/speakers/aida-shagiyeva.jpg',
    initials: 'АШ',
    bio: '<p>Отвечает за\u00A0организацию и\u00A0оптимизацию операционных процессов в\u00A0ProHunters. Выстраивает взаимодействие внутри команды, чтобы проекты клиентов шли слаженно и\u00A0в\u00A0срок. Координирует подготовку встречи и\u00A0отвечает на\u00A0вопросы гостей.</p>',
    topic: null
  }
};

// Modal Elements
const modal = document.getElementById('speaker-modal');
const modalOverlay = modal.querySelector('.modal-overlay');
const modalClose = modal.querySelector('.modal-close');
const modalPhoto = modal.querySelector('#modal-speaker-photo');
const modalInitials = modal.querySelector('#modal-speaker-initials');
const modalName = modal.querySelector('.modal-name');
const modalPosition = modal.querySelector('.modal-position');
const modalBio = modal.querySelector('.modal-bio');
const modalTopic = modal.querySelector('.modal-topic');
const modalTopicLabel = modal.querySelector('.modal-topic-label');
const modalTopicText = modal.querySelector('.modal-topic-text');
const DEFAULT_TOPIC_LABEL = modalTopicLabel.textContent;

let modalOpener = null;

// Dialog links use the speakersData key (#zaura-karakozhaeva), so renaming a key breaks shared links.
// Older links with underscores (#zaura_karakozhaeva) still open the dialog.
function getSpeakerHash(speakerId) {
  return `#${speakerId}`;
}

function getSpeakerFromHash(hash) {
  try {
    const speakerId = decodeURIComponent(hash.slice(1)).trim().toLowerCase().replace(/_/g, '-');
    return Object.hasOwn(speakersData, speakerId) ? speakerId : null;
  } catch (error) {
    return null;
  }
}

function setPageHash(hash) {
  history.replaceState(history.state, '', `${location.pathname}${location.search}${hash}`);
}

// Open Modal Function
function openModal(speakerId) {
  const speaker = speakersData[speakerId];

  if (!speaker) return;

  if (!modal.classList.contains('active')) modalOpener = document.activeElement;
  setPageHash(getSpeakerHash(speakerId));

  // Populate content
  if (speaker.photo) {
    modalPhoto.classList.remove('is-loaded');
    modalPhoto.src = speaker.photo;
    if (modalPhoto.complete && modalPhoto.naturalWidth) modalPhoto.classList.add('is-loaded');
    modalPhoto.alt = speaker.name;
    modalPhoto.hidden = false;
    modalInitials.hidden = true;
  } else {
    modalPhoto.removeAttribute('src');
    modalPhoto.alt = '';
    modalPhoto.hidden = true;
    modalInitials.textContent = speaker.initials;
    modalInitials.hidden = false;
  }
  modalName.textContent = speaker.name;
  modalPosition.innerHTML = speaker.position;
  modalBio.innerHTML = speaker.bio;

  // Show/hide topic section
  if (speaker.topic) {
    modalTopicLabel.textContent = speaker.topicLabel || DEFAULT_TOPIC_LABEL;
    modalTopicText.textContent = speaker.topic;
    modalTopic.style.display = 'block';
  } else {
    modalTopic.style.display = 'none';
  }

  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Focus on close button for accessibility
  setTimeout(() => modalClose.focus(), 100);
}

// Close Modal Function
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';

  if (getSpeakerFromHash(location.hash)) setPageHash('');

  if (modalOpener && modalOpener !== document.body && modalOpener.isConnected) {
    modalOpener.focus({ preventScroll: true });
  }
  modalOpener = null;
}

modalPhoto.addEventListener('load', () => modalPhoto.classList.add('is-loaded'));

// Preload the full portrait on intent; Aida's is not used anywhere else on the page
const preloadedPhotos = new Set();

function preloadSpeakerPhoto(event) {
  const trigger = event.target instanceof Element ? event.target.closest('[data-speaker]') : null;
  const speaker = trigger ? speakersData[trigger.dataset.speaker] : null;

  if (!speaker || !speaker.photo || preloadedPhotos.has(speaker.photo)) return;
  preloadedPhotos.add(speaker.photo);
  new Image().src = speaker.photo;
}

['pointerover', 'focusin', 'touchstart'].forEach((type) => {
  document.addEventListener(type, preloadSpeakerPhoto, { passive: true });
});

function openModalFromHash() {
  const speakerId = getSpeakerFromHash(location.hash);

  if (speakerId) openModal(speakerId);
}

window.addEventListener('hashchange', openModalFromHash);

// Event Listeners - Speaker Cards
document.addEventListener('DOMContentLoaded', () => {
  openModalFromHash();

  document.querySelectorAll('.speaker-card, .cta-note__person').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.speaker));
  });

  const speakerCards = document.querySelectorAll('.speaker-mini-card, .moderator-accent-block');

  speakerCards.forEach(card => {
    card.addEventListener('click', () => {
      const speakerId = card.dataset.speaker;
      openModal(speakerId);
    });

    // Keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const speakerId = card.dataset.speaker;
        openModal(speakerId);
      }
    });
  });
});

// Event Listeners - Modal Close
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    // Marks Esc as handled for section navigation
    e.preventDefault();
    closeModal();
  }
});

// Prevent modal body scroll from closing
modal.querySelector('.modal-content').addEventListener('click', (e) => {
  e.stopPropagation();
});

// ============================================
// EVENT FINISHED
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const finale = document.getElementById('finale');
  const showsFrom = finale ? Date.parse(finale.dataset.showsFrom || '') : NaN;

  if (!(Date.now() >= showsFrom)) return;
  document.documentElement.classList.add('is-event-finished');
  finale.hidden = false;
});

// ============================================
// FINALE DECOR
// ============================================

// A particle tree and light garlands on the finale screen until data-until.
// Drag the tree to spin it, tap it to scatter it into stardust.
document.addEventListener('DOMContentLoaded', () => {
  const finale = document.getElementById('finale');
  const canvas = finale?.querySelector('.finale-decor');
  const treeBox = finale?.querySelector('.finale-tree');
  const ctx = canvas?.getContext('2d');

  if (!ctx || !treeBox || finale.hidden) return;
  if (!(Date.now() < Date.parse(canvas.dataset.until || ''))) return;

  finale.classList.add('is-festive');

  const TAU = Math.PI * 2;
  const COS_TILT = Math.cos(0.2);
  const SIN_TILT = Math.sin(0.2);
  const FOCAL = 3.2;
  const BASE_SPIN = 0.24;
  const STILL_TIME = 40;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reducedMotion.matches;

  const COLORS = {
    pine: [44, 140, 98],
    emerald: [92, 204, 150],
    gold: [228, 186, 104],
    champagne: [250, 232, 192],
    warm: [255, 222, 160],
    ruby: [236, 60, 70],
    sapphire: [120, 154, 240]
  };
  const LIGHT_COLORS = ['ruby', 'gold', 'emerald', 'warm', 'sapphire'];
  const BAUBLE_COLORS = ['ruby', 'gold', 'ruby', 'emerald', 'champagne'];

  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp01 = (value) => Math.min(1, Math.max(0, value));
  const smooth = (value) => value * value * (3 - 2 * value);
  const easeOutBack = (value) => 1 + 2.4 * (value - 1) ** 3 + 1.4 * (value - 1) ** 2;
  const rgba = (rgb, alpha, shade = 1) => `rgba(${rgb.map((c) => Math.round(c * shade)).join(', ')}, ${alpha})`;

  function sprite(width, height, draw) {
    const image = document.createElement('canvas');
    image.width = width;
    image.height = height;
    draw(image.getContext('2d'));
    return image;
  }

  const glow = {};
  const bauble = {};
  for (const [name, rgb] of Object.entries(COLORS)) {
    glow[name] = sprite(64, 64, (g) => {
      const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      fill.addColorStop(0, 'rgba(255, 252, 244, 1)');
      fill.addColorStop(0.14, rgba(rgb, 0.95));
      fill.addColorStop(0.42, rgba(rgb, 0.26));
      fill.addColorStop(1, rgba(rgb, 0));
      g.fillStyle = fill;
      g.fillRect(0, 0, 64, 64);
    });
    bauble[name] = sprite(64, 64, (g) => {
      const fill = g.createRadialGradient(24, 22, 1, 32, 32, 31);
      fill.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      fill.addColorStop(0.2, rgba(rgb, 1));
      fill.addColorStop(0.75, rgba(rgb, 1, 0.42));
      fill.addColorStop(1, rgba(rgb, 1, 0.18));
      g.fillStyle = fill;
      g.beginPath();
      g.arc(32, 32, 31, 0, TAU);
      g.fill();
    });
  }

  const haze = (rgb, strength) => sprite(64, 64, (g) => {
    const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    fill.addColorStop(0, rgba(rgb, strength));
    fill.addColorStop(0.5, rgba(rgb, strength * 0.3));
    fill.addColorStop(1, rgba(rgb, 0));
    g.fillStyle = fill;
    g.fillRect(0, 0, 64, 64);
  });
  const goldHaze = haze(COLORS.gold, 0.35);
  glow.mist = haze(COLORS.pine, 0.5);

  // Vintage bulb, 14 × 24 units, hanging from the wire at (7, 0)
  const SOCKET = new Path2D('M4.4 0h5.2v6.4H4.4z');
  const GLASS = new Path2D('M4.2 6c-3.4 3-3.6 9.5 2.8 16 6.4-6.5 6.2-13 2.8-16z');
  const bulbSprite = {};
  for (const name of LIGHT_COLORS) {
    const rgb = COLORS[name];
    const draw = (lit) => sprite(56, 96, (g) => {
      g.scale(4, 4);
      const fill = g.createRadialGradient(6, 13, 0.5, 7, 14, 8);
      fill.addColorStop(0, lit ? 'rgba(255, 252, 240, 1)' : rgba(rgb, 0.9, 0.55));
      fill.addColorStop(0.45, rgba(rgb, lit ? 1 : 0.85, lit ? 1 : 0.4));
      fill.addColorStop(1, rgba(rgb, lit ? 0.95 : 0.8, lit ? 0.7 : 0.25));
      g.fillStyle = fill;
      g.fill(GLASS);
      g.fillStyle = '#20352a';
      g.fill(SOCKET);
      g.fillStyle = 'rgba(255, 255, 255, 0.16)';
      g.fillRect(5, 0.6, 1, 5.2);
    });
    bulbSprite[name] = { on: draw(true), off: draw(false) };
  }

  // Velvet bow, 100 × 72 units, knot at (50, 24)
  const bow = sprite(200, 144, (g) => {
    g.scale(2, 2);
    g.translate(50, 24);
    const velvet = g.createLinearGradient(0, -22, 0, 48);
    velvet.addColorStop(0, '#d33a43');
    velvet.addColorStop(0.45, '#a5171d');
    velvet.addColorStop(1, '#5c0a0f');
    const loops = new Path2D('M-5-4C-18-22-46-26-46-8S-20 8-5 3zM5-4C18-22 46-26 46-8S20 8 5 3z');
    g.fillStyle = velvet;
    g.fill(new Path2D('M-4 3C-10 14-18 28-26 42l9-3 5 9C-6 32-2 18 1 5zM4 3C10 14 18 28 26 42l-9-3-5 9C6 32 2 18-1 5z'));
    g.fill(loops);
    g.fillStyle = 'rgba(40, 0, 4, 0.45)';
    g.fill(new Path2D('M-6-1C-16-10-32-12-38-8C-30-4-16-2-6 2zM6-1C16-10 32-12 38-8C30-4 16-2 6 2z'));
    g.strokeStyle = 'rgba(255, 210, 200, 0.18)';
    g.stroke(loops);
    g.fillStyle = '#b8222a';
    g.fill(new Path2D('M-7-7Q0-10 7-7Q9 0 7 6Q0 9-7 6Q-9 0-7-7z'));
  });

  // Tree space: y runs from 0 at the tip to 1 at the base, radii are in tree heights
  const radiusAt = (y) => 0.4 * y * (0.74 + 0.26 * ((y * 6) % 1));
  const particles = [];
  const baubles = [];
  const star = { e: 0, from: 0 };
  const add = (particle) => {
    const item = { e: 0, from: 0, sx: Math.random(), sy: Math.random(), ph: rand(0, TAU), tw: 0, amp: 0, burst: rand(0, 0.3), ...particle };
    (item.kind === 'bauble' ? baubles : particles).push(item);
  };

  const box = treeBox.getBoundingClientRect();
  const needles = Math.round(Math.min(1900, Math.max(700, Math.min(box.height * 0.78, box.width / 0.95) * 3.4)));
  for (let i = 0; i < needles; i++) {
    const y = 0.03 + 0.97 * Math.sqrt(Math.random());
    const roll = Math.random();
    const color = roll < 0.55 ? 'pine' : roll < 0.7 ? 'emerald' : roll < 0.92 ? 'gold' : 'champagne';
    const bright = color === 'gold' || color === 'champagne';
    add({
      color, y,
      a: rand(0, TAU),
      r: radiusAt(y) * Math.sqrt(rand(0.3, 1)),
      size: bright ? rand(5, 11) : rand(6, 11),
      alpha: bright ? rand(0.6, 0.95) : rand(0.45, 0.8),
      tw: bright ? rand(1.2, 3.6) : rand(0.5, 1.2),
      amp: bright ? 0.6 : 0.15,
      delay: (1 - y) * 1.1 + rand(0, 0.5)
    });
  }
  for (let i = 0; i < 90; i++) {
    const y = 0.08 + 0.9 * Math.sqrt(Math.random());
    add({ color: 'mist', y, a: rand(0, TAU), r: radiusAt(y) * rand(0.1, 0.75), size: rand(36, 70), alpha: rand(0.25, 0.4), delay: (1 - y) * 1.1 + rand(0, 0.5) });
  }
  for (let i = 0; i < 220; i++) {
    const s = i / 220;
    const y = 0.98 - 0.91 * s;
    add({ kind: 'tinsel', color: 'champagne', y, s, a: s * TAU * 4.5, r: radiusAt(y) * 1.03, size: rand(3.5, 5), alpha: 0.6, delay: 1 + s });
  }
  for (let i = 0; i < 38; i++) {
    const s = (i + 0.5) / 38;
    const y = 0.97 - 0.88 * s;
    add({ kind: 'light', color: LIGHT_COLORS[i % LIGHT_COLORS.length], y, s, a: s * TAU * 3.5 + Math.PI, r: radiusAt(y) * 1.05, size: rand(15, 19), alpha: 1, delay: 1.2 + s * 1.1 });
  }
  for (let i = 0; i < 26; i++) {
    const y = 0.2 + 0.75 * ((i * 0.618034) % 1);
    add({ kind: 'bauble', color: BAUBLE_COLORS[i % BAUBLE_COLORS.length], y, a: i * 2.39996, r: radiusAt(y) * 0.98, size: rand(8, 13), alpha: 1, delay: 1.5 + rand(0, 0.7) });
  }
  for (let i = 0; i < 160; i++) {
    add({ color: Math.random() < 0.7 ? 'gold' : 'champagne', y: 1.03, a: rand(0, TAU), r: rand(0.36, 0.5), size: rand(3, 6), alpha: rand(0.25, 0.55), tw: rand(1, 3), amp: 0.5, delay: rand(0, 0.6) });
  }

  const dust = Array.from({ length: 48 }, () => ({
    x: Math.random(), y: Math.random(), v: rand(0.004, 0.012), size: rand(3, 6),
    alpha: rand(0.15, 0.4), ph: rand(0, TAU), color: Math.random() < 0.6 ? 'gold' : 'champagne'
  }));

  let width = 0;
  let height = 0;
  let dpr = 1;
  let garland = { scale: 1, swags: [] };
  let angle = 0.6;
  let spin = BASE_SPIN;
  let bloom = 0;
  let target = 1;
  let morphAt = 0.15;
  let regatherAt = Infinity;
  let now = 0;
  let start = 0;
  let last = 0;
  let frame = 0;
  let drag = null;

  function morph(to) {
    for (const p of particles) p.from = p.e;
    for (const p of baubles) p.from = p.e;
    star.from = star.e;
    target = to;
    morphAt = now;
    regatherAt = to ? Infinity : now + 3.4;
  }

  function place(p, time, cx, cy, size, unit) {
    if (still()) {
      p.e = 1;
    } else {
      const k = clamp01((time - morphAt - (target ? p.delay : p.burst)) / (target ? 1.6 : 1.1));
      p.e = p.from + (target - p.from) * smooth(k);
    }

    const turn = p.a + angle + (1 - p.e) * 2.4;
    const xr = p.r * Math.cos(turn);
    const zr = p.r * Math.sin(turn);
    const persp = FOCAL / (FOCAL - zr);
    let x = cx + xr * size * persp;
    let y = cy + ((p.y - 0.5) * COS_TILT + zr * SIN_TILT) * size * persp;
    let alpha = p.alpha * (0.3 + 0.7 * clamp01(zr / 0.8 + 0.5));
    let scale = unit * persp;

    if (p.e < 1) {
      const dustX = p.sx * width + Math.sin(time * 0.3 + p.ph) * 24;
      const dustY = p.sy * height + Math.cos(time * 0.24 + p.ph) * 24;
      x = dustX + (x - dustX) * p.e;
      y = dustY + (y - dustY) * p.e;
      alpha = p.alpha * 0.55 + (alpha - p.alpha * 0.55) * p.e;
      scale = unit * (0.7 + (persp - 0.7) * p.e);
    }

    if (p.tw) alpha *= 1 - p.amp * (0.5 + 0.5 * Math.sin(time * p.tw + p.ph));
    if (p.kind === 'tinsel') alpha *= 0.4 + 1.1 * (0.5 + 0.5 * Math.sin(TAU * (p.s * 5 - time * 0.4))) ** 6;
    if (p.kind === 'light') {
      const chase = (0.5 + 0.5 * Math.cos(TAU * (p.s * 2.2 - time * 0.35))) ** 3;
      alpha *= 0.55 + 0.45 * chase;
      scale *= 0.85 + 0.3 * chase;
    }

    p.px = x;
    p.py = y;
    p.pz = zr;
    p.pa = Math.min(1, alpha);
    p.pd = p.size * scale;
  }

  function drawBaubles(front) {
    for (const p of baubles) {
      if ((p.pz >= 0) !== front) continue;
      ctx.globalAlpha = p.pa;
      ctx.drawImage(bauble[p.color], p.px - p.pd / 2, p.py - p.pd / 2, p.pd, p.pd);
    }
  }

  function drawStar(x, y, size, time) {
    if (still()) {
      star.e = 1;
    } else {
      const k = clamp01((time - morphAt - (target ? 2 : 0)) / (target ? 0.9 : 0.35));
      star.e = star.from + (target - star.from) * smooth(k);
    }
    if (star.e < 0.01) return;

    const radius = 0.06 * size * Math.max(0, easeOutBack(star.e));
    const pulse = 0.85 + 0.15 * Math.sin(time * 2.1);

    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.7 * star.e * pulse;
    ctx.drawImage(glow.warm, x - radius * 3.5, y - radius * 3.5, radius * 7, radius * 7);
    for (const turn of [0, TAU / 4]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(turn + time * 0.12);
      ctx.scale(1, 0.05);
      ctx.globalAlpha = 0.4 * star.e * pulse;
      ctx.drawImage(glow.champagne, -radius * 4.5, -radius * 4.5, radius * 9, radius * 9);
      ctx.restore();
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = Math.min(1, star.e);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(0.8 + 0.2 * Math.cos(time * 0.9), 1);
    const fill = ctx.createRadialGradient(0, -radius * 0.15, 0, 0, 0, radius);
    fill.addColorStop(0, '#fff8e6');
    fill.addColorStop(0.45, '#f2d48a');
    fill.addColorStop(1, '#b98b38');
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? radius * 0.45 : radius;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawTree(time) {
    const stage = finale.getBoundingClientRect();
    const area = treeBox.getBoundingClientRect();
    const size = Math.min(area.height * 0.78, area.width / 0.95);
    if (size <= 0) return;

    const cx = area.left - stage.left + area.width / 2;
    const cy = area.top - stage.top + area.height / 2 - size * 0.03;
    const unit = Math.min(1.15, Math.max(0.55, size / 560));

    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.5 * bloom;
    ctx.drawImage(goldHaze, cx - size * 0.9, cy - size * 0.75, size * 1.8, size * 1.5);
    ctx.save();
    ctx.translate(cx, cy + 0.53 * size);
    ctx.scale(1, 0.2);
    ctx.globalAlpha = 0.9 * bloom;
    ctx.drawImage(goldHaze, -size * 0.6, -size * 0.6, size * 1.2, size * 1.2);
    ctx.restore();

    for (const p of particles) place(p, time, cx, cy, size, unit);
    for (const p of baubles) place(p, time, cx, cy, size, unit);

    ctx.globalCompositeOperation = 'source-over';
    drawBaubles(false);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of particles) {
      if (p.pa < 0.01) continue;
      ctx.globalAlpha = p.pa;
      ctx.drawImage(glow[p.color], p.px - p.pd / 2, p.py - p.pd / 2, p.pd, p.pd);
    }
    ctx.globalCompositeOperation = 'source-over';
    drawBaubles(true);
    drawStar(cx, cy - 0.545 * COS_TILT * size, size, time);
  }

  function layoutGarland() {
    const scale = Math.min(1, Math.max(0.7, width / 1440));
    const count = Math.max(2, Math.min(5, Math.round(width / 340)));
    const span = (width + 24) / count;
    const sag = Math.min(64, Math.max(30, span * 0.15));
    const swags = [];
    for (let i = 0; i < count; i++) {
      const bulbs = Math.max(4, Math.round(span / (36 * scale)) - 1);
      swags.push({
        x0: -12 + i * span,
        x1: -12 + (i + 1) * span,
        sag,
        bulbs: Array.from({ length: bulbs }, (_, j) => ({
          u: (j + 1) / (bulbs + 1),
          color: LIGHT_COLORS[(i * bulbs + j) % LIGHT_COLORS.length],
          tw: rand(0.7, 1.6),
          ph: rand(0, TAU)
        }))
      });
    }
    garland = { scale, swags, sag };
  }

  function drawGarland(time) {
    const { scale, swags, sag } = garland;
    const drop = still() ? 1 : easeOutBack(clamp01((time - 0.1) / 1.3));
    const top = 14 * scale - (sag + 70 * scale) * (1 - drop);
    const k = 0.95 * scale;
    const lights = [];

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1.6 * scale;
    ctx.strokeStyle = '#26382d';
    swags.forEach((swag, i) => {
      const wind = still() ? 0 : Math.sin(time * 0.55 + i * 0.7) * 0.6 + Math.sin(time * 1.37 + i) * 0.3;
      const midX = (swag.x0 + swag.x1) / 2 + wind * 10 * scale;
      const midY = top + 2 * swag.sag * (1 + 0.03 * wind);
      ctx.beginPath();
      ctx.moveTo(swag.x0, top);
      ctx.quadraticCurveTo(midX, midY, swag.x1, top);
      ctx.stroke();

      for (const bulb of swag.bulbs) {
        const u = bulb.u;
        const v = 1 - u;
        const slope = Math.atan2(2 * (v - u) * (midY - top), 2 * v * (midX - swag.x0) + 2 * u * (swag.x1 - midX));
        lights.push({
          bulb,
          x: v * v * swag.x0 + 2 * u * v * midX + u * u * swag.x1,
          y: (v * v + u * u) * top + 2 * u * v * midY,
          tilt: slope * 0.55 + (still() ? 0 : Math.sin(time * bulb.tw * 1.6 + bulb.ph) * 0.1 * (0.4 + Math.abs(wind)))
        });
      }
    });

    for (let i = 1; i < swags.length; i++) {
      ctx.save();
      ctx.translate(swags[i].x0, top);
      ctx.rotate(still() ? 0 : Math.sin(time * 0.8 + i) * 0.04);
      ctx.drawImage(bow, -25 * scale, -12 * scale, 50 * scale, 36 * scale);
      ctx.restore();
    }

    for (const light of lights) {
      const since = time - 1.2 - (light.x / width) * 1.4;
      const power = still() ? 1 : clamp01(since / 0.12);
      const flash = !still() && since > 0 ? Math.exp(-since * 4) * 0.8 : 0;
      const chase = Math.max(0, Math.cos(TAU * ((light.x / width) * 1.2 - time * 0.15))) ** 14 * 0.45;
      light.glow = power * (0.8 + 0.2 * Math.sin(time * light.bulb.tw * 2.4 + light.bulb.ph) + chase) + flash;

      const sprites = bulbSprite[light.bulb.color];
      ctx.save();
      ctx.translate(light.x, light.y);
      ctx.rotate(light.tilt);
      ctx.globalAlpha = 1;
      ctx.drawImage(sprites.off, -7 * k, 0, 14 * k, 24 * k);
      ctx.globalAlpha = Math.min(1, light.glow);
      ctx.drawImage(sprites.on, -7 * k, 0, 14 * k, 24 * k);
      ctx.restore();
    }

    ctx.globalCompositeOperation = 'lighter';
    for (const light of lights) {
      if (light.glow < 0.01) continue;
      const d = 64 * scale * (0.8 + 0.25 * Math.min(1.4, light.glow));
      const gx = light.x - Math.sin(light.tilt) * 15 * k;
      const gy = light.y + Math.cos(light.tilt) * 15 * k;
      ctx.globalAlpha = Math.min(1, light.glow * 0.8);
      ctx.drawImage(glow[light.bulb.color], gx - d / 2, gy - d / 2, d, d);
    }
  }

  function drawDust(time) {
    const fade = still() ? 1 : clamp01(time / 1.5);
    ctx.globalCompositeOperation = 'lighter';
    for (const mote of dust) {
      const x = mote.x * width + Math.sin(time * 0.2 + mote.ph) * 14;
      const y = ((((mote.y - time * mote.v) % 1) + 1) % 1) * height;
      ctx.globalAlpha = mote.alpha * fade * (0.55 + 0.45 * Math.sin(time * 1.3 + mote.ph));
      ctx.drawImage(glow[mote.color], x - mote.size / 2, y - mote.size / 2, mote.size, mote.size);
    }
  }

  function render(time, dt) {
    bloom = still() ? 1 : bloom + (target - bloom) * (1 - Math.exp(-dt * 1.6));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);
    drawDust(time);
    drawTree(time);
    drawGarland(time);
  }

  function tick(stamp) {
    if (!start) start = last = stamp;
    const dt = Math.min(0.05, (stamp - last) / 1000);
    last = stamp;
    now = (stamp - start) / 1000;
    if (!drag) {
      spin += (BASE_SPIN - spin) * (1 - Math.exp(-dt * 1.4));
      angle += spin * dt;
    }
    if (!target && now > regatherAt) morph(1);
    render(now, dt);
    frame = requestAnimationFrame(tick);
  }

  function play() {
    cancelAnimationFrame(frame);
    if (still()) render(STILL_TIME, 0);
    else frame = requestAnimationFrame(tick);
  }

  function resize() {
    width = finale.clientWidth;
    height = finale.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    layoutGarland();
    render(still() ? STILL_TIME : now, 0);
  }

  treeBox.addEventListener('pointerdown', (event) => {
    drag = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastT: event.timeStamp, start: event.timeStamp, moved: false };
    treeBox.setPointerCapture(event.pointerId);
  });

  treeBox.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const step = -(event.clientX - drag.lastX) * 0.012;
    const seconds = Math.max(8, event.timeStamp - drag.lastT) / 1000;
    drag.lastX = event.clientX;
    drag.lastT = event.timeStamp;
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 6) drag.moved = true;
    angle += step;
    spin = Math.max(-9, Math.min(9, step / seconds));
    if (still()) render(STILL_TIME, 0);
  });

  const release = (event) => {
    if (drag && !drag.moved && event.type === 'pointerup' && event.timeStamp - drag.start < 450 && !still()) morph(target ? 0 : 1);
    drag = null;
  };
  treeBox.addEventListener('pointerup', release);
  treeBox.addEventListener('pointercancel', release);

  reducedMotion.addEventListener('change', play);
  const observer = new ResizeObserver(resize);
  observer.observe(finale);
  observer.observe(treeBox);
  resize();
  play();
});

// ============================================
// SECTION KEYBOARD NAVIGATION
// ============================================

// Tab cycles through sections, Enter steps into one, Esc returns to it
document.addEventListener('DOMContentLoaded', () => {
  const sections = [...document.querySelectorAll('[data-nav-section]')];

  if (!sections.length || document.documentElement.classList.contains('is-event-finished')) return;

  const ITEM_SELECTOR = 'a[href], button, input, select, textarea, iframe, [tabindex]';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function getItems(section) {
    return [...section.querySelectorAll(ITEM_SELECTOR)].filter((item) => (
      item.tabIndex >= 0 && !item.disabled && item.getClientRects().length > 0
    ));
  }

  function goTo(section) {
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }

  function getNeighbour(section, direction) {
    const index = sections.indexOf(section);
    return sections[(index + direction + sections.length) % sections.length];
  }

  function getSectionFromScroll(direction) {
    if (direction > 0) {
      return sections.find((section) => section.getBoundingClientRect().top > 1) || sections[0];
    }
    return sections.findLast((section) => section.getBoundingClientRect().top < -1) || sections[sections.length - 1];
  }

  function isBefore(first, second) {
    return Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING);
  }

  // Turnstile's iframe sits in a closed shadow root, so the browser moves focus across it
  const turnstileWidget = document.getElementById('turnstile-widget');

  function crossesTurnstile(active, next, direction) {
    if (!turnstileWidget || !turnstileWidget.classList.contains('is-shown')) return false;
    if (direction > 0) return isBefore(active, turnstileWidget) && (!next || isBefore(turnstileWidget, next));
    return isBefore(turnstileWidget, active) && (!next || isBefore(next, turnstileWidget));
  }

  // Leaving that iframe drops focus to body; continue from the widget
  let lastFocused = null;

  document.addEventListener('focusin', (event) => {
    lastFocused = event.target;
  });

  function getWidgetSection(active) {
    if (active !== document.body || !lastFocused || !lastFocused.isConnected || !turnstileWidget) return null;

    const section = lastFocused.closest('[data-nav-section]');
    return section && section.contains(turnstileWidget) ? section : null;
  }

  // Returns false when the browser should handle Tab
  function moveWithinSection(section, active, direction) {
    const items = getItems(section);
    const next = direction > 0
      ? items.find((item) => isBefore(active, item))
      : items.findLast((item) => isBefore(item, active));

    if (section.contains(turnstileWidget) && crossesTurnstile(active, next, direction)) return false;

    if (next) next.focus();
    else if (direction > 0) goTo(getNeighbour(section, 1));
    else section.focus({ preventScroll: true });
    return true;
  }

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;

    if (modal.classList.contains('active')) {
      if (event.key === 'Tab') {
        event.preventDefault();
        modalClose.focus();
      }
      return;
    }

    const active = document.activeElement;
    const section = active ? active.closest('[data-nav-section]') : null;
    const isOnSection = section !== null && section === active;

    if (event.key === 'Tab') {
      const direction = event.shiftKey ? -1 : 1;
      const widgetSection = getWidgetSection(active);

      if (widgetSection) {
        if (moveWithinSection(widgetSection, turnstileWidget, direction)) event.preventDefault();
        return;
      }
      if (section && !isOnSection) {
        if (moveWithinSection(section, active, direction)) event.preventDefault();
        return;
      }

      event.preventDefault();
      goTo(section ? getNeighbour(section, direction) : getSectionFromScroll(direction));
      return;
    }

    if (event.key === 'Enter' && isOnSection) {
      const [firstItem] = getItems(section);

      if (firstItem) {
        event.preventDefault();
        firstItem.focus();
      }
      return;
    }

    if (event.key === 'Escape' && section && !isOnSection) {
      section.focus({ preventScroll: true });
    }
  });

  // After wheel or touch scrolling, Tab continues from the visible section
  function releaseSection() {
    if (!sections.includes(document.activeElement)) return;
    lastFocused = null;
    document.activeElement.blur();
  }

  window.addEventListener('wheel', releaseSection, { passive: true });
  window.addEventListener('touchstart', releaseSection, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const target = document.getElementById(link.getAttribute('href').slice(1));

    if (sections.includes(target)) {
      link.addEventListener('click', () => target.focus({ preventScroll: true }));
    }
  });
});

// ============================================
// AWARD CONFETTI PERFORMANCE OPTIMIZATION
// ============================================

// Pause confetti animation when award block is off-screen
document.addEventListener('DOMContentLoaded', () => {
  const awardBlock = document.querySelector('.timeline-item.award');

  if (!awardBlock) return;

  const confettiContainer = awardBlock.querySelector('.award-confetti-container');

  if (!confettiContainer) return;

  // Intersection Observer to pause/resume animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Resume animation when in viewport
        confettiContainer.style.animationPlayState = 'running';
        confettiContainer.querySelectorAll('.confetti-particle').forEach(particle => {
          particle.style.animationPlayState = 'running';
        });
      } else {
        // Pause animation when off-screen
        confettiContainer.style.animationPlayState = 'paused';
        confettiContainer.querySelectorAll('.confetti-particle').forEach(particle => {
          particle.style.animationPlayState = 'paused';
        });
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '50px'
  });

  observer.observe(awardBlock);
});

// ============================================
// SPEAKER AVATAR CAROUSEL
// ============================================

// Random order on every load, so no speaker is always first
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.bento-avatars');

  if (!carousel) return;

  const track = carousel.querySelector('.bento-avatars__track');
  const avatars = [...track.children];

  for (let index = avatars.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [avatars[index], avatars[swapIndex]] = [avatars[swapIndex], avatars[index]];
  }

  // Clones are for mouse and touch only
  const cloneSet = () => avatars.map((avatar) => {
    const clone = avatar.cloneNode(true);

    clone.tabIndex = -1;
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  });

  // Clones on both sides keep the loop seamless at any width
  track.replaceChildren(...cloneSet(), ...avatars, ...cloneSet(), ...cloneSet());

  const AUTO_SECONDS_PER_SET = 30;
  const DRAG_THRESHOLD_PX = 6;
  const MAX_THROW_SPEED = 1200;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let setWidth = 1;
  let offset = 0;
  let autoSpeed = 0;
  let throwSpeed = 0;
  let lastFrame = 0;
  let frameId = null;
  let isHovered = false;
  let hasKeyboardFocus = false;
  let suppressClick = false;
  let drag = null;

  function measure() {
    setWidth = track.children[avatars.length].offsetLeft - track.children[0].offsetLeft;
  }

  function render() {
    // Wrap within one set, except while a keyboard-focused avatar must stay visible
    if (!hasKeyboardFocus) offset = ((offset % setWidth) - setWidth) % setWidth;
    track.style.transform = `translate3d(${offset}px, 0, 0)`;
  }

  function tick(now) {
    const seconds = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;

    if (!drag) {
      const isPaused = isHovered || hasKeyboardFocus || reducedMotion.matches;
      const targetSpeed = isPaused ? 0 : -setWidth / AUTO_SECONDS_PER_SET;

      autoSpeed += (targetSpeed - autoSpeed) * (1 - Math.exp(-seconds * 4));
      throwSpeed *= Math.exp(-seconds * 3.5);
      if (Math.abs(throwSpeed) < 1) throwSpeed = 0;

      offset += (autoSpeed + throwSpeed) * seconds;
      render();
    }

    frameId = requestAnimationFrame(tick);
  }

  function start() {
    if (frameId !== null) return;
    lastFrame = performance.now();
    frameId = requestAnimationFrame(tick);
  }

  function stop() {
    if (frameId === null) return;
    cancelAnimationFrame(frameId);
    frameId = null;
  }

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;

    if (drag.isMoving) {
      const isFresh = event.timeStamp - drag.lastTime < 80;

      suppressClick = true;
      carousel.classList.remove('is-dragging');
      throwSpeed = isFresh && !reducedMotion.matches
        ? Math.max(-MAX_THROW_SPEED, Math.min(MAX_THROW_SPEED, drag.speed))
        : 0;
    }

    drag = null;
  }

  carousel.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;

    suppressClick = false;
    throwSpeed = 0;
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offset,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      speed: 0,
      isMoving: false
    };
  });

  carousel.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;

    const distance = event.clientX - drag.startX;

    if (!drag.isMoving) {
      if (Math.abs(distance) < DRAG_THRESHOLD_PX) return;
      drag.isMoving = true;
      carousel.setPointerCapture(event.pointerId);
      carousel.classList.add('is-dragging');
    }

    const elapsed = event.timeStamp - drag.lastTime;

    if (elapsed > 0) {
      const speed = ((event.clientX - drag.lastX) / elapsed) * 1000;
      drag.speed = drag.speed * 0.7 + speed * 0.3;
    }

    drag.lastX = event.clientX;
    drag.lastTime = event.timeStamp;
    offset = drag.startOffset + distance;
    render();
  });

  carousel.addEventListener('pointerup', endDrag);
  carousel.addEventListener('pointercancel', endDrag);
  carousel.addEventListener('dragstart', (event) => event.preventDefault());

  carousel.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') isHovered = true;
  });

  carousel.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') isHovered = false;
  });

  carousel.addEventListener('focusin', (event) => {
    if (!event.target.matches(':focus-visible')) return;

    const area = carousel.getBoundingClientRect();
    const avatar = event.target.getBoundingClientRect();

    hasKeyboardFocus = true;
    offset += area.left + area.width / 2 - (avatar.left + avatar.width / 2);
    render();
  });

  carousel.addEventListener('focusout', () => {
    hasKeyboardFocus = false;
  });

  carousel.addEventListener('click', (event) => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }

    const avatar = event.target.closest('.bento-avatar');

    if (avatar) openModal(avatar.dataset.speaker);
  });

  window.addEventListener('resize', measure);
  measure();
  render();

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) start();
    else stop();
  }).observe(carousel);
});

// ============================================
// RESEARCH CHART ANIMATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const chart = document.querySelector('.bento-bars');

  if (!chart || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const MAX_SHIFT = 22;
  const MIN_SHIFT = 6;
  const MAX_FALL_RATIO = 0.45;
  const bars = [...chart.children];
  const baseHeights = bars.map((bar) => (bar.offsetHeight / chart.clientHeight) * 100);
  const heights = [...baseHeights];

  let lastIndex = -1;
  let timerId = null;
  let isVisible = false;

  function moveRandomBar() {
    let index = Math.floor(Math.random() * (bars.length - 1));
    if (index >= lastIndex && lastIndex !== -1) index += 1;
    lastIndex = index;

    const base = baseHeights[index];
    const isFalling = heights[index] >= base;
    const limit = isFalling ? Math.min(MAX_SHIFT, base * MAX_FALL_RATIO) : MAX_SHIFT;
    const shift = MIN_SHIFT + Math.random() * (limit - MIN_SHIFT);

    heights[index] = Math.min(100, base + (isFalling ? -shift : shift));
    bars[index].style.height = `${heights[index]}%`;
    schedule();
  }

  function schedule() {
    timerId = setTimeout(moveRandomBar, 700 + Math.random() * 600);
  }

  function update() {
    clearTimeout(timerId);
    timerId = null;
    if (isVisible && !document.hidden) schedule();
  }

  document.addEventListener('visibilitychange', update);

  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    update();
  }).observe(chart);
});

// ============================================
// REGISTRATION FORM
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registration-form');

  if (!form) return;

  const ENDPOINT_PATTERN = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/;
  const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  const REQUEST_TIMEOUT_MS = 30000;
  const STATUS_TRANSITION_MS = 300;
  const ERROR_MESSAGES = {
    invalid: 'Проверьте, что все поля заполнены корректно.',
    captcha: 'Не\u00A0удалось пройти проверку безопасности. Попробуйте ещё раз.',
    rate_limited: 'Сейчас слишком много заявок. Попробуйте через минуту.',
    closed: 'Регистрация на\u00A0встречу завершена.',
    full: 'Регистрация закрыта: все места заняты.',
    default: 'Не\u00A0удалось отправить заявку. Попробуйте ещё раз или напишите Аиде.'
  };
  const CONTACT_REQUIRED = 'Укажите email или\u00A0телефон.';
  const PHONE_INVALID = 'Проверьте номер телефона.';
  const CAPTCHA_TIMEOUT = 'Время на\u00A0проверку истекло. Отметьте галочку ещё\u00A0раз.';
  const CAPTCHA_REQUIRED = 'Сначала отметьте галочку над кнопкой.';
  const CAPTCHA_PENDING = 'Подождите пару секунд: идёт проверка безопасности.';
  const TURNSTILE_SUCCESS_MS = 1200;
  const EMAIL_INVALID = 'Проверьте адрес email.';
  const NOTES = {
    email: 'Проверьте адрес email, например name@company.kz.',
    phone: 'Проверьте номер телефона, например +7\u00A0777\u00A0000\u201100\u201100.',
    suggestion: 'Возможно, вы имели в\u00A0виду '
  };
  // Keep in sync with apps-script/Code.gs
  const EMAIL_LOCAL_PATTERN = /^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+$/i;
  const EMAIL_LABEL_PATTERN = /^(?!-)[\p{L}\p{N}-]{1,63}(?<!-)$/u;
  const EMAIL_TLD_PATTERN = /^(?:\p{L}{2,}|xn--[a-z0-9-]+)$/iu;
  // Typo suggestions cover popular mail providers only
  const EMAIL_DOMAINS = {
    suggested: ['gmail.com', 'mail.ru', 'yandex.ru', 'yandex.kz', 'inbox.ru', 'outlook.com', 'hotmail.com', 'icloud.com', 'yahoo.com', 'rambler.ru'],
    other: ['ymail.com', 'mail.com', 'email.com', 'googlemail.com', 'mail.kz', 'list.ru', 'bk.ru', 'ya.ru', 'me.com', 'live.com', 'proton.me']
  };
  const PHONE_PATTERN = /^\+?[\d\s()-]+$/;
  const PHONE_DIGITS = { min: 10, max: 15 };

  const endpoint = form.dataset.endpoint || '';
  // Cloudflare's test key on localhost; Apps Script rejects its tokens
  const TURNSTILE_TEST_SITEKEY = '1x00000000000000000000AA';
  const isLocalPreview = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const siteKey = isLocalPreview ? TURNSTILE_TEST_SITEKEY : form.dataset.turnstileSitekey || '';
  const turnstileContainer = document.getElementById('turnstile-widget');
  const submitButton = document.getElementById('registration-submit');
  const statusElement = document.getElementById('registration-status');
  const statusBox = statusElement.parentElement;
  const successPanel = document.getElementById('registration-success');
  const emailInput = document.getElementById('reg-email');
  const phoneInput = document.getElementById('reg-phone');
  const contactNote = document.getElementById('reg-contact-note');
  const closedPanel = document.getElementById('registration-closed');
  const heroCta = document.querySelector('.hero-actions .cta-button');
  const heroClosed = document.getElementById('hero-closed');
  const formHint = document.querySelector('.cta-form-hint');
  const closesAt = Date.parse(form.dataset.closesAt || '');

  let turnstileToken = '';
  let widgetId = null;
  let isSubmitting = false;
  let isCaptchaStatus = false;
  let turnstileHideTimer = null;
  let statusClearTimer = null;

  function setStatus(message, isError = false) {
    clearTimeout(statusClearTimer);
    isCaptchaStatus = false;

    if (message) {
      statusElement.textContent = message;
      statusElement.classList.toggle('form-status--error', isError);
      statusBox.classList.add('is-visible');
      return;
    }

    // Keep the text while the box collapses
    statusBox.classList.remove('is-visible');
    statusClearTimer = setTimeout(() => {
      statusElement.textContent = '';
      statusElement.classList.remove('form-status--error');
    }, STATUS_TRANSITION_MS);
  }

  function isValidEmail(email) {
    const at = email.lastIndexOf('@');
    const local = email.slice(0, at);
    const labels = email.slice(at + 1).split('.');

    return at > 0 && email.length <= 254 && local.length <= 64 &&
      EMAIL_LOCAL_PATTERN.test(local) && !/^\.|\.\.|\.$/.test(local) &&
      labels.length >= 2 && labels.every((label) => EMAIL_LABEL_PATTERN.test(label)) &&
      EMAIL_TLD_PATTERN.test(labels[labels.length - 1]);
  }

  // Optimal string alignment distance: a swap of neighbours counts as one edit
  function getEditDistance(a, b) {
    const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]);

    for (let j = 1; j <= b.length; j += 1) rows[0][j] = j;
    for (let i = 1; i <= a.length; i += 1) {
      for (let j = 1; j <= b.length; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;

        rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
        }
      }
    }
    return rows[a.length][b.length];
  }

  // Short domains allow one edit, long ones two
  function suggestEmail(email) {
    const at = email.lastIndexOf('@');
    const domain = email.slice(at + 1).toLowerCase();

    if (at < 1 || EMAIL_DOMAINS.suggested.includes(domain) || EMAIL_DOMAINS.other.includes(domain)) return '';

    const match = EMAIL_DOMAINS.suggested.find((known) => {
      const distance = getEditDistance(domain, known);
      return distance === 1 || (distance === 2 && known.length >= 9);
    });
    return match ? `${email.slice(0, at)}@${match}` : '';
  }

  // Formats +7 numbers as +7 777 000-00-00; a leading 8 or 7 becomes +7
  function formatPhone(value) {
    // Keep a trailing space while an international number is typed
    const raw = value.trimStart();
    const digits = raw.replace(/\D/g, '');
    const hasPlus = raw.startsWith('+');

    if (hasPlus && digits && !digits.startsWith('7')) {
      return `+${raw.slice(1).replace(/[^\d\s()-]/g, '').replace(/\s+/g, ' ')}`;
    }
    if (!digits) return hasPlus ? '+' : '';

    const hasPrefix = hasPlus || digits.startsWith('7') || digits.startsWith('8');
    const national = (hasPrefix ? digits.slice(1) : digits).slice(0, 10);
    const groups = [
      [' ', national.slice(0, 3)],
      [' ', national.slice(3, 6)],
      ['-', national.slice(6, 8)],
      ['-', national.slice(8, 10)]
    ];

    return groups.reduce((phone, [separator, group]) => (group ? `${phone}${separator}${group}` : phone), '+7');
  }

  // A bare prefix counts as empty
  function readPhone() {
    const phone = phoneInput.value.trim();
    return phone === '+' || phone === '+7' ? '' : phone;
  }

  function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, '').length;

    if (!PHONE_PATTERN.test(phone)) return false;
    if (/^\+\s*7/.test(phone)) return digits === 11;
    return digits >= PHONE_DIGITS.min && digits <= PHONE_DIGITS.max;
  }

  // Format only while typing at the end, so the caret never jumps
  function handlePhoneInput(event) {
    const type = event.inputType || '';
    const isDeleting = type.startsWith('delete');
    const isAtEnd = phoneInput.selectionStart === phoneInput.value.length;
    const isReplacement = !type || type === 'insertFromPaste' || type === 'insertReplacementText';

    if (!isDeleting && (isAtEnd || isReplacement)) {
      phoneInput.value = formatPhone(phoneInput.value);
    }
    updateContactValidity();
    handleContactInput(phoneInput);
  }

  function handlePhoneBlur() {
    phoneInput.value = readPhone() ? formatPhone(phoneInput.value) : '';
    updateContactValidity();
    showContactNote();
  }

  function handleEmailBlur() {
    const email = emailInput.value.trim();
    const at = email.lastIndexOf('@');

    if (at > 0) emailInput.value = `${email.slice(0, at)}@${email.slice(at + 1).toLowerCase()}`;
    updateContactValidity();
    showContactNote();
  }

  function updateContactValidity() {
    const email = emailInput.value.trim();
    const phone = readPhone();
    let emailMessage = '';

    if (!email && !phone) emailMessage = CONTACT_REQUIRED;
    else if (email && !isValidEmail(email)) emailMessage = EMAIL_INVALID;

    emailInput.setCustomValidity(emailMessage);
    phoneInput.setCustomValidity(phone && !isValidPhone(phone) ? PHONE_INVALID : '');
  }

  function hideContactNote() {
    contactNote.hidden = true;
    contactNote.replaceChildren();
    contactNote.classList.remove('form-note--suggestion');
  }

  function applyEmailSuggestion(suggestion) {
    emailInput.value = suggestion;
    hideContactNote();
    updateContactValidity();
    emailInput.focus();
  }

  function showContactNote() {
    const email = emailInput.value.trim();
    const phone = readPhone();
    const isEmailWrong = Boolean(email) && !isValidEmail(email);
    const isPhoneWrong = Boolean(phone) && !isValidPhone(phone);
    const suggestion = email && !isEmailWrong ? suggestEmail(email) : '';

    let key = suggestion && `suggestion:${suggestion}`;

    if (isEmailWrong) key = 'email';
    else if (isPhoneWrong) key = 'phone';

    emailInput.setAttribute('aria-invalid', String(isEmailWrong));
    phoneInput.setAttribute('aria-invalid', String(isPhoneWrong));

    // Re-rendering the same note would swallow a click on the fix button
    if (!contactNote.hidden && contactNote.dataset.key === key) return;
    hideContactNote();
    contactNote.dataset.key = key;

    if (isEmailWrong || isPhoneWrong) {
      contactNote.textContent = isEmailWrong ? NOTES.email : NOTES.phone;
    } else if (suggestion) {
      const fix = document.createElement('button');

      fix.type = 'button';
      fix.className = 'form-note__fix';
      fix.textContent = suggestion;
      fix.addEventListener('click', () => applyEmailSuggestion(suggestion));
      contactNote.classList.add('form-note--suggestion');
      contactNote.append(NOTES.suggestion, fix, '?');
    } else {
      return;
    }
    contactNote.hidden = false;
  }

  function handleContactInput(input) {
    if (input.getAttribute('aria-invalid') === 'true') input.removeAttribute('aria-invalid');
    if (!contactNote.hidden && !contactNote.contains(document.activeElement)) hideContactNote();
  }

  function showClosed() {
    form.hidden = true;
    if (successPanel.hidden) closedPanel.hidden = false;
    if (heroCta) heroCta.hidden = true;
    if (heroClosed) heroClosed.hidden = false;
    if (formHint) formHint.hidden = true;
  }

  function setCaptchaStatus(message) {
    setStatus(message, true);
    isCaptchaStatus = true;
  }

  function resetTurnstile() {
    setToken('');
    if (widgetId !== null && window.turnstile) {
      window.turnstile.reset(widgetId);
    }
  }

  function showTurnstile() {
    clearTimeout(turnstileHideTimer);
    turnstileContainer.classList.add('is-shown');
  }

  // Leaves "Success" visible for a moment before the widget collapses
  function hideTurnstile() {
    if (!turnstileContainer.classList.contains('is-shown')) return;
    turnstileHideTimer = setTimeout(() => turnstileContainer.classList.remove('is-shown'), TURNSTILE_SUCCESS_MS);
  }

  // The button stays disabled until the check passes
  function setToken(token) {
    turnstileToken = token;
    submitButton.disabled = !token || isSubmitting;
  }

  // The check runs on load; the widget shows only when Cloudflare asks for a click
  function renderTurnstile() {
    widgetId = window.turnstile.render(turnstileContainer, {
      sitekey: siteKey,
      action: 'register',
      language: 'ru',
      theme: 'dark',
      appearance: 'interaction-only',
      size: form.clientWidth >= 300 ? 'normal' : 'compact',
      callback: (token) => {
        setToken(token);
        hideTurnstile();
        if (isCaptchaStatus) setStatus('');
      },
      'expired-callback': () => setToken(''),
      'before-interactive-callback': showTurnstile,
      'timeout-callback': () => setCaptchaStatus(CAPTCHA_TIMEOUT),
      'error-callback': () => {
        setToken('');
        showTurnstile();
        setCaptchaStatus(ERROR_MESSAGES.captcha);
      }
    });
    setStatus('');
  }

  function loadTurnstile() {
    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT;
    script.async = true;
    script.addEventListener('load', renderTurnstile);
    script.addEventListener('error', () => setStatus(ERROR_MESSAGES.default, true));
    document.head.appendChild(script);
  }

  async function submitRegistration(payload) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      // text/plain avoids a CORS preflight, which Apps Script cannot answer
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        redirect: 'follow',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: controller.signal
      });
      return await response.json();
    } finally {
      clearTimeout(timeoutId);
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const data = new FormData(form);
    const firstName = String(data.get('firstName')).trim();
    const lastName = String(data.get('lastName')).trim();
    const company = String(data.get('company')).trim();
    const email = String(data.get('email')).trim();
    const phone = readPhone() ? formatPhone(readPhone()) : '';

    if (!firstName || !lastName || !company || (!email && !phone)) {
      setStatus(ERROR_MESSAGES.invalid, true);
      return;
    }

    if (!turnstileToken) {
      setCaptchaStatus(turnstileContainer.classList.contains('is-shown') ? CAPTCHA_REQUIRED : CAPTCHA_PENDING);
      return;
    }

    isSubmitting = true;
    submitButton.disabled = true;
    setStatus('Отправляем заявку…');

    try {
      const result = await submitRegistration({
        firstName,
        lastName,
        company,
        email,
        phone,
        consent: data.get('consent') === 'on',
        website: String(data.get('website') || ''),
        token: turnstileToken
      });

      if (result.ok === true) {
        form.hidden = true;
        successPanel.hidden = false;
        successPanel.focus();
        return;
      }

      if (result.code === 'closed') {
        showClosed();
        return;
      }

      setStatus(ERROR_MESSAGES[result.code] || ERROR_MESSAGES.default, true);
    } catch (error) {
      setStatus(ERROR_MESSAGES.default, true);
    }

    isSubmitting = false;
    resetTurnstile();
  });

  // Safari and embedded browsers do not move focus to buttons, so release the field explicitly
  function getFocusedCell() {
    const active = document.activeElement;
    return active instanceof HTMLInputElement && form.contains(active) ? active.closest('.form-cell') : null;
  }

  // WebKit keeps the selection, and its caret, in a blurred field
  function releaseField() {
    document.activeElement.blur();
    window.getSelection()?.removeAllRanges();
  }

  document.addEventListener('pointerdown', (event) => {
    const cell = getFocusedCell();

    if (cell && !cell.contains(event.target)) releaseField();
  });

  window.addEventListener('blur', () => {
    if (getFocusedCell()) releaseField();
  });

  emailInput.addEventListener('input', () => {
    updateContactValidity();
    handleContactInput(emailInput);
  });
  emailInput.addEventListener('blur', handleEmailBlur);
  phoneInput.addEventListener('input', handlePhoneInput);
  phoneInput.addEventListener('blur', handlePhoneBlur);
  updateContactValidity();

  const msUntilClose = closesAt - Date.now();

  if (msUntilClose <= 0) {
    showClosed();
    return;
  }
  // setTimeout cannot wait longer than about 24.8 days
  if (msUntilClose < 2 ** 31) setTimeout(showClosed, msUntilClose);

  if (ENDPOINT_PATTERN.test(endpoint) && siteKey) {
    loadTurnstile();
  }
});
