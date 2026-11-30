/* =========================================================
   AURA // TASTE INDEX + HAPPY 52ND BIRTHDAY DAD
   Complete Frontend: 7-Category Swiss Tournament (incl. Perfume),
   Reload-Safe Progress Persistence, Back/Undo, 3D Envelope,
   Full-Page Fireworks, Photo Reordering & Creator Studio
   ========================================================= */
const ADMIN_PIN = 'faith2026';
const DEFAULT_UNLOCK_ISO = '2026-11-30T09:00:00+03:00';
const BIRTH_DATE = new Date('1974-11-30T00:00:00+03:00');
const PROGRESS_KEY = 'aura_birthday_progress_v1';

const PHASE1_ROUNDS = 12; // 4 waves of 3 matchups across 7 categories
const DRILL_ROUNDS = 9;   // 3 fine-calibration questions for each of Top 3
const TOTAL_STEPS = PHASE1_ROUNDS + DRILL_ROUNDS; // 21 total taps

const ICONS = {
  footwear: `<svg viewBox="0 0 24 24" fill="none" stroke="#eef5f2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c0-1.5 1-3 2.5-3.5L9 10l2-4 2 2c1.5 1.5 3.5 2 6 2.5 1.2.2 2 1.2 2 2.5v2H4z"/><path d="M4 17h17"/></svg>`,
  timepieces: `<svg viewBox="0 0 24 24" fill="none" stroke="#eef5f2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 1.5"/><path d="M9.5 3h5l.5 3h-6z"/><path d="M9.5 21h5l.5-3h-6z"/></svg>`,
  fragrance: `<svg viewBox="0 0 24 24" fill="none" stroke="#eef5f2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="12" height="12" rx="2.5"/><path d="M9.5 9V6.5h5V9"/><path d="M10.5 4h3v2.5h-3z"/><path d="M9 14h6"/></svg>`,
  audio: `<svg viewBox="0 0 24 24" fill="none" stroke="#eef5f2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/></svg>`,
  carry: `<svg viewBox="0 0 24 24" fill="none" stroke="#eef5f2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M15 12.5h6"/><circle cx="16.5" cy="12.5" r="1"/></svg>`,
  desk: `<svg viewBox="0 0 24 24" fill="none" stroke="#eef5f2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h10v8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V8z"/><path d="M16 10h2a2 2 0 0 1 0 4h-2"/><path d="M8 4v2M12 4v2"/></svg>`,
  car: `<svg viewBox="0 0 24 24" fill="none" stroke="#eef5f2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 14l2-5h10l2 5"/><rect x="3" y="14" width="18" height="5" rx="2"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/></svg>`
};

const CATEGORIES = [
  {
    id: 'footwear',
    name: 'Footwear',
    tag: 'SILHOUETTE & COMFORT',
    desc: 'Clean everyday sneakers, smart loafers, or structured lace-ups.',
    icon: ICONS.footwear,
    drill: [
      {
        q: 'Footwear Direction',
        a: { label: 'Professional / Smart-Casual', desc: 'Refined profile for work or sharp outings.', value: 'Professional / Smart-Casual' },
        b: { label: 'Sport / Athletic', desc: 'Active cushioning and weekend comfort.', value: 'Sport / Athletic' }
      },
      {
        q: 'Underfoot Structure',
        a: { label: 'Soft, Cushioned Sole', desc: 'Plush shock absorption for all-day walking.', value: 'Soft Cushioned Sole' },
        b: { label: 'Firm, Structured Sole', desc: 'Grounded stability and crisp support.', value: 'Firm Structured Sole' }
      },
      {
        q: 'Surface Material',
        a: { label: 'Breathable Knit / Fabric', desc: 'Lightweight mesh or flexible woven texture.', value: 'Breathable Knit / Fabric' },
        b: { label: 'Sleek Leather / Structured', desc: 'Smooth, durable leather or matte finish.', value: 'Sleek Leather / Structured' }
      }
    ]
  },
  {
    id: 'timepieces',
    name: 'Timepieces & Style',
    tag: 'WRISTWEAR & ACCENTS',
    desc: 'Minimalist analog watches, smartwatches, sunglasses, or caps.',
    icon: ICONS.timepieces,
    drill: [
      {
        q: 'Primary Accent',
        a: { label: 'Classic Analog Watch', desc: 'Timeless dial craftsmanship and poise.', value: 'Classic Analog Watch' },
        b: { label: 'Smartwatch / Connected', desc: 'Fitness tracking, alerts, and sleek glass.', value: 'Smartwatch' }
      },
      {
        q: 'Strap & Finish',
        a: { label: 'Brushed Metal / Chrome Link', desc: 'Cool metallic weight and precision links.', value: 'Metal / Chrome Strap' },
        b: { label: 'Matte Leather / Silicone', desc: 'Supple, understated wrist comfort.', value: 'Leather / Silicone Strap' }
      },
      {
        q: 'Visual Presence',
        a: { label: 'Ultra-Slim & Minimalist', desc: 'Clean dial that sits effortlessly flat.', value: 'Minimalist Slim Profile' },
        b: { label: 'Bold, Statement Dial', desc: 'Chronograph detail with confident presence.', value: 'Bold Statement Dial' }
      }
    ]
  },
  {
    id: 'fragrance',
    name: 'Perfume & Cologne',
    tag: 'SCENT & SIGNATURE',
    desc: 'Refined Eau de Parfum, crisp everyday cologne, or curated discovery set.',
    icon: ICONS.fragrance,
    drill: [
      {
        q: 'Scent Character',
        a: { label: 'Fresh, Crisp & Woody', desc: 'Clean bergamot, cedarwood, and effortless confidence.', value: 'Fresh, Crisp & Woody' },
        b: { label: 'Warm, Amber & Spiced', desc: 'Rich oud, subtle leather, and deep evening warmth.', value: 'Warm, Amber & Spiced' }
      },
      {
        q: 'Bottle Format',
        a: { label: 'Full Signature Bottle (EDP)', desc: 'A dedicated, long-lasting statement bottle.', value: 'Full Signature Bottle (EDP)' },
        b: { label: 'Curated Discovery / Travel Set', desc: 'Multiple refined scents to rotate by occasion.', value: 'Curated Discovery / Travel Set' }
      },
      {
        q: 'Wearing Occasion',
        a: { label: 'Clean Daily & Office Wear', desc: 'Subtle, polished projection for everyday presence.', value: 'Subtle Daily / Office Scent' },
        b: { label: 'Bold Evening & Special Events', desc: 'Distinguished, memorable trail for nights out.', value: 'Bold Evening / Occasion Scent' }
      }
    ]
  },
  {
    id: 'audio',
    name: 'Audio & Portable Tech',
    tag: 'SOUND & POWER',
    desc: 'Noise-cancelling headphones, portable speakers, or sleek power banks.',
    icon: ICONS.audio,
    drill: [
      {
        q: 'Preferred Utility',
        a: { label: 'Personal Audio', desc: 'Noise-cancelling headphones or portable speaker.', value: 'Headphones / Speaker' },
        b: { label: 'Everyday Power & Charging', desc: 'Fast portable power bank or multi-charger.', value: 'Power Bank / Charging Tech' }
      },
      {
        q: 'Form Factor',
        a: { label: 'Compact & Pocket-Ready', desc: 'Lightweight and easy to carry anywhere.', value: 'Compact & Portable' },
        b: { label: 'Full-Size & Heavy-Duty', desc: 'Rich output, extended battery, solid build.', value: 'Full-Size Heavy-Duty' }
      },
      {
        q: 'Hardware Finish',
        a: { label: 'Matte Charcoal Stealth', desc: 'Low-glare dark finish with subtle accents.', value: 'Matte Charcoal Finish' },
        b: { label: 'Brushed Metallic Chrome', desc: 'Crisp silver and aluminum industrial feel.', value: 'Brushed Metallic Finish' }
      }
    ]
  },
  {
    id: 'carry',
    name: 'Everyday Carry & Bags',
    tag: 'ORGANIZATION',
    desc: 'Slim RFID wallets, leather cardholders, key organizers, or structured bags.',
    icon: ICONS.carry,
    drill: [
      {
        q: 'Carry Format',
        a: { label: 'Pocket Essentials', desc: 'Slim leather cardholder, RFID wallet, or key organizer.', value: 'Slim Wallet / Key Organizer' },
        b: { label: 'Structured Bag / Tech Organizer', desc: 'Clean backpack, weekender, or cable pouch.', value: 'Structured Bag / Tech Pouch' }
      },
      {
        q: 'Capacity Style',
        a: { label: 'Ultra-Minimal & Thin', desc: 'Zero bulk—only the essentials.', value: 'Ultra-Minimal' },
        b: { label: 'Multi-Compartment Organized', desc: 'Dedicated slots for everything in its place.', value: 'High-Capacity Organized' }
      },
      {
        q: 'Material Feel',
        a: { label: 'Textured Full-Grain Leather', desc: 'Classic warmth that ages cleanly.', value: 'Textured Leather' },
        b: { label: 'Weatherproof Technical Fabric', desc: 'Modern ballistic nylon and matte zippers.', value: 'Technical Weatherproof Fabric' }
      }
    ]
  },
  {
    id: 'desk',
    name: 'Desk & Drinkware',
    tag: 'WORKSPACE & RITUAL',
    desc: 'Insulated tumblers, temperature-control mugs, wireless desk lamps, or metal pens.',
    icon: ICONS.desk,
    drill: [
      {
        q: 'Daily Companion',
        a: { label: 'Insulated Mug / Tumbler', desc: 'Keeps coffee or cold drinks at exact temperature.', value: 'Insulated Tumbler / Smart Mug' },
        b: { label: 'Smart Desk Setup', desc: 'Wireless-charging desk lamp, stand, or weighted pen.', value: 'Smart Desk Lamp / Weighted Pen' }
      },
      {
        q: 'Design Vibe',
        a: { label: 'Architectural Matte Black', desc: 'Clean, stealthy desk presence.', value: 'Matte Black Architectural' },
        b: { label: 'Brushed Steel & Chrome', desc: 'Precision metallic shine and tactile weight.', value: 'Brushed Steel & Chrome' }
      },
      {
        q: 'Usage Priority',
        a: { label: 'Built for On-the-Go', desc: 'Spill-proof, durable, ready for commutes.', value: 'Commute / Portable Ready' },
        b: { label: 'Anchored at the Desk', desc: 'Refined stationary centerpiece for home or office.', value: 'Stationary Desk Piece' }
      }
    ]
  },
  {
    id: 'car',
    name: 'Car Accessories',
    tag: 'CABIN & DRIVE',
    desc: 'Cordless car vacuum, sleek magnetic phone mount, or cabin organizers.',
    icon: ICONS.car,
    drill: [
      {
        q: 'Cabin Upgrade',
        a: { label: 'Cleanliness & Care', desc: 'Compact cordless car vacuum or trunk organizer.', value: 'Cordless Car Vacuum / Organizer' },
        b: { label: 'Cockpit Tech & Mounts', desc: 'Magnetic wireless car charger or sleek dash mount.', value: 'Magnetic Charger / Dash Mount' }
      },
      {
        q: 'Aesthetic Integration',
        a: { label: 'Stealth Matte Charcoal', desc: 'Blends seamlessly into dark interiors.', value: 'Stealth Matte Interior Match' },
        b: { label: 'Metallic Chrome Accent', desc: 'Crisp alloy trim that elevates the cabin.', value: 'Metallic Chrome Trim' }
      },
      {
        q: 'Size Preference',
        a: { label: 'Glovebox Compact', desc: 'Stows away neatly out of sight.', value: 'Glovebox Compact' },
        b: { label: 'Heavy-Duty Performance', desc: 'Higher power and rugged everyday reliability.', value: 'Heavy-Duty Performance' }
      }
    ]
  }
];

/* ==================== GLOBAL STATE ==================== */
let state = {
  currentScreen: 'screenWelcome',
  name: '',
  step: 0,
  wins: {},
  played: {},
  opponents: {},
  queue: [],
  top3: [],
  blueprints: {},
  history: [],
  unlockAt: new Date(DEFAULT_UNLOCK_ISO),
  isUnlocked: false,
  photos: [],
  lightboxIdx: 0,
  adminTab: 'insights',
  dragIdx: null
};

const el = (id) => document.getElementById(id);

function showScreen(id) {
  state.currentScreen = id;
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  el(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(msg) {
  const t = el('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

/* ==================== RELOAD-SAFE PROGRESS STORAGE ==================== */
function saveProgress() {
  try {
    const snapshot = {
      currentScreen: state.currentScreen,
      name: state.name,
      step: state.step,
      wins: state.wins,
      played: state.played,
      opponents: state.opponents,
      queue: state.queue,
      top3Ids: state.top3.map((c) => c.id),
      blueprints: state.blueprints,
      history: state.history
    };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(snapshot));
  } catch (err) {
    console.warn('Could not save progress locally:', err);
  }
}

function clearProgress() {
  try {
    localStorage.removeItem(PROGRESS_KEY);
  } catch (err) {
    console.warn('Could not clear local progress:', err);
  }
}

async function restoreProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!saved || !saved.currentScreen || saved.currentScreen === 'screenWelcome') {
      return false;
    }

    state.name = saved.name || '';
    state.step = saved.step || 0;
    state.wins = saved.wins || {};
    state.played = saved.played || {};
    state.opponents = saved.opponents || {};
    state.queue = saved.queue || [];
    state.top3 = (saved.top3Ids || [])
      .map((id) => CATEGORIES.find((c) => c.id === id))
      .filter(Boolean);
    state.blueprints = saved.blueprints || {};
    state.history = saved.history || [];

    if (el('participantName') && state.name) {
      el('participantName').value = state.name;
    }

    if (saved.currentScreen === 'screenMatchup') {
      showScreen('screenMatchup');
      renderStep();
      return true;
    }

    if (saved.currentScreen === 'screenEnvelope') {
      el('brandText').innerHTML = 'AURA <span>//</span> INDEX';
      el('headerStatus').textContent = 'EDITION READY';
      updateCountdown();
      showScreen('screenEnvelope');
      return true;
    }

    if (saved.currentScreen === 'screenBirthday') {
      await loadPhotos();
      el('brandText').innerHTML = 'EDITION <span>//</span> 1974';
      el('headerStatus').textContent = '52ND BIRTHDAY';
      showScreen('screenBirthday');
      return true;
    }

    return false;
  } catch (err) {
    console.warn('Failed to restore saved progress:', err);
    return false;
  }
}

/* ==================== STAGE 1: 7-CATEGORY SWISS TOURNAMENT & UNDO ==================== */
function resetQuiz() {
  state.step = 0;
  state.wins = {};
  state.played = {};
  state.opponents = {};
  state.queue = [];
  state.top3 = [];
  state.blueprints = {};
  state.history = [];
  CATEGORIES.forEach((c) => {
    state.wins[c.id] = 0;
    state.opponents[c.id] = [];
  });
}

function pushHistory() {
  state.history.push({
    step: state.step,
    wins: { ...state.wins },
    played: { ...state.played },
    opponents: Object.fromEntries(
      Object.entries(state.opponents).map(([k, v]) => [k, [...v]])
    ),
    queue: state.queue.map((pair) => [...pair]),
    top3Ids: state.top3.map((c) => c.id),
    blueprints: Object.fromEntries(
      Object.entries(state.blueprints).map(([k, v]) => [k, v.map((item) => ({ ...item }))])
    )
  });
}

function stepBack() {
  if (!state.history || state.history.length === 0) {
    el('headerStatus').textContent = 'CALIBRATION READY';
    showScreen('screenWelcome');
    saveProgress();
    return;
  }
  const prev = state.history.pop();
  state.step = prev.step;
  state.wins = prev.wins;
  state.played = prev.played;
  state.opponents = prev.opponents;
  state.queue = prev.queue;
  state.top3 = prev.top3Ids.map((id) => CATEGORIES.find((c) => c.id === id));
  state.blueprints = prev.blueprints;
  renderStep();
  saveProgress();
}

function pairKey(a, b) {
  return [a, b].sort().join('|');
}

function getWinRate(id) {
  const played = state.opponents[id].length;
  return played === 0 ? 0 : state.wins[id] / played;
}

function generateWave() {
  const prioritized = [...CATEGORIES]
    .sort((a, b) => {
      const mDiff = state.opponents[a.id].length - state.opponents[b.id].length;
      if (mDiff !== 0) return mDiff;
      const rDiff = getWinRate(b.id) - getWinRate(a.id);
      if (Math.abs(rDiff) > 0.001) return rDiff;
      return Math.random() - 0.5;
    })
    .map((c) => c.id);

  const pool = prioritized.slice(0, 6);

  function solve(rem, pairs) {
    if (rem.length === 0) return pairs;
    const first = rem[0];
    for (let i = 1; i < rem.length; i++) {
      const cand = rem[i];
      if (!state.played[pairKey(first, cand)]) {
        const nextRem = rem.filter((_, idx) => idx !== 0 && idx !== i);
        const res = solve(nextRem, [...pairs, [first, cand]]);
        if (res) return res;
      }
    }
    return null;
  }

  const matched = solve(pool, []);
  if (matched) return matched;

  const fallbackPairs = [];
  const used = new Set();
  for (let i = 0; i < prioritized.length && fallbackPairs.length < 3; i++) {
    if (used.has(prioritized[i])) continue;
    for (let j = i + 1; j < prioritized.length; j++) {
      if (used.has(prioritized[j])) continue;
      if (!state.played[pairKey(prioritized[i], prioritized[j])]) {
        fallbackPairs.push([prioritized[i], prioritized[j]]);
        used.add(prioritized[i]);
        used.add(prioritized[j]);
        break;
      }
    }
  }
  return fallbackPairs;
}

function computeRankings() {
  return [...CATEGORIES].sort((a, b) => {
    const rDiff = getWinRate(b.id) - getWinRate(a.id);
    if (Math.abs(rDiff) > 0.001) return rDiff;

    const h2h = state.played[pairKey(a.id, b.id)];
    if (h2h === a.id) return -1;
    if (h2h === b.id) return 1;

    const buchA = state.opponents[a.id].reduce((s, o) => s + getWinRate(o), 0) / (state.opponents[a.id].length || 1);
    const buchB = state.opponents[b.id].reduce((s, o) => s + getWinRate(o), 0) / (state.opponents[b.id].length || 1);
    return buchB - buchA;
  });
}

function fillChoiceCard(btn, iconSvg, tag, title, desc, onClick) {
  btn.classList.remove('selected');
  btn.innerHTML = `
    <div class="choice-stage">${iconSvg}</div>
    <div class="choice-body">
      <div class="choice-tag">${tag}</div>
      <div class="choice-title">${title}</div>
      <div class="choice-desc">${desc}</div>
      <div class="choice-cta">Select →</div>
    </div>
  `;
  btn.onclick = () => {
    btn.classList.add('selected');
    setTimeout(onClick, 180);
  };
}

function renderStep() {
  const current = state.step + 1;
  el('stepCounter').textContent = `${current} / ${TOTAL_STEPS}`;
  el('progressFill').style.width = `${(state.step / TOTAL_STEPS) * 100}%`;
  el('btnStepBack').textContent = state.step === 0 ? '← Start' : '← Back';

  if (state.step < PHASE1_ROUNDS) {
    if (state.queue.length === 0) state.queue = generateWave();
    const [idA, idB] = state.queue[0];
    const catA = CATEGORIES.find((c) => c.id === idA);
    const catB = CATEGORIES.find((c) => c.id === idB);

    el('phaseLabel').textContent = 'PHASE 01';
    el('headerStatus').textContent = `INDEXING ${current}/${TOTAL_STEPS}`;
    el('promptTitle').textContent = 'Which item feels more aligned with your taste?';
    el('promptSub').textContent = 'Tap the option that appeals to you first.';

    fillChoiceCard(el('choiceA'), catA.icon, catA.tag, catA.name, catA.desc, () => pickPhase1(idA, idB, idA));
    fillChoiceCard(el('choiceB'), catB.icon, catB.tag, catB.name, catB.desc, () => pickPhase1(idA, idB, idB));
  } else {
    const drillIdx = state.step - PHASE1_ROUNDS;
    const catIdx = Math.floor(drillIdx / 3);
    const qIdx = drillIdx % 3;
    const cat = state.top3[catIdx];
    const q = cat.drill[qIdx];

    el('phaseLabel').textContent = 'PHASE 02';
    el('headerStatus').textContent = `REFINING ${current}/${TOTAL_STEPS}`;
    el('promptTitle').textContent = `${cat.name}: ${q.q}`;
    el('promptSub').textContent = 'Select the finish or style that fits you best.';

    fillChoiceCard(el('choiceA'), cat.icon, 'OPTION A', q.a.label, q.a.desc, () => pickPhase2(cat.id, q.q, q.a.value));
    fillChoiceCard(el('choiceB'), cat.icon, 'OPTION B', q.b.label, q.b.desc, () => pickPhase2(cat.id, q.q, q.b.value));
  }
}

function pickPhase1(idA, idB, winnerId) {
  pushHistory();
  state.queue.shift();
  state.wins[winnerId] += 1;
  state.played[pairKey(idA, idB)] = winnerId;
  state.opponents[idA].push(idB);
  state.opponents[idB].push(idA);
  state.step += 1;

  if (state.step === PHASE1_ROUNDS) {
    state.top3 = computeRankings().slice(0, 3);
    state.top3.forEach((c) => { state.blueprints[c.id] = []; });
  }
  renderStep();
  saveProgress();
}

async function pickPhase2(catId, qLabel, chosenValue) {
  pushHistory();
  state.blueprints[catId].push({ q: qLabel, a: chosenValue });
  state.step += 1;
  if (state.step >= TOTAL_STEPS) {
    await submitCalibrationAndGoToEnvelope();
  } else {
    renderStep();
    saveProgress();
  }
}

async function submitCalibrationAndGoToEnvelope() {
  const ranked = computeRankings();
  const allAns = Object.values(state.blueprints).flat().map((x) => x.a).join(' ').toLowerCase();
  let archetype = 'Precision Modernist';
  if (allAns.includes('leather') || allAns.includes('analog') || allAns.includes('oud') || allAns.includes('woody')) {
    archetype = 'Tactile Classicist';
  } else if (allAns.includes('matte') || allAns.includes('minimal')) {
    archetype = 'Architectural Minimalist';
  }

  const payload = {
    name: state.name || 'Dad',
    archetype,
    rankings: ranked.map((c) => ({ id: c.id, name: c.name, wins: state.wins[c.id] })),
    top3Blueprints: state.top3.map((c) => ({ category: c.name, specs: state.blueprints[c.id] }))
  };

  try {
    await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.error('Failed to save session:', err);
  }

  el('headerStatus').textContent = 'EDITION READY';
  await fetchConfig();
  showScreen('screenEnvelope');
  saveProgress();
  showToast('Calibration complete — a sealed edition awaits');
}

/* ==================== STAGE 2: ENVELOPE & TIMER ==================== */
async function fetchConfig() {
  try {
    const res = await fetch('/api/config');
    const data = await res.json();
    if (data.unlockAt) state.unlockAt = new Date(data.unlockAt);
  } catch (err) {
    console.error('Config fetch failed:', err);
  }
  updateCountdown();
}

function updateCountdown() {
  const now = new Date();
  const diff = state.unlockAt.getTime() - now.getTime();

  if (diff <= 0) {
    state.isUnlocked = true;
    el('cdDays').textContent = '00';
    el('cdHours').textContent = '00';
    el('cdMins').textContent = '00';
    el('cdSecs').textContent = '00';
    el('sealIcon').textContent = '✨';
    el('waxSeal').classList.add('unlocked');
    el('envelopeHint').textContent = 'Unlocked — tap the sealed envelope to open!';
  } else {
    state.isUnlocked = false;
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el('cdDays').textContent = String(d).padStart(2, '0');
    el('cdHours').textContent = String(h).padStart(2, '0');
    el('cdMins').textContent = String(m).padStart(2, '0');
    el('cdSecs').textContent = String(s).padStart(2, '0');
    el('sealIcon').textContent = '🔒';
    el('waxSeal').classList.remove('unlocked');
    el('envelopeHint').textContent = `Unlocks on ${state.unlockAt.toLocaleString()}`;
  }
}

el('envelopeWrapper').addEventListener('click', () => {
  const wrap = el('envelopeWrapper');
  if (!state.isUnlocked) {
    wrap.classList.remove('shake');
    void wrap.offsetWidth;
    wrap.classList.add('shake');
    showToast('Just a little more suspense — locked until release time!');
    return;
  }
  openBirthdayExperience();
});

async function openBirthdayExperience() {
  const wrap = el('envelopeWrapper');
  wrap.classList.add('opening');
  fireParticles(90);
  await loadPhotos();
  setTimeout(() => {
    el('brandText').innerHTML = 'EDITION <span>//</span> 1974';
    el('headerStatus').textContent = '52ND BIRTHDAY';
    showScreen('screenBirthday');
    saveProgress();
    wrap.classList.remove('opening');
  }, 850);
}

/* ==================== STAGE 3: CHRONOMETER, PHOTOS & WISH ==================== */
function updateChronometer() {
  const diffMs = Date.now() - BIRTH_DATE.getTime();
  const secs = Math.floor(diffMs / 1000);
  const hours = Math.floor(secs / 3600);
  const days = Math.floor(hours / 24);
  el('chronoYears').textContent = '52';
  el('chronoDays').textContent = days.toLocaleString();
  el('chronoHours').textContent = hours.toLocaleString();
  el('chronoSecs').textContent = secs.toLocaleString();
}

async function loadPhotos() {
  try {
    const res = await fetch('/api/photos');
    state.photos = await res.json();
  } catch {
    state.photos = [];
  }
  renderGallery();
}

function renderGallery() {
  const grid = el('photoGallery');
  if (!state.photos.length) {
    grid.innerHTML = `<p class="meta-note" style="grid-column:1/-1; text-align:center;">Photos added in Creator Studio will appear here.</p>`;
    return;
  }
  grid.innerHTML = state.photos.map((p, i) => `
    <div class="photo-card" onclick="openLightbox(${i})">
      <img src="${p.dataUrl}" alt="${p.caption || 'Memory'}" loading="lazy" />
      <div class="photo-meta">
        ${p.year ? `<div class="photo-year">${p.year}</div>` : ''}
        <div>${p.caption || 'Captured Moment'}</div>
      </div>
    </div>
  `).join('');
}

window.openLightbox = function (idx) {
  state.lightboxIdx = idx;
  updateLightbox();
  el('lightboxModal').classList.add('open');
};

function updateLightbox() {
  const p = state.photos[state.lightboxIdx];
  if (!p) return;
  el('lightboxImg').src = p.dataUrl;
  el('lightboxCaption').textContent = [p.year, p.caption].filter(Boolean).join(' — ');
}

el('lbClose').onclick = () => el('lightboxModal').classList.remove('open');
el('lbPrev').onclick = () => {
  state.lightboxIdx = (state.lightboxIdx - 1 + state.photos.length) % state.photos.length;
  updateLightbox();
};
el('lbNext').onclick = () => {
  state.lightboxIdx = (state.lightboxIdx + 1) % state.photos.length;
  updateLightbox();
};

// Mobile swipe support inside Lightbox
let lbTouchStartX = 0;
el('lightboxModal').addEventListener('touchstart', (e) => {
  lbTouchStartX = e.changedTouches[0].screenX;
}, { passive: true });
el('lightboxModal').addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].screenX - lbTouchStartX;
  if (Math.abs(dx) > 45 && state.photos.length > 1) {
    if (dx < 0) el('lbNext').click();
    else el('lbPrev').click();
  }
}, { passive: true });

let wishMade = false;
el('btnWish').addEventListener('click', () => {
  wishMade = !wishMade;
  if (wishMade) {
    el('candleFlame').classList.add('out');
    el('wishMessage').textContent = 'May every wish you hold come true this year, Dad.';
    el('btnWish').textContent = 'Relight Candle';
    fireParticles(110);
  } else {
    el('candleFlame').classList.remove('out');
    el('wishMessage').textContent = 'Close your eyes, make a wish, and tap below.';
    el('btnWish').textContent = 'Make a Wish';
  }
});

el('btnCelebrate').addEventListener('click', () => launchFireworksShow());

/* ==================== FULL-PAGE EMERALD, CHROME & GOLD FIREWORKS ==================== */
const canvas = el('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let rockets = [];

const FIREWORK_PALETTES = [
  ['#34d399', '#10b981', '#a7f3d0', '#ffffff'],
  ['#ffffff', '#d8eae2', '#9fb4ab', '#6ee7b7'],
  ['#fde68a', '#fbbf24', '#34d399', '#ffffff'],
  ['#6ee7b7', '#059669', '#e2f3ec', '#fde68a']
];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function spawnRocket(customX) {
  const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
  const startX = customX !== undefined
    ? customX
    : canvas.width * (0.12 + Math.random() * 0.76);
  const targetY = canvas.height * (0.14 + Math.random() * 0.36);

  rockets.push({
    x: startX,
    y: canvas.height + 10,
    vx: (Math.random() - 0.5) * 2.4,
    vy: -(11 + Math.random() * 4.5),
    targetY,
    palette,
    trail: []
  });
}

function detonateFirework(x, y, palette) {
  if (particles.length > 900) particles.splice(0, 250);

  const sparkCount = 68;
  for (let i = 0; i < sparkCount; i++) {
    const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.14;
    const isOuterRing = i % 2 === 0;
    const speed = isOuterRing
      ? 4.2 + Math.random() * 3.8
      : 1.6 + Math.random() * 2.6;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: isOuterRing ? Math.random() * 2.4 + 1.4 : Math.random() * 1.8 + 1,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1,
      decay: 0.012 + Math.random() * 0.01,
      gravity: 0.075,
      drag: 0.965,
      twinkle: Math.random() > 0.45,
      trail: []
    });
  }
}

function launchFireworksShow() {
  spawnRocket(canvas.width * 0.22);
  setTimeout(() => spawnRocket(canvas.width * 0.5), 140);
  setTimeout(() => spawnRocket(canvas.width * 0.78), 280);

  for (let i = 0; i < 12; i++) {
    setTimeout(() => spawnRocket(), 450 + i * 240);
  }
}

function fireParticles(count = 70) {
  const colors = ['#34d399', '#10b981', '#a7f3d0', '#eef5f2', '#fde68a'];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.65) * 13,
      r: Math.random() * 3.5 + 1.8,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: 0.018,
      gravity: 0.2,
      drag: 0.98,
      twinkle: false,
      trail: []
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = 'lighter';

  rockets = rockets.filter((r) => {
    r.trail.push({ x: r.x, y: r.y });
    if (r.trail.length > 8) r.trail.shift();

    r.x += r.vx;
    r.y += r.vy;
    r.vy += 0.16;

    for (let i = 0; i < r.trail.length; i++) {
      const pt = r.trail[i];
      ctx.globalAlpha = (i / r.trail.length) * 0.65;
      ctx.fillStyle = r.palette[0];
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
    ctx.fill();

    if (r.vy >= -1.2 || r.y <= r.targetY) {
      detonateFirework(r.x, r.y, r.palette);
      return false;
    }
    return true;
  });

  particles = particles.filter((p) => p.alpha > 0.02);
  particles.forEach((p) => {
    p.trail.push({ x: p.x, y: p.y });
    if (p.trail.length > 5) p.trail.shift();

    p.vx *= p.drag;
    p.vy *= p.drag;
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= p.decay;

    if (p.trail.length > 1) {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.r * 0.75;
      ctx.globalAlpha = Math.max(0, p.alpha * 0.45);
      ctx.beginPath();
      ctx.moveTo(p.trail[0].x, p.trail[0].y);
      for (let i = 1; i < p.trail.length; i++) {
        ctx.lineTo(p.trail[i].x, p.trail[i].y);
      }
      ctx.stroke();
    }

    const flickerAlpha = p.twinkle && Math.random() > 0.7 ? p.alpha * 0.4 : p.alpha;
    ctx.globalAlpha = Math.max(0, flickerAlpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ==================== CREATOR STUDIO (faith2026) ==================== */
let tapCount = 0;
let tapTimer = null;

el('secretTrigger').addEventListener('click', () => {
  tapCount++;
  clearTimeout(tapTimer);
  if (tapCount >= 4) {
    tapCount = 0;
    openPinPrompt();
  } else {
    tapTimer = setTimeout(() => { tapCount = 0; }, 3000);
  }
});

function openPinPrompt() {
  el('adminModal').classList.add('open');
  el('adminBody').innerHTML = `
    <div style="max-width:340px; margin:16px auto; text-align:center;">
      <p class="subtitle" style="margin-bottom:14px;">Enter Creator Passcode</p>
      <input id="pinInput" class="glass-input" type="password" placeholder="Passcode" style="margin-bottom:12px;" />
      <button id="btnUnlockAdmin" class="btn-primary" style="width:100%;">Unlock Studio</button>
    </div>
  `;
  const check = () => {
    if (el('pinInput').value.trim() === ADMIN_PIN) {
      renderCreatorStudio();
    } else {
      showToast('Incorrect passcode');
    }
  };
  el('btnUnlockAdmin').onclick = check;
  el('pinInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  setTimeout(() => el('pinInput').focus(), 100);
}

async function renderCreatorStudio() {
  const nav = `
    <div class="tab-bar">
      <button class="tab-btn ${state.adminTab === 'insights' ? 'active' : ''}" onclick="switchAdminTab('insights')">Gift Insights</button>
      <button class="tab-btn ${state.adminTab === 'timer' ? 'active' : ''}" onclick="switchAdminTab('timer')">Opening Timer</button>
      <button class="tab-btn ${state.adminTab === 'photos' ? 'active' : ''}" onclick="switchAdminTab('photos')">Photo Gallery</button>
      <button class="tab-btn" onclick="jumpToEnvelope()">View Envelope</button>
      <button class="tab-btn" onclick="previewBirthday()">Preview Birthday</button>
      <button class="tab-btn" onclick="resetDeviceProgress()">Reset Start</button>
    </div>
    <div id="adminTabContent"><p class="meta-note">Loading from MongoDB...</p></div>
  `;
  el('adminBody').innerHTML = nav;

  if (state.adminTab === 'insights') await renderInsightsTab();
  else if (state.adminTab === 'timer') await renderTimerTab();
  else if (state.adminTab === 'photos') await renderPhotosTab();
}

window.switchAdminTab = function (tab) {
  state.adminTab = tab;
  renderCreatorStudio();
};

window.jumpToEnvelope = async function () {
  el('adminModal').classList.remove('open');
  await fetchConfig();
  el('brandText').innerHTML = 'AURA <span>//</span> INDEX';
  el('headerStatus').textContent = 'EDITION READY';
  showScreen('screenEnvelope');
  saveProgress();
};

window.previewBirthday = async function () {
  el('adminModal').classList.remove('open');
  await loadPhotos();
  el('brandText').innerHTML = 'EDITION <span>//</span> 1974';
  el('headerStatus').textContent = 'CREATOR PREVIEW';
  showScreen('screenBirthday');
  saveProgress();
};

window.resetDeviceProgress = function () {
  el('adminModal').classList.remove('open');
  resetQuiz();
  clearProgress();
  el('brandText').innerHTML = 'AURA <span>//</span> INDEX';
  el('headerStatus').textContent = 'CALIBRATION READY';
  showScreen('screenWelcome');
  showToast('Device progress reset to start');
};

async function renderInsightsTab() {
  const box = el('adminTabContent');
  try {
    const res = await fetch('/api/sessions');
    const sessions = await res.json();
    if (!sessions.length) {
      box.innerHTML = `<p class="subtitle" style="text-align:center;">No saved AURA sessions in MongoDB yet.</p>`;
      return;
    }
    box.innerHTML = sessions.map((s) => `
      <div class="session-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <strong style="color:#fff;">${s.name}</strong>
            <span style="color:var(--text-muted); font-size:0.78rem; margin-left:8px;">${new Date(s.createdAt).toLocaleString()}</span>
          </div>
          <button class="btn-secondary" style="min-height:32px; padding:4px 12px;" onclick="deleteSession('${s._id}')">Delete</button>
        </div>
        <div class="rank-list">
          ${s.rankings.map((r, i) => `<div class="rank-pill"><strong>#${i + 1}</strong> ${r.name} (${r.wins}W)</div>`).join('')}
        </div>
        ${s.top3Blueprints.map((b, i) => `
          <div class="blueprint-box">
            <strong>Top #${i + 1}: ${b.category}</strong><br/>
            ${b.specs.map((sp) => `• ${sp.q}: <em>${sp.a}</em>`).join('<br/>')}
          </div>
        `).join('')}
      </div>
    `).join('');
  } catch {
    box.innerHTML = `<p class="meta-note">Could not load sessions from server.</p>`;
  }
}

window.deleteSession = async function (id) {
  await fetch(`/api/sessions/${id}`, { method: 'DELETE' });
  showToast('Session deleted');
  renderInsightsTab();
};

async function renderTimerTab() {
  await fetchConfig();
  const localIso = new Date(state.unlockAt.getTime() - state.unlockAt.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);

  el('adminTabContent').innerHTML = `
    <div class="session-card">
      <div class="input-label">Current Envelope Opening Time</div>
      <p style="color:#fff; margin-bottom:14px;">${state.unlockAt.toLocaleString()}</p>
      <label class="input-label" for="customUnlockInput">Set Custom Date &amp; Time</label>
      <input id="customUnlockInput" class="glass-input" type="datetime-local" value="${localIso}" style="margin-bottom:12px;" />
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <button class="btn-primary" id="btnSaveTime" type="button">Save Opening Time</button>
        <button class="btn-secondary" id="btnUnlockNow" type="button">Unlock Immediately</button>
        <button class="btn-secondary" id="btnTest2Min" type="button">+2 Min Test</button>
        <button class="btn-secondary" id="btnDefaultTime" type="button">Default Nov 30 • 9:00 AM</button>
      </div>
    </div>
  `;

  async function saveTime(isoStr) {
    await fetch('/api/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unlockAt: isoStr })
    });
    await fetchConfig();
    showToast('Opening time updated in MongoDB');
    renderTimerTab();
  }

  el('btnSaveTime').onclick = () => saveTime(new Date(el('customUnlockInput').value).toISOString());
  el('btnUnlockNow').onclick = () => saveTime(new Date(Date.now() - 5000).toISOString());
  el('btnTest2Min').onclick = () => saveTime(new Date(Date.now() + 120000).toISOString());
  el('btnDefaultTime').onclick = () => saveTime(DEFAULT_UNLOCK_ISO);
}

/* ==================== PHOTO GALLERY MANAGER + REORDERING ==================== */
async function renderPhotosTab() {
  await loadPhotos();
  renderPhotosListUI();
}

function renderPhotosListUI() {
  const total = state.photos.length;
  el('adminTabContent').innerHTML = `
    <div class="session-card">
      <div class="input-label">Add New Birthday Photo (Compressed &amp; Saved to MongoDB)</div>
      <input id="photoFile" class="glass-input" type="file" accept="image/*" style="margin-bottom:10px;" />
      <input id="photoCaption" class="glass-input" type="text" placeholder="Caption (e.g. Family Dinner)" style="margin-bottom:10px;" />
      <input id="photoYear" class="glass-input" type="text" placeholder="Year (e.g. 2024)" style="margin-bottom:12px;" />
      <button id="btnUploadPhoto" class="btn-primary" type="button">Upload Photo</button>
    </div>

    ${total > 1 ? `<p class="meta-note" style="margin-bottom:10px;">Use <strong>↑ / ↓</strong>, <strong>★ 1st</strong>, or drag cards to arrange the display order.</p>` : ''}

    <div class="gallery-grid" id="adminPhotoGrid">
      ${state.photos.map((p, idx) => `
        <div
          class="photo-card"
          draggable="true"
          ondragstart="onPhotoDragStart(${idx})"
          ondragover="onPhotoDragOver(event)"
          ondrop="onPhotoDrop(event, ${idx})"
          style="position:relative; cursor:grab;"
        >
          <div style="position:absolute; top:8px; left:8px; background:rgba(6,10,9,0.82); border:1px solid rgba(52,211,153,0.45); color:#34d399; font-family:'Space Grotesk',sans-serif; font-size:0.7rem; font-weight:700; padding:2px 8px; border-radius:999px;">
            #${idx + 1}
          </div>
          <img src="${p.dataUrl}" alt="${p.caption || 'Memory'}" />
          <div class="photo-meta">
            <div style="margin-bottom:8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${p.year ? `<span class="photo-year">${p.year} • </span>` : ''}${p.caption || 'Memory'}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:5px; align-items:center;">
              <button
                class="btn-secondary"
                style="min-height:30px; padding:2px 9px; font-size:0.72rem; opacity:${idx === 0 ? '0.35' : '1'};"
                ${idx === 0 ? 'disabled' : ''}
                onclick="movePhoto(${idx}, -1)"
                title="Move earlier"
              >↑</button>
              <button
                class="btn-secondary"
                style="min-height:30px; padding:2px 9px; font-size:0.72rem; opacity:${idx === total - 1 ? '0.35' : '1'};"
                ${idx === total - 1 ? 'disabled' : ''}
                onclick="movePhoto(${idx}, 1)"
                title="Move later"
              >↓</button>
              <button
                class="btn-secondary"
                style="min-height:30px; padding:2px 8px; font-size:0.65rem; opacity:${idx === 0 ? '0.35' : '1'};"
                ${idx === 0 ? 'disabled' : ''}
                onclick="movePhotoToTop(${idx})"
                title="Move to #1"
              >★ 1st</button>
              <button
                class="btn-secondary"
                style="min-height:30px; padding:2px 8px; font-size:0.65rem; margin-left:auto;"
                onclick="deletePhoto('${p._id}')"
              >Del</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  el('btnUploadPhoto').onclick = () => {
    const file = el('photoFile').files[0];
    if (!file) return showToast('Please choose an image first');
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = async () => {
        const c = document.createElement('canvas');
        const maxDim = 900;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = (h * maxDim) / w; w = maxDim; }
          else { w = (w * maxDim) / h; h = maxDim; }
        }
        c.width = w;
        c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        const dataUrl = c.toDataURL('image/jpeg', 0.78);

        await fetch('/api/photos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            dataUrl,
            caption: el('photoCaption').value.trim(),
            year: el('photoYear').value.trim()
          })
        });
        showToast('Photo saved to MongoDB');
        renderPhotosTab();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };
}

window.movePhoto = async function (index, direction) {
  const target = index + direction;
  if (target < 0 || target >= state.photos.length) return;
  const [moved] = state.photos.splice(index, 1);
  state.photos.splice(target, 0, moved);
  await savePhotoOrder();
};

window.movePhotoToTop = async function (index) {
  if (index <= 0 || index >= state.photos.length) return;
  const [moved] = state.photos.splice(index, 1);
  state.photos.unshift(moved);
  await savePhotoOrder();
};

window.onPhotoDragStart = function (index) {
  state.dragIdx = index;
};

window.onPhotoDragOver = function (event) {
  event.preventDefault();
};

window.onPhotoDrop = async function (event, dropIndex) {
  event.preventDefault();
  if (state.dragIdx === null || state.dragIdx === dropIndex) return;
  const [moved] = state.photos.splice(state.dragIdx, 1);
  state.photos.splice(dropIndex, 0, moved);
  state.dragIdx = null;
  await savePhotoOrder();
};

async function savePhotoOrder() {
  renderPhotosListUI();
  renderGallery();
  try {
    const orderedIds = state.photos.map((p) => p._id);
    const res = await fetch('/api/photos/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderedIds })
    });
    if (!res.ok) throw new Error('Reorder endpoint failed');
    showToast('Photo order saved');
  } catch (err) {
    console.error('Photo reorder save error:', err);
    showToast('Order updated locally — check server.js route');
  }
}

window.deletePhoto = async function (id) {
  await fetch(`/api/photos/${id}`, { method: 'DELETE' });
  showToast('Photo removed');
  renderPhotosTab();
};

/* ==================== NAVIGATION & INIT ==================== */
el('btnStart').addEventListener('click', () => {
  resetQuiz();
  state.name = el('participantName').value.trim();
  showScreen('screenMatchup');
  renderStep();
  saveProgress();
});

el('btnStepBack').addEventListener('click', stepBack);

el('btnBackToWelcome').addEventListener('click', () => {
  clearProgress();
  el('brandText').innerHTML = 'AURA <span>//</span> INDEX';
  el('headerStatus').textContent = 'CALIBRATION READY';
  showScreen('screenWelcome');
});

el('btnBackToEnvelope').addEventListener('click', async () => {
  await fetchConfig();
  el('brandText').innerHTML = 'AURA <span>//</span> INDEX';
  el('headerStatus').textContent = 'EDITION READY';
  showScreen('screenEnvelope');
  saveProgress();
});

el('btnCloseAdmin').addEventListener('click', () => el('adminModal').classList.remove('open'));
el('adminModal').addEventListener('click', (e) => {
  if (e.target === el('adminModal')) el('adminModal').classList.remove('open');
});

async function initApp() {
  updateChronometer();
  setInterval(updateCountdown, 1000);
  setInterval(updateChronometer, 1000);

  await fetchConfig();
  const restored = await restoreProgress();
  if (!restored) {
    showScreen('screenWelcome');
  }
}

initApp();