/* ═══════════════════════════════════════════════════════════
   BOUQUET D'AMOUR — app.js
   Full app logic: config, canvas roses, URL, gift, animations
═══════════════════════════════════════════════════════════ */

'use strict';

// ════════════════════════════════════════════════════════════
//  1. DATA & CONSTANTS
// ════════════════════════════════════════════════════════════

const ROSE_COLORS = [
  { name: 'Rouge passion',    hex: '#c0182c', meaning: 'Amour ardent & désir passionné' },
  { name: 'Rose romantique',  hex: '#e01878', meaning: 'Douceur, amour romantique & élégance' },
  { name: 'Rose poudré',      hex: '#f070a0', meaning: 'Tendresse, admiration & féminité' },
  { name: 'Blanc immaculé',   hex: '#f5ede0', meaning: 'Pureté, sincérité & nouveaux départs' },
  { name: 'Jaune soleil',     hex: '#e8c020', meaning: 'Amitié, joie & éclat du bonheur' },
  { name: 'Orange feu',       hex: '#e86825', meaning: 'Fascination, enthousiasme & désir' },
  { name: 'Violet mystique',  hex: '#8030c0', meaning: 'Enchantement, majesté & mystère' },
  { name: 'Corail vivant',    hex: '#f05060', meaning: 'Désir, énergie & enthousiasme vibrant' },
  { name: 'Bordeaux velouté', hex: '#7a1035', meaning: 'Beauté inconsciente & passion profonde' },
  { name: 'Lavande douce',    hex: '#8080d8', meaning: 'Amour à première vue & enchantement' },
];

const WRAP_COLORS = [
  { hex: '#1a0a14', name: 'Bordeaux nuit'   },
  { hex: '#0f1a30', name: 'Bleu minuit'     },
  { hex: '#182214', name: 'Vert forêt'      },
  { hex: '#4a1428', name: 'Cerise foncée'   },
  { hex: '#0c1c1a', name: 'Vert sapin'      },
  { hex: '#302214', name: 'Caramel brun'    },
  { hex: '#22203e', name: 'Indigo profond'  },
  { hex: '#3a0a08', name: 'Rouge brique'    },
  { hex: '#282a10', name: 'Olive mystique'  },
  { hex: '#161630', name: 'Bleu nuit'       },
];

const RIBBON_NAMES  = ['Or', 'Argent', 'Rouge', 'Rose fuchsia', 'Bordeaux', 'Bleu roi', 'Émeraude'];
const RIBBON_COLORS = ['#c09030', '#b8b8b8', '#c0202a', '#e0188a', '#800020', '#1840c0', '#108840'];

const BOW_LIST = ['🎀', '✨', '💝', '🌸', '🌟', '🎊', '💫'];

/** Rose meanings by quantity (ranges) */
const ROSE_MEANINGS = [
  { min:1,  max:1,   emoji:'💖', title:'Rose unique',         desc:'Je ne vois que toi — amour exclusif & total' },
  { min:2,  max:2,   emoji:'👫', title:'Deux âmes unies',     desc:'Nous deux, ensemble, à jamais' },
  { min:3,  max:3,   emoji:'❤️', title:'Je t\'aime',          desc:'Le message classique en trois mots, trois roses' },
  { min:4,  max:4,   emoji:'💕', title:'Rien ne nous séparera', desc:'Un engagement inébranlable' },
  { min:5,  max:5,   emoji:'🙏', title:'Je t\'aime sans réserve', desc:'Sincérité pure & amour véritable' },
  { min:6,  max:6,   emoji:'💓', title:'Veux-tu être mien ?', desc:'Une proposition douce et romantique' },
  { min:7,  max:7,   emoji:'💕', title:'Tendresse romantique', desc:'Un chiffre intime qui dit « je pense à toi »' },
  { min:8,  max:8,   emoji:'🌿', title:'Soutien & loyauté',   desc:'Je suis là pour toi, quoi qu\'il arrive' },
  { min:9,  max:9,   emoji:'🌺', title:'Amour éternel',       desc:'Notre amour durera toujours' },
  { min:10, max:10,  emoji:'✨', title:'Perfection',           desc:'Tu es parfait(e) à mes yeux' },
  { min:11, max:11,  emoji:'💗', title:'Tu es mon tout',      desc:'Tu comptes plus que tout au monde' },
  { min:12, max:12,  emoji:'👑', title:'Bouquet royal',       desc:'L\'amour dans sa plus belle expression classique' },
  { min:13, max:13,  emoji:'🌹', title:'Amour secret',        desc:'Un amour discret qui brûle en silence' },
  { min:14, max:14,  emoji:'🌹', title:'Fierté & admiration', desc:'Je suis fier(e) de t\'avoir à mes côtés' },
  { min:15, max:15,  emoji:'💐', title:'Excuse-moi',          desc:'Un pardon sincère et tout en tendresse' },
  { min:16, max:19,  emoji:'🌺', title:'Voyage romantique',   desc:'À chaque rose, un souvenir de nous deux' },
  { min:20, max:20,  emoji:'💝', title:'Sincérité profonde',  desc:'Mon cœur est entièrement sincère' },
  { min:21, max:24,  emoji:'💞', title:'Toi, toujours toi',  desc:'Chaque jour est plus beau avec toi' },
  { min:25, max:25,  emoji:'🎉', title:'Félicitations !',     desc:'Un bouquet pour célébrer tes succès' },
  { min:26, max:35,  emoji:'🌹', title:'Un mois de bonheur', desc:'Une rose pour chaque jour passé ensemble' },
  { min:36, max:36,  emoji:'💭', title:'Je pense à toi',     desc:'À chaque heure, une rose, une pensée' },
  { min:37, max:49,  emoji:'🌹', title:'Abondance d\'amour', desc:'Mon amour est aussi vaste que ce bouquet' },
  { min:50, max:50,  emoji:'👰', title:'50 — Amour d\'or',   desc:'Noces d\'or : un demi-siècle d\'amour' },
  { min:51, max:74,  emoji:'💐', title:'Extravagance romantique', desc:'Un amour qui déborde et ne se retient pas' },
  { min:75, max:75,  emoji:'🎊', title:'Respect & admiration', desc:'Mon admiration pour toi est sans limite' },
  { min:76, max:99,  emoji:'🌹', title:'Amour centuple',     desc:'Cent raisons de t\'aimer, presque toutes dites' },
  { min:100, max:100, emoji:'👑', title:'100 roses — Déclaration absolue', desc:'Amour inconditionnel, passionné, pour l\'éternité' },
];

// ════════════════════════════════════════════════════════════
//  2. STATE
// ════════════════════════════════════════════════════════════

let cfg = {
  nb: 7,
  rose: '#c0182c',
  wrap: '#1a0a14',
  ribbon: 0,
  bow: 0,
  from: '',
  to: '',
  msg: '',
};

let animId = null;
let giftOpened = false;

// ════════════════════════════════════════════════════════════
//  3. UI BUILDING
// ════════════════════════════════════════════════════════════

function buildUI() {
  // ── Rose color swatches
  const rsCont = document.getElementById('rose-swatches');
  ROSE_COLORS.forEach((c, i) => {
    const el = document.createElement('div');
    el.className = 'swatch' + (i === 0 ? ' active' : '');
    el.style.background = c.hex;
    el.title = c.name;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', c.name + ' — ' + c.meaning);
    el.onclick = () => {
      cfg.rose = c.hex;
      rsCont.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
      el.classList.add('active');
      updateColorMeaning(c);
      updateURL();
      updateWrapPreview();
    };
    rsCont.appendChild(el);
  });

  // ── Wrap color swatches
  const wsCont = document.getElementById('wrap-swatches');
  WRAP_COLORS.forEach((c, i) => {
    const el = document.createElement('div');
    el.className = 'swatch sq' + (i === 0 ? ' active' : '');
    el.style.background = c.hex;
    el.title = c.name;
    el.setAttribute('role', 'button');
    el.onclick = () => {
      cfg.wrap = c.hex;
      wsCont.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
      el.classList.add('active');
      updateURL();
      updateWrapPreview();
    };
    wsCont.appendChild(el);
  });

  // ── Ribbon chips
  const rbCont = document.getElementById('ribbon-chips');
  RIBBON_NAMES.forEach((name, i) => {
    const el = document.createElement('div');
    el.className = 'chip' + (i === 0 ? ' active' : '');
    el.textContent = name;
    el.onclick = () => {
      cfg.ribbon = i;
      rbCont.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      el.classList.add('active');
      updateURL();
      updateWrapPreview();
    };
    rbCont.appendChild(el);
  });

  // ── Bow chips
  const bwCont = document.getElementById('bow-chips');
  BOW_LIST.forEach((bow, i) => {
    const el = document.createElement('div');
    el.className = 'chip' + (i === 0 ? ' active' : '');
    el.textContent = bow;
    el.onclick = () => {
      cfg.bow = i;
      bwCont.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      el.classList.add('active');
      updateURL();
      updateWrapPreview();
    };
    bwCont.appendChild(el);
  });

  // Init displays
  updateRoseMeaning(cfg.nb);
  updateColorMeaning(ROSE_COLORS[0]);
  updateWrapPreview();
  initPetals();
  initCursor();
}

// ════════════════════════════════════════════════════════════
//  4. RANGE HANDLER
// ════════════════════════════════════════════════════════════

function onNbChange(el) {
  const min = +el.min, max = +el.max, val = +el.value;
  const pct = ((val - min) / (max - min) * 100).toFixed(1) + '%';
  el.style.setProperty('--pct', pct);
  document.getElementById('nb-val').textContent = val;
  cfg.nb = val;
  updateRoseMeaning(val);
  updateURL();
}

function updateRoseMeaning(n) {
  const m = ROSE_MEANINGS.find(r => n >= r.min && n <= r.max)
    || ROSE_MEANINGS[ROSE_MEANINGS.length - 1];
  document.getElementById('meaning-emoji').textContent = m.emoji;
  document.getElementById('meaning-title').textContent = m.title;
  document.getElementById('meaning-desc').textContent  = m.desc;

  // Animate in
  const box = document.getElementById('rose-meaning');
  box.style.opacity = '0';
  box.style.transform = 'translateY(4px)';
  setTimeout(() => {
    box.style.transition = 'opacity .35s ease, transform .35s ease';
    box.style.opacity = '1';
    box.style.transform = 'translateY(0)';
  }, 30);
}

function updateColorMeaning(colorObj) {
  document.getElementById('color-meaning-text').textContent =
    colorObj.name + ' — ' + colorObj.meaning;
  document.getElementById('color-dot').style.background = colorObj.hex;
  document.getElementById('color-dot').style.boxShadow = `0 0 8px ${colorObj.hex}`;
}

// ════════════════════════════════════════════════════════════
//  5. WRAP PREVIEW (mini box in panel)
// ════════════════════════════════════════════════════════════

function updateWrapPreview() {
  const rc = RIBBON_COLORS[cfg.ribbon];
  const set = (id, prop, val) => {
    const el = document.getElementById(id);
    if (el) el.style[prop] = val;
  };
  set('wp-body',   'background', cfg.wrap);
  set('wp-lid',    'background', cfg.wrap);
  set('wp-rv',     'background', rc);
  set('wp-rh',     'background', rc);
  set('wp-rv-lid', 'background', rc);
  set('wp-rh-lid', 'background', rc);
  const bow = document.getElementById('wp-bow');
  if (bow) bow.textContent = BOW_LIST[cfg.bow];
}

// ════════════════════════════════════════════════════════════
//  6. URL ENCODING / DECODING
// ════════════════════════════════════════════════════════════

function readInputs() {
  cfg.nb   = +document.getElementById('sl-nb').value;
  cfg.from = document.getElementById('inp-from').value.trim();
  cfg.to   = document.getElementById('inp-to').value.trim();
  cfg.msg  = document.getElementById('inp-msg').value.trim();

  // Update char count
  const msgEl = document.getElementById('inp-msg');
  const cc = document.getElementById('char-count');
  if (cc && msgEl) cc.textContent = msgEl.value.length;
}

function updateURL() {
  readInputs();
  const p = new URLSearchParams({
    nb:     cfg.nb,
    rose:   cfg.rose.replace('#', ''),
    wrap:   cfg.wrap.replace('#', ''),
    ribbon: cfg.ribbon,
    bow:    cfg.bow,
    from:   cfg.from,
    to:     cfg.to,
    msg:    cfg.msg,
  });
  const url = location.origin + location.pathname + '?' + p.toString();
  const el = document.getElementById('url-display');
  if (el) el.textContent = url;
  return url;
}

function copyURL() {
  const url = updateURL();
  navigator.clipboard.writeText(url)
    .then(() => showToast('🔗 Lien copié dans le presse-papier !'))
    .catch(() => showToast('⚠️ Impossible de copier'));
}

function loadFromURL() {
  const p = new URLSearchParams(location.search);
  if (!p.has('nb')) return false;

  cfg.nb     = Math.min(100, Math.max(1, parseInt(p.get('nb'))   || 7));
  cfg.rose   = '#' + (p.get('rose')   || 'c0182c');
  cfg.wrap   = '#' + (p.get('wrap')   || '1a0a14');
  cfg.ribbon = Math.min(RIBBON_NAMES.length - 1, parseInt(p.get('ribbon')) || 0);
  cfg.bow    = Math.min(BOW_LIST.length - 1,      parseInt(p.get('bow'))    || 0);
  cfg.from   = p.get('from') || '';
  cfg.to     = p.get('to')   || '';
  cfg.msg    = p.get('msg')  || '';

  // Apply to inputs
  const slNb = document.getElementById('sl-nb');
  if (slNb) {
    slNb.value = cfg.nb;
    const pct = ((cfg.nb - 1) / 99 * 100).toFixed(1) + '%';
    slNb.style.setProperty('--pct', pct);
    document.getElementById('nb-val').textContent = cfg.nb;
  }
  document.getElementById('inp-from').value = cfg.from;
  document.getElementById('inp-to').value   = cfg.to;
  document.getElementById('inp-msg').value  = cfg.msg;
  document.getElementById('char-count').textContent = cfg.msg.length;

  // Activate correct swatches & chips
  activateSwatchByHex('rose-swatches', ROSE_COLORS.map(c => c.hex), cfg.rose);
  activateSwatchByHex('wrap-swatches', WRAP_COLORS.map(c => c.hex), cfg.wrap);
  activateChipByIndex('ribbon-chips', cfg.ribbon);
  activateChipByIndex('bow-chips',    cfg.bow);

  // Update displays
  const roseObj = ROSE_COLORS.find(c => c.hex.toLowerCase() === cfg.rose.toLowerCase())
    || ROSE_COLORS[0];
  updateColorMeaning(roseObj);
  updateRoseMeaning(cfg.nb);
  updateWrapPreview();
  return true;
}

function activateSwatchByHex(containerId, arr, val) {
  const items = document.querySelectorAll('#' + containerId + ' .swatch');
  items.forEach((el, i) => {
    el.classList.toggle('active', !!arr[i] && arr[i].toLowerCase() === val.toLowerCase());
  });
}
function activateChipByIndex(containerId, idx) {
  document.querySelectorAll('#' + containerId + ' .chip')
    .forEach((el, i) => el.classList.toggle('active', i === idx));
}

// ════════════════════════════════════════════════════════════
//  7. NAVIGATION
// ════════════════════════════════════════════════════════════

function goTo(targetId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('screen--active'));
  const target = document.getElementById(targetId);
  if (target) target.classList.add('screen--active');
  if (targetId === 'screen-menu') updateURL();
}

// ════════════════════════════════════════════════════════════
//  8. HELP MODAL
// ════════════════════════════════════════════════════════════

function toggleHelp() {
  document.getElementById('help-modal').classList.toggle('open');
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const m = document.getElementById('help-modal');
    if (m.classList.contains('open')) m.classList.remove('open');
  }
});

// ════════════════════════════════════════════════════════════
//  9. PETAL RAIN
// ════════════════════════════════════════════════════════════

function initPetals() {
  const container = document.getElementById('petal-rain');
  const symbols = ['🌸', '🌹', '🌺', '❤️', '✨', '💕', '🌷', '🍃', '💞'];
  for (let i = 0; i < 28; i++) {
    const el = document.createElement('div');
    el.className = 'petal';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left            = Math.random() * 100 + 'vw';
    el.style.fontSize        = (.4 + Math.random() * .85) + 'rem';
    el.style.animationDuration = (7 + Math.random() * 11) + 's';
    el.style.animationDelay  = '-' + (Math.random() * 16) + 's';
    container.appendChild(el);
  }
}

// ════════════════════════════════════════════════════════════
//  10. CUSTOM CURSOR
// ════════════════════════════════════════════════════════════

function initCursor() {
  const cursor = document.getElementById('cursor-petal');
  if (!cursor) return;
  const symbols = ['🌹', '🌸', '✨', '💕', '🌺'];
  let symIdx = 0;
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
  document.addEventListener('click', () => {
    symIdx = (symIdx + 1) % symbols.length;
    cursor.textContent = symbols[symIdx];
  });
}

// ════════════════════════════════════════════════════════════
//  11. TOAST
// ════════════════════════════════════════════════════════════

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timeout);
  t._timeout = setTimeout(() => t.classList.remove('show'), 2400);
}

// ════════════════════════════════════════════════════════════
//  12. GIFT BOX
// ════════════════════════════════════════════════════════════

function setupGift() {
  giftOpened = false;
  const rc = RIBBON_COLORS[cfg.ribbon];

  const set = (id, prop, val) => { const el = document.getElementById(id); if (el) el.style[prop] = val; };
  set('g-body',    'background', cfg.wrap);
  set('g-lid',     'background', cfg.wrap);
  ['g-rib-v', 'g-rib-h', 'g-rib-v-lid', 'g-rib-h-lid'].forEach(id => set(id, 'background', rc));

  const bow = document.getElementById('g-bow');
  if (bow) bow.textContent = BOW_LIST[cfg.bow];

  const label = document.getElementById('gift-label');
  const toName = document.getElementById('gift-to-name');
  if (toName) toName.textContent = cfg.to || 'toi';
  if (label) {
    if (cfg.from && cfg.to) {
      label.innerHTML = `De <span class="gift-label__name">${cfg.from}</span> pour <span class="gift-label__name">${cfg.to}</span> 💝`;
    } else if (cfg.to) {
      label.innerHTML = `Pour <span class="gift-label__name">${cfg.to}</span> 💝`;
    } else if (cfg.from) {
      label.innerHTML = `De <span class="gift-label__name">${cfg.from}</span>, avec amour 💝`;
    } else {
      label.innerHTML = `Un cadeau pour <span class="gift-label__name">toi</span> 💝`;
    }
  }

  const ov = document.getElementById('gift-overlay');
  if (ov) { ov.style.opacity = '1'; ov.style.display = 'flex'; ov.style.pointerEvents = 'all'; }
  const scene = document.getElementById('gift-scene');
  if (scene) scene.classList.remove('opening');
}

function openGift() {
  if (giftOpened) return;
  giftOpened = true;
  const scene = document.getElementById('gift-scene');
  if (scene) scene.classList.add('opening');
  setTimeout(() => {
    const ov = document.getElementById('gift-overlay');
    if (ov) { ov.style.opacity = '0'; ov.style.pointerEvents = 'none'; }
    setTimeout(() => {
      if (ov) ov.style.display = 'none';
    }, 900);
  }, 1100);
}

// ════════════════════════════════════════════════════════════
//  13. LAUNCH BOUQUET
// ════════════════════════════════════════════════════════════

function launchBouquet() {
  if (animId) cancelAnimationFrame(animId);
  const canvas = document.getElementById('bouquet-canvas');
  const wrap   = document.getElementById('canvas-wrap');
  canvas.width  = wrap.clientWidth  || 580;
  canvas.height = wrap.clientHeight || 660;

  // Reset UI
  const mb = document.getElementById('msg-bar');
  if (mb) { mb.classList.remove('show'); mb.textContent = ''; }
  const badge = document.getElementById('bouquet-badge');
  if (badge) { badge.classList.remove('show'); badge.textContent = ''; }

  setupGift();

  // Watch for gift to be opened
  const iv = setInterval(() => {
    if (document.getElementById('gift-overlay').style.display === 'none') {
      clearInterval(iv);
      drawBouquet();
    }
  }, 100);
}

// ════════════════════════════════════════════════════════════
//  14. CANVAS BOUQUET
// ════════════════════════════════════════════════════════════

function drawBouquet() {
  const canvas  = document.getElementById('bouquet-canvas');
  const ctx     = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  // Show message after delay
  setTimeout(() => {
    const mb = document.getElementById('msg-bar');
    if (!mb) return;
    let text = '';
    if (cfg.msg)  text += `"${cfg.msg}"`;
    if (cfg.from) text += (text ? ' \u2014 ' : '') + cfg.from + ' 🌹';
    if (text) { mb.textContent = text; mb.classList.add('show'); }
  }, 1000);

  // Show meaning badge
  setTimeout(() => {
    const badge = document.getElementById('bouquet-badge');
    if (!badge) return;
    const m = ROSE_MEANINGS.find(r => cfg.nb >= r.min && cfg.nb <= r.max)
      || ROSE_MEANINGS[ROSE_MEANINGS.length - 1];
    badge.textContent = m.emoji + ' ' + cfg.nb + ' roses — ' + m.title;
    badge.classList.add('show');
  }, 1500);

  const positions = computePositions(cfg.nb, W, H);
  const FRAMES    = Math.max(90, Math.min(220, 70 + cfg.nb * 1.2));
  let frame = 0;

  function loop() {
    ctx.clearRect(0, 0, W, H);
    const prog = Math.min(frame / FRAMES, 1);

    // Background glow
    paintBg(ctx, W, H);

    // Wrapping paper
    drawWrap(ctx, W, H, Math.max(0, (prog - .22) / .78));

    // Roses
    positions.forEach((pos, i) => {
      const delay = (i / positions.length) * 0.55;
      const bloom = clamp01((prog - delay) / (1 - delay));
      const sway  = 0;
      drawRose(ctx, pos.x, pos.y, pos.size, cfg.rose, bloom, pos.angle + sway, H);
    });

    frame++;
    if (prog < 1) {
      animId = requestAnimationFrame(loop);
    } else {
      // Sway loop
      (function swayLoop() {
        ctx.clearRect(0, 0, W, H);
        paintBg(ctx, W, H);
        drawWrap(ctx, W, H, 1);
        positions.forEach((pos, i) => {
          const t  = Date.now() * .0008;
          const sw = Math.sin(t + i * .72) * .022;
          drawRose(ctx, pos.x, pos.y, pos.size, cfg.rose, 1, pos.angle + sw, H);
        });
        animId = requestAnimationFrame(swayLoop);
      })();
    }
  }
  loop();
}

function paintBg(ctx, W, H) {
  const g = ctx.createRadialGradient(W / 2, H * .36, 0, W / 2, H * .36, W * .75);
  g.addColorStop(0, 'rgba(90,0,22,.22)');
  g.addColorStop(.5, 'rgba(40,0,10,.08)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

// ════════════════════════════════════════════════════════════
//  15. ROSE LAYOUT  — espacement garanti, zéro chevauchement
// ════════════════════════════════════════════════════════════

function computePositions(n, W, H) {
  if (n === 1) return [{ x: W / 2, y: H * .28, angle: 0, size: 1 }];

  // Taille de base par rose selon la quantité totale
  // On part du diamètre qu'on peut se permettre
  const maxW   = W * .88;
  const maxH   = H * .58;   // zone bouquet (haut du canvas)
  const area   = maxW * maxH;
  // On veut que chaque rose occupe ~ area/n, avec un min/max
  const unitR  = Math.sqrt(area / n / Math.PI) * .72;
  const roseR  = Math.max(12, Math.min(46, unitR)); // rayon en px de la fleur
  const step   = roseR * 2.15;                      // espacement centre à centre

  // Grille hexagonale centrée — meilleure densité sans chevauchement
  const positions = [];
  const cx = W / 2;
  const cy = H * .30;

  // Nombre de colonnes/rangées qu'on peut mettre
  const cols = Math.max(1, Math.floor(maxW / step));

  let placed = 0;
  let row = 0;

  while (placed < n) {
    const isOdd   = row % 2 === 1;
    const rowY    = cy - (Math.ceil(n / cols) * step * .5) + row * step * .82;
    const rowCols = Math.min(cols, n - placed);
    const rowW    = (rowCols - 1) * step;

    for (let col = 0; col < rowCols && placed < n; col++) {
      const x   = cx - rowW / 2 + col * step + (isOdd ? step * .5 : 0);
      const y   = rowY;
      // Angle légèrement incliné vers l'extérieur du centre
      const ang = (x - cx) / W * .3 + (Math.random() - .5) * .06;
      // Taille normalisée 0..1 (le drawRose multiplie par 27px)
      const sz  = roseR / 27;
      positions.push({ x, y, angle: ang, size: Math.max(.12, Math.min(1.05, sz)) });
      placed++;
    }
    row++;
  }

  // Centrage vertical du groupe dans la zone bouquet
  const ys = positions.map(p => p.y);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const groupH = maxY - minY || 1;
  const targetCenterY = H * .30;
  const shift = targetCenterY - (minY + groupH / 2);
  positions.forEach(p => { p.y += shift; });

  return positions;
}


// ════════════════════════════════════════════════════════════
//  16. DRAW WRAP — papier bouquet, seulement si nb >= 4
// ════════════════════════════════════════════════════════════
function drawWrap(ctx, W, H, prog) {
  if (cfg.nb < 4) return;
  if (prog <= 0) return;
  const p  = Math.min(prog, 1);
  const cx = W / 2;
  const rc = RIBBON_COLORS[cfg.ribbon];
  const bouquetW = Math.min(W * .38, Math.max(50, cfg.nb * 3.8));
  const gatherY  = H * .60;
  const baseY    = H * .87;
  const halfBase = bouquetW * .55 * p;
  const halfTop  = bouquetW * .17 * p;

  ctx.save();
  // Corps du papier (trapèze)
  ctx.beginPath();
  ctx.moveTo(cx - halfBase, baseY + 6);
  ctx.quadraticCurveTo(cx - halfBase - 8, baseY, cx - halfBase, baseY - 5);
  ctx.lineTo(cx - halfTop, gatherY);
  ctx.lineTo(cx + halfTop, gatherY);
  ctx.lineTo(cx + halfBase, baseY - 5);
  ctx.quadraticCurveTo(cx + halfBase + 8, baseY, cx + halfBase, baseY + 6);
  ctx.closePath();
  const pg = ctx.createLinearGradient(cx - halfBase, gatherY, cx + halfBase, baseY);
  pg.addColorStop(0,   shadeHex(cfg.wrap,  40));
  pg.addColorStop(.4,  cfg.wrap);
  pg.addColorStop(1,   shadeHex(cfg.wrap, -28));
  ctx.fillStyle = pg; ctx.globalAlpha = .93; ctx.fill();
  // Ombre latérale gauche
  ctx.beginPath();
  ctx.moveTo(cx - halfBase, baseY + 6);
  ctx.lineTo(cx - halfTop, gatherY);
  ctx.lineTo(cx - halfTop + halfTop * .4, gatherY);
  ctx.lineTo(cx - halfBase + halfBase * .25, baseY + 6);
  ctx.closePath();
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.globalAlpha = p; ctx.fill();
  // Plis
  ctx.globalAlpha = .05 * p; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
  for (let k = -1; k <= 1; k += 2) {
    ctx.beginPath();
    ctx.moveTo(cx + k * halfTop * .45, gatherY);
    ctx.lineTo(cx + k * halfBase * .44, baseY);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Ruban horizontal
  const ribY = gatherY + (baseY - gatherY) * .36;
  const ribW = halfTop + (halfBase - halfTop) * .36;
  ctx.lineWidth = 5; ctx.strokeStyle = rc;
  ctx.shadowColor = rc; ctx.shadowBlur = 5; ctx.lineCap = 'round';
  ctx.globalAlpha = p;
  ctx.beginPath(); ctx.moveTo(cx - ribW, ribY); ctx.lineTo(cx + ribW, ribY); ctx.stroke();
  ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  // Noeud
  if (p > .65) {
    const bp = (p - .65) / .35;
    ctx.globalAlpha = bp;
    ctx.save(); ctx.translate(cx, ribY); ctx.rotate(-.28);
    ctx.beginPath(); ctx.ellipse(-11, -7, 13*bp, 7*bp, 0, 0, Math.PI*2);
    ctx.fillStyle = shadeHex(rc, 22); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(cx, ribY); ctx.rotate(.28);
    ctx.beginPath(); ctx.ellipse(11, -7, 13*bp, 7*bp, 0, 0, Math.PI*2);
    ctx.fillStyle = shadeHex(rc, 22); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(cx, ribY, 6*bp, 0, Math.PI*2);
    ctx.fillStyle = shadeHex(rc, 38); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}


// ════════════════════════════════════════════════════════════
//  17. DRAW ROSE — spirale réaliste, pétales en bezier
// ════════════════════════════════════════════════════════════

/**
 * Trace un pétale de rose en forme de larme pointue en bas.
 * L   = longueur, W = largeur max (à mi-hauteur).
 * Origine = pointe basse. Pointe haute vers -Y.
 */
function drawPetal(ctx, L, W) {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  // côté droit
  ctx.bezierCurveTo( W * .85, -L * .18,  W * .90, -L * .60,  W * .28, -L * .92);
  // arrondi au sommet
  ctx.bezierCurveTo( W * .10, -L,        -W * .10, -L,        -W * .28, -L * .92);
  // côté gauche (symétrie)
  ctx.bezierCurveTo(-W * .90, -L * .60, -W * .85, -L * .18,   0,         0);
  ctx.closePath();
}

/**
 * Dessine une rose vue de dessus/face légèrement plongeante.
 * Pétales disposés en 4 tours de spirale serrée → aspect naturel.
 */
function drawRose(ctx, cx, cy, size, color, bloom, angle, H) {
  if (bloom <= 0) return;
  const b   = Math.min(bloom, 1);
  const R   = Math.max(3, 24 * size);
  const rgb = hexToRgb(color);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  // ══ TIGE ══
  const sLen = H * .50 * size;
  {
    const sg = ctx.createLinearGradient(0, 0, 3, sLen);
    sg.addColorStop(0,  '#3a9a60');
    sg.addColorStop(.5, '#2a7848');
    sg.addColorStop(1,  '#1a5030');
    ctx.save();
    ctx.strokeStyle = sg;
    ctx.lineWidth = Math.max(1.2, 3.6 * size * b);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(7*size, sLen*.20, -7*size, sLen*.55, 2*size, sLen);
    ctx.stroke();
    ctx.restore();
  }

  // ══ ÉPINE ══
  if (b > .6 && size > .38) {
    ctx.save();
    ctx.translate(5*size, sLen*.38); ctx.rotate(.7);
    ctx.beginPath();
    ctx.moveTo(0,0); ctx.lineTo(5*size,-3*size); ctx.lineTo(2*size,3*size);
    ctx.closePath();
    ctx.fillStyle = '#1c5535'; ctx.globalAlpha = .38*b; ctx.fill();
    ctx.restore(); ctx.globalAlpha = 1;
  }

  // ══ FEUILLES ══
  if (b > .22) {
    const lo = Math.min((b-.22)/.78, 1);
    [
      { tx:  11*size, ty: sLen*.40, rot:  .58 },
      { tx: -10*size, ty: sLen*.60, rot: -.52 },
    ].forEach(lf => {
      ctx.save();
      ctx.translate(lf.tx, lf.ty);
      ctx.rotate(lf.rot);
      const lL = 14*size*lo, lW = 6*size*lo;
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.bezierCurveTo( lW*.8, -lL*.25,  lW*.7, -lL*.8,  0, -lL);
      ctx.bezierCurveTo(-lW*.7, -lL*.8,  -lW*.8, -lL*.25,  0,  0);
      ctx.closePath();
      const lg = ctx.createLinearGradient(0,0,0,-lL);
      lg.addColorStop(0,  '#1a5028');
      lg.addColorStop(.5, '#2d8a4a');
      lg.addColorStop(1,  '#1a5028');
      ctx.fillStyle = lg; ctx.globalAlpha = .80*lo*b; ctx.fill();
      // nervure
      ctx.strokeStyle = 'rgba(0,35,12,.30)'; ctx.lineWidth = .7;
      ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-lL*.88); ctx.stroke();
      ctx.restore();
    });
    ctx.globalAlpha = 1;
  }

  // ══ SÉPALES ══
  if (b > .12) {
    const so = Math.min((b-.12)/.88, 1);
    const sR = R * .38 * so;
    for (let i = 0; i < 5; i++) {
      const sa = (i/5)*Math.PI*2 + .4;
      ctx.save();
      ctx.translate(Math.cos(sa)*sR*.28, Math.sin(sa)*sR*.28);
      ctx.rotate(sa + Math.PI*.5);
      drawPetal(ctx, sR*1.35, sR*.38);
      const sepG = ctx.createLinearGradient(0,0,0,-sR*1.35);
      sepG.addColorStop(0, '#2a7040'); sepG.addColorStop(1, '#1a5028');
      ctx.fillStyle = sepG; ctx.globalAlpha = .72*so*b; ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  // ══ PÉTALES en 4 couches spirales ══
  // La vraie astuce : chaque pétale est tourné d'un angle progressif
  // ET les couches externes s'ouvrent tôt, les internes en dernier → spirale naturelle
  
  // Paramètres : [nbPétales, longueur, largeur, orbitePx, angleDépart, alphaDe base]
  const petalDef = [
    // couche 0 : grands pétales extérieurs, très ouverts
    { n: 5,  L: R*1.10, W: R*.48, orb: R*.32, startA: 0,    openB: 0.0 },
    // couche 1 : pétales médians
    { n: 6,  L: R*.85,  W: R*.38, orb: R*.22, startA: .62,  openB: 0.2 },
    // couche 2 : pétales internes, moins ouverts
    { n: 6,  L: R*.62,  W: R*.28, orb: R*.12, startA: 1.20, openB: 0.4 },
    // couche 3 : cœur, pétales très serrés, presque fermés
    { n: 5,  L: R*.40,  W: R*.18, orb: R*.04, startA: 1.85, openB: 0.6 },
  ];

  petalDef.forEach((pd, li) => {
    // Cette couche n'apparaît qu'une fois le bloom suffisamment avancé
    const layerB = clamp01((b - pd.openB) / (1 - pd.openB + .001));
    if (layerB <= 0) return;

    for (let i = 0; i < pd.n; i++) {
      // Angle de base : chaque couche tourne d'un décalage, + la couche tourne légèrement
      const a = (i / pd.n) * Math.PI * 2 + pd.startA + li * .18;

      // Position du pétale sur son orbite
      const ox = Math.cos(a) * pd.orb;
      const oy = Math.sin(a) * pd.orb;

      // Ouverture : les pétales extérieurs sont couchés (scaleY proche de 1),
      // les internes sont dressés (scaleY petit = vu de tranche)
      // On interpole selon le bloom de la couche
      const tiltOpen  = [0.78, 0.60, 0.42, 0.25][li];
      const tiltClose = [0.30, 0.20, 0.12, 0.08][li];
      const scaleY = tiltClose + (tiltOpen - tiltClose) * layerB;

      // Variation naturelle par pétale (légères irrégularités)
      const vL = pd.L * (1 + .06*Math.sin(i*3.1 + li));
      const vW = pd.W * (1 + .05*Math.cos(i*2.3 + li));

      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(a + Math.PI * .5); // orienter le pétale vers l'extérieur
      ctx.scale(1, scaleY);         // effet de perspective / ouverture

      drawPetal(ctx, vL, vW);

      // Dégradé : base plus sombre, pointe plus claire (lumière venant du haut)
      const baseShade  = [-10, 0, 14, 28][li];
      const grd = ctx.createLinearGradient(0, 0, 0, -vL);
      grd.addColorStop(0,    rgbStr(clampRgb(rgb, baseShade - 18)));  // base foncée
      grd.addColorStop(.22,  color);                                   // couleur vraie
      grd.addColorStop(.65,  rgbStr(clampRgb(rgb, baseShade + 22)));  // milieu clair
      grd.addColorStop(1,    rgbStr(clampRgb(rgb, baseShade + 10)));  // pointe
      ctx.fillStyle   = grd;
      ctx.globalAlpha = (.88 - li * .04) * layerB;
      ctx.fill();

      // Nervure centrale (très fine)
      if (li < 3 && layerB > .5 && scaleY > .25) {
        ctx.strokeStyle = rgbStr(clampRgb(rgb, -35));
        ctx.lineWidth   = .5 / scaleY;   // compenser le scale
        ctx.globalAlpha = .16 * layerB;
        ctx.beginPath();
        ctx.moveTo(0, -vL * .06);
        ctx.lineTo(0, -vL * .82);
        ctx.stroke();
      }

      // Reflet de lumière (tache claire au tiers supérieur)
      if (scaleY > .2) {
        ctx.globalAlpha = .14 * layerB;
        ctx.fillStyle = 'rgba(255,255,255,.9)';
        ctx.beginPath();
        ctx.ellipse(vW * .15, -vL * .28, vW * .20, vL * .10 / scaleY, -.25, 0, Math.PI*2);
        ctx.fill();
      }

      ctx.restore();
    }
  });
  ctx.globalAlpha = 1;

  // ══ COEUR CENTRAL ══
  const cr = R * .16;
  const cBloom = clamp01((b - .55) / .45);
  if (cBloom > 0) {
    // Stigmates (grains jaunes)
    for (let i = 0; i < 9; i++) {
      const sa = (i/9)*Math.PI*2;
      ctx.save();
      ctx.translate(Math.cos(sa)*cr*.75, Math.sin(sa)*cr*.75);
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(.8, 1.3*size), 0, Math.PI*2);
      ctx.fillStyle = '#ddb030'; ctx.globalAlpha = .75*cBloom; ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    // Disque
    const cg = ctx.createRadialGradient(-cr*.22,-cr*.22,0, 0,0,cr);
    cg.addColorStop(0,  shadeHex(color, 82));
    cg.addColorStop(.5, shadeHex(color, 42));
    cg.addColorStop(1,  shadeHex(color,  8));
    ctx.beginPath(); ctx.arc(0,0,cr,0,Math.PI*2);
    ctx.fillStyle = cg; ctx.globalAlpha = cBloom; ctx.fill();
    // Éclat blanc
    ctx.beginPath(); ctx.arc(-cr*.20,-cr*.20,cr*.25,0,Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.globalAlpha = cBloom*.85; ctx.fill();
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function clampRgb({ r, g, b }, amt) {
  return {
    r: Math.max(0, Math.min(255, r + amt)),
    g: Math.max(0, Math.min(255, g + amt)),
    b: Math.max(0, Math.min(255, b + amt)),
  };
}
function rgbStr({ r, g, b }) { return `rgb(${r},${g},${b})`; }
function shadeHex(hex, amt) {
  return '#' + Object.values(clampRgb(hexToRgb(hex), amt))
    .map(v => v.toString(16).padStart(2, '0')).join('');
}
function clamp01(v) { return Math.max(0, Math.min(1, v)); }

// ════════════════════════════════════════════════════════════
//  19. BOOT
// ════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  buildUI();

  // Init range display
  const sl = document.getElementById('sl-nb');
  if (sl) {
    const pct = ((+sl.value - 1) / 99 * 100).toFixed(1) + '%';
    sl.style.setProperty('--pct', pct);
  }

  // Char counter live
  const msgEl = document.getElementById('inp-msg');
  if (msgEl) {
    msgEl.addEventListener('input', () => {
      const cc = document.getElementById('char-count');
      if (cc) cc.textContent = msgEl.value.length;
    });
  }

  // Load from URL if preset exists
  const fromURL = loadFromURL();
  if (fromURL) {
    goTo('screen-bouquet');
    launchBouquet();
  } else {
    updateURL();
  }
});
