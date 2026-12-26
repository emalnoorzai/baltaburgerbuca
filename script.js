/* ==========================================================================
   BALTA BURGER · İZMİR BUCA — 2.5D INTERACTIVE SHOWCASE ENGINE
   Zero external 3D engines · 60fps Parallax · Swipe + Keyboard + Modal Cart
========================================================================== */

const WHATSAPP_NUMBER = '905016243535'; // Balta Burger İzmir Buca
const SAUCE_PRICE = 20;

const BURGERS = [
  {
    id: 'kutuk',
    index: '01',
    category: '01 · DANA İMZA SERİSİ',
    word: 'KÜTÜK',
    name: 'Kütük Burger',
    subheadline: 'Köz Ateşi, Kasap Sucuk ve Çift Soslu Zirve',
    description:
      'Marine edilmiş ev yapımı dana burger köftesi, közlenmiş patlıcan, közlenmiş kasap sucuk, kapya biber, karamelize soğan, cheddar, Mexican & BBQ sos. Patates kızartması ile.',
    pills: ['Közlenmiş Kasap Sucuk', 'Köz Patlıcan & Kapya', 'Mexican & BBQ Sos'],
    stdLabel: '120 GR',
    xlLabel: 'XL 240 GR',
    priceStd: 575,
    priceXl: 670,
    heroImg: 'assets/kutuk-hero.png',
    accentImg: 'assets/accent-kutuk.png',
    palette: {
      primary: '#160B08',
      secondary: '#3D160D',
      accent: '#EA5822',
      text: '#FFF6ED'
    },
    accents: {
      back: [
        { top: '24%', left: '34%', size: 120, rotA: -14, rotB: -4, dur: 6.2, delay: '0s' },
        { top: '72%', left: '66%', size: 105, rotA: 12, rotB: 22, dur: 5.8, delay: '-1.4s' }
      ],
      front: [
        { top: '22%', left: '68%', size: 175, rotA: 6, rotB: 18, dur: 5.1, delay: '-0.6s' },
        { top: '76%', left: '33%', size: 155, rotA: -18, rotB: -6, dur: 4.8, delay: '-2.1s' }
      ]
    }
  },
  {
    id: 'kereste',
    index: '02',
    category: '02 · MANTAR & CHEDDAR KLASİĞİ',
    word: 'KERESTE',
    name: 'Kereste Burger',
    subheadline: 'Karamelize Mantar, Erimiş Cheddar ve Ranch Dengesi',
    description:
      'Marine edilmiş dana köftesi, sote karamelize mantar, karamelize soğan, bol cheddar peyniri, kremamsı ranch ve baharatlı Mexican sos, iceberg & kornişon. Patates kızartması ile.',
    pills: ['Karamelize Mantar', 'Erimiş Cheddar', 'Ranch & Mexican Sos'],
    stdLabel: '120 GR',
    xlLabel: 'XL 240 GR',
    priceStd: 555,
    priceXl: 655,
    heroImg: 'assets/kereste-hero.png',
    accentImg: 'assets/accent-kereste.png',
    palette: {
      primary: '#151008',
      secondary: '#38260E',
      accent: '#E5A024',
      text: '#FFF8EB'
    },
    accents: {
      back: [
        { top: '26%', left: '64%', size: 125, rotA: 8, rotB: 18, dur: 6.0, delay: '-0.5s' },
        { top: '74%', left: '36%', size: 110, rotA: -16, rotB: -6, dur: 5.4, delay: '-1.9s' }
      ],
      front: [
        { top: '24%', left: '31%', size: 168, rotA: -10, rotB: 4, dur: 4.9, delay: '-0.3s' },
        { top: '74%', left: '69%', size: 172, rotA: 10, rotB: 22, dur: 5.3, delay: '-1.7s' }
      ]
    }
  },
  {
    id: 'testere',
    index: '03',
    category: '03 · KÖZ ATEŞİ & ÇIRA SOS',
    word: 'TESTERE',
    name: 'Testere Burger',
    subheadline: 'İsli Köz Patlıcan ve İmza Çıra Sosunun Keskin Uyumu',
    description:
      'Marine edilmiş dana burger köftesi, isli közlenmiş patlıcan, közlenmiş kapya biber, karamelize soğan, imza Çıra sosu, Mexican sos, iceberg ve kornişon turşu. Patates kızartması ile.',
    pills: ['İmza Çıra Sosu', 'İsli Köz Patlıcan', 'Köz Kapya Biber'],
    stdLabel: '120 GR',
    xlLabel: 'XL 240 GR',
    priceStd: 550,
    priceXl: 650,
    heroImg: 'assets/testere-hero.png',
    accentImg: 'assets/accent-testere.png',
    palette: {
      primary: '#160A0F',
      secondary: '#3B1220',
      accent: '#E13C4E',
      text: '#FFF5F6'
    },
    accents: {
      back: [
        { top: '22%', left: '37%', size: 118, rotA: -12, rotB: 2, dur: 6.1, delay: '-0.8s' },
        { top: '70%', left: '65%', size: 112, rotA: 14, rotB: 26, dur: 5.6, delay: '-2.0s' }
      ],
      front: [
        { top: '23%', left: '69%', size: 176, rotA: 8, rotB: 20, dur: 5.0, delay: '-0.4s' },
        { top: '77%', left: '34%', size: 162, rotA: -20, rotB: -8, dur: 4.7, delay: '-1.5s' }
      ]
    }
  },
  {
    id: 'kurek',
    index: '04',
    category: '04 · MOSKOVİÇ ÖZEL SERİ',
    word: 'KÜREK',
    name: 'Kürek Burger',
    subheadline: 'Közlenmiş Kapya ve Efsane Moskoviç Sos Karakteri',
    description:
      'Marine edilmiş ev yapımı dana köftesi, karamelize soğan, közlenmiş kapya biber, özel Moskoviç sosu, baharatlı Mexican sos, çıtır iceberg ve kornişon turşu. Patates kızartması ile.',
    pills: ['Özel Moskoviç Sos', 'Közlenmiş Kapya', 'Karamelize Soğan'],
    stdLabel: '120 GR',
    xlLabel: 'XL 240 GR',
    priceStd: 550,
    priceXl: 650,
    heroImg: 'assets/kurek-hero.png',
    accentImg: 'assets/accent-kurek.png',
    palette: {
      primary: '#09140E',
      secondary: '#163624',
      accent: '#E87A24',
      text: '#F3FAF5'
    },
    accents: {
      back: [
        { top: '28%', left: '66%', size: 122, rotA: 6, rotB: 16, dur: 5.9, delay: '-1.1s' },
        { top: '75%', left: '36%', size: 108, rotA: -14, rotB: -4, dur: 6.3, delay: '-0.2s' }
      ],
      front: [
        { top: '21%', left: '32%', size: 166, rotA: -14, rotB: -2, dur: 4.8, delay: '-0.7s' },
        { top: '74%', left: '68%', size: 170, rotA: 10, rotB: 20, dur: 5.2, delay: '-1.8s' }
      ]
    }
  },
  {
    id: 'cira',
    index: '05',
    category: '05 · TAVUK İMZA SERİSİ',
    word: 'ÇIRA',
    name: 'Çıra Burger',
    subheadline: '160g Marine Tavuk Köftesi, Mantar ve Altın Cheddar',
    description:
      'Özel marine 160g tavuk burger köftesi, karamelize mantar, karamelize soğan, erimiş cheddar peyniri, imza Çıra & Mexican sos, iceberg marul ve kornişon. Patates kızartması ile.',
    pills: ['160g / 320g Tavuk', 'Karamelize Mantar', 'Çıra Sos & Cheddar'],
    stdLabel: '160 GR',
    xlLabel: 'XL 320 GR',
    priceStd: 540,
    priceXl: 625,
    heroImg: 'assets/cira-hero.png',
    accentImg: 'assets/accent-cira.png',
    palette: {
      primary: '#171109',
      secondary: '#422F10',
      accent: '#F2B632',
      text: '#FFFBF0'
    },
    accents: {
      back: [
        { top: '24%', left: '35%', size: 124, rotA: -12, rotB: 0, dur: 6.0, delay: '-0.4s' },
        { top: '73%', left: '64%', size: 114, rotA: 10, rotB: 22, dur: 5.5, delay: '-1.6s' }
      ],
      front: [
        { top: '24%', left: '69%', size: 178, rotA: 6, rotB: 18, dur: 5.0, delay: '-0.9s' },
        { top: '75%', left: '33%', size: 164, rotA: -16, rotB: -4, dur: 4.9, delay: '-2.2s' }
      ]
    }
  }
];

/* ==========================================================================
   STATE & DOM REFERENCES
========================================================================== */
let currentIndex = 0;
let currentSize = 'std'; // 'std' | 'xl'
let isTransitioning = false;

const els = {
  root: document.documentElement,
  preloader: document.getElementById('preloader'),
  navbar: document.getElementById('navbar'),
  heroStage: document.getElementById('hero'),
  stageWord: document.getElementById('stageWord'),
  layerWord: document.getElementById('layerWord'),
  layerHero: document.getElementById('layerHero'),
  planeBack: document.getElementById('planeBack'),
  planeFront: document.getElementById('planeFront'),
  heroFloatShell: document.getElementById('heroFloatShell'),
  heroImg: document.getElementById('heroImg'),
  heroFallback: document.getElementById('heroFallback'),
  fallbackFilename: document.getElementById('fallbackFilename'),
  infoPanel: document.getElementById('infoPanel'),
  infoEyebrow: document.getElementById('infoEyebrow'),
  infoHeadline: document.getElementById('infoHeadline'),
  infoSubheadline: document.getElementById('infoSubheadline'),
  infoDesc: document.getElementById('infoDesc'),
  infoPills: document.getElementById('infoPills'),
  infoPrice: document.getElementById('infoPrice'),
  btnSizeStd: document.getElementById('btnSizeStd'),
  btnSizeXl: document.getElementById('btnSizeXl'),
  previewList: document.getElementById('previewList'),
  thumbTrack: document.getElementById('thumbTrack'),
  counterCurrent: document.getElementById('counterCurrent'),
  counterTotal: document.getElementById('counterTotal'),
  progressFill: document.getElementById('progressFill'),
  catalogGrid: document.getElementById('catalogGrid'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  liveStatusPill: document.getElementById('liveStatusPill'),
  liveStatusText: document.getElementById('liveStatusText'),
  // Modal
  orderModal: document.getElementById('orderModal'),
  orderForm: document.getElementById('orderForm'),
  orderBurgerSelect: document.getElementById('orderBurgerSelect'),
  orderSizeSelect: document.getElementById('orderSizeSelect'),
  orderQtyInput: document.getElementById('orderQtyInput'),
  orderTypeSelect: document.getElementById('orderTypeSelect'),
  orderNameInput: document.getElementById('orderNameInput'),
  orderNoteInput: document.getElementById('orderNoteInput'),
  modalTotal: document.getElementById('modalTotal'),
  sauceChecks: document.getElementById('sauceChecks')
};

/* ==========================================================================
   PRELOADER & LIVE İZMİR OPENING HOURS BADGE
========================================================================== */
function initPreloader() {
  const dismiss = () => els.preloader.classList.add('is-done');
  window.setTimeout(dismiss, 1300);
  els.preloader.addEventListener('click', dismiss, { once: true });
}

function updateLiveBranchStatus() {
  try {
    const now = new Date();
    const hourStr = new Intl.DateTimeFormat('tr-TR', {
      timeZone: 'Europe/Istanbul',
      hour: '2-digit',
      hour12: false
    }).format(now);
    const hour = parseInt(hourStr, 10);
    // Open daily 11:00 - 02:00
    const isOpen = hour >= 11 || hour < 2;
    els.liveStatusPill.classList.toggle('is-closed', !isOpen);
    els.liveStatusText.textContent = isOpen
      ? 'Şu An Açık · 02:00’a Kadar'
      : 'Kapalı · 11:00’da Açılıyor';
  } catch {
    els.liveStatusText.textContent = '11:00 – 02:00';
  }
}

/* ==========================================================================
   BUILD STATIC UI COLLECTIONS (PREVIEW, THUMBS, CATALOG, MODAL SELECT)
========================================================================== */
function buildStaticUI() {
  els.counterTotal.textContent = String(BURGERS.length).padStart(2, '0');

  // Right Quick-Preview List
  els.previewList.innerHTML = BURGERS.map(
    (b, i) => `
      <li>
        <button type="button" class="preview-item ${i === 0 ? 'active' : ''}" data-index="${i}">
          <span>${b.index} · ${b.name}</span>
          <small>₺${b.priceStd}</small>
        </button>
      </li>
    `
  ).join('');

  // Bottom Circular Thumbnails
  els.thumbTrack.innerHTML = BURGERS.map(
    (b, i) => `
      <button
        type="button"
        class="thumb-btn ${i === 0 ? 'active' : ''}"
        data-index="${i}"
        aria-label="${b.name}"
        role="tab"
        aria-selected="${i === 0}"
      >
        <img src="${b.heroImg}" alt="${b.name}" onerror="this.style.opacity=0.25" />
      </button>
    `
  ).join('');

  // Below-the-Fold Catalog Grid
  els.catalogGrid.innerHTML = BURGERS.map(
    (b, i) => `
      <article
        class="burger-card"
        style="--card-primary:${b.palette.primary}; --card-secondary:${b.palette.secondary}; --card-accent:${b.palette.accent};"
      >
        <img
          class="card-cutout"
          src="${b.heroImg}"
          alt="${b.name}"
          loading="lazy"
          onerror="this.style.opacity=0.15"
        />
        <div>
          <span class="card-index">${b.category}</span>
          <h3>${b.name}</h3>
          <p class="card-summary">${b.description}</p>
        </div>
        <div class="card-footer">
          <div class="card-price">
            <strong>₺${b.priceStd}</strong>
            <small>${b.stdLabel} · ${b.xlLabel} ₺${b.priceXl}</small>
          </div>
          <button type="button" class="card-explore-btn" data-explore="${i}">
            İncele ↑
          </button>
        </div>
      </article>
    `
  ).join('');

  // Modal Select Options
  els.orderBurgerSelect.innerHTML = BURGERS.map(
    (b, i) => `<option value="${i}">${b.name} (${b.stdLabel} ₺${b.priceStd} / ${b.xlLabel} ₺${b.priceXl})</option>`
  ).join('');
}

/* ==========================================================================
   FLOATING 2.5D DEPTH PLANES RENDERER
========================================================================== */
function renderFloatingAccents(burger, animateIn = true) {
  const buildPlaneHTML = (items) =>
    items
      .map(
        (cfg) => `
        <div
          class="float-item ${animateIn ? 'is-hidden' : ''}"
          style="
            --top:${cfg.top};
            --left:${cfg.left};
            --size:${cfg.size}px;
            --rot-a:${cfg.rotA}deg;
            --rot-b:${cfg.rotB}deg;
            --dur:${cfg.dur}s;
            --delay:${cfg.delay};
          "
        >
          <img src="${burger.accentImg}" alt="" onerror="this.parentElement.remove()" />
        </div>
      `
      )
      .join('');

  els.planeBack.innerHTML = buildPlaneHTML(burger.accents.back);
  els.planeFront.innerHTML = buildPlaneHTML(burger.accents.front);

  if (animateIn) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelectorAll('.float-item.is-hidden').forEach((el) => {
          el.classList.remove('is-hidden');
        });
      });
    });
  }
}

/* ==========================================================================
   APPLY THEME & CONTENT TO HERO STAGE
========================================================================== */
function applySlideContent(burger) {
  // CSS Palette Variables
  els.root.style.setProperty('--theme-primary', burger.palette.primary);
  els.root.style.setProperty('--theme-secondary', burger.palette.secondary);
  els.root.style.setProperty('--theme-accent', burger.palette.accent);
  els.root.style.setProperty('--theme-text', burger.palette.text);

  // Oversized BG Word
  els.stageWord.textContent = burger.word;

  // Hero Image with graceful fallback
  els.heroFallback.hidden = true;
  els.heroImg.hidden = false;
  els.heroImg.src = burger.heroImg;
  els.heroImg.alt = burger.name;
  els.fallbackFilename.textContent = burger.heroImg;

  // Left Info Panel
  els.infoEyebrow.textContent = burger.category;
  els.infoHeadline.textContent = burger.name;
  els.infoSubheadline.textContent = burger.subheadline;
  els.infoDesc.textContent = burger.description;
  els.infoPills.innerHTML = burger.pills.map((p) => `<span class="spec-pill">${p}</span>`).join('');

  els.btnSizeStd.textContent = burger.stdLabel;
  els.btnSizeXl.textContent = burger.xlLabel;
  updateDisplayedPrice();

  // Counters, Progress, Active States
  els.counterCurrent.textContent = burger.index;
  els.progressFill.style.width = `${((currentIndex + 1) / BURGERS.length) * 100}%`;

  document.querySelectorAll('.preview-item').forEach((btn, i) => {
    btn.classList.toggle('active', i === currentIndex);
  });

  document.querySelectorAll('.thumb-btn').forEach((btn, i) => {
    const active = i === currentIndex;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function updateDisplayedPrice() {
  const burger = BURGERS[currentIndex];
  const price = currentSize === 'xl' ? burger.priceXl : burger.priceStd;
  els.infoPrice.textContent = `₺${price}`;
  els.btnSizeStd.classList.toggle('active', currentSize === 'std');
  els.btnSizeXl.classList.toggle('active', currentSize === 'xl');
}

/* ==========================================================================
   SYNCHRONIZED SLIDE TRANSITION ENGINE
========================================================================== */
function goToSlide(targetIndex, direction = null) {
  const nextIndex = (targetIndex + BURGERS.length) % BURGERS.length;
  if (nextIndex === currentIndex || isTransitioning) return;

  isTransitioning = true;
  const dir = direction || (nextIndex > currentIndex ? 'next' : 'prev');
  const exitClass = dir === 'next' ? 'is-exiting-next' : 'is-exiting-prev';
  const enterClass = dir === 'next' ? 'is-entering-next' : 'is-entering-prev';

  // Phase 1: Exit current elements simultaneously
  els.stageWord.classList.add(exitClass);
  els.heroFloatShell.classList.add(exitClass);
  els.infoPanel.classList.add('is-updating');
  document.querySelectorAll('.float-item').forEach((el) => el.classList.add('is-hidden'));

  window.setTimeout(() => {
    currentIndex = nextIndex;
    const nextBurger = BURGERS[currentIndex];

    // Phase 2: Swap content & stage entry positions
    els.stageWord.classList.remove(exitClass);
    els.heroFloatShell.classList.remove(exitClass);
    els.stageWord.classList.add(enterClass);
    els.heroFloatShell.classList.add(enterClass);

    applySlideContent(nextBurger);
    renderFloatingAccents(nextBurger, true);

    // Force reflow before animating in
    void els.heroFloatShell.offsetWidth;

    requestAnimationFrame(() => {
      els.stageWord.classList.remove(enterClass);
      els.heroFloatShell.classList.remove(enterClass);
      els.infoPanel.classList.remove('is-updating');
    });

    window.setTimeout(() => {
      isTransitioning = false;
    }, 460);
  }, 300);
}

/* ==========================================================================
   SMOOTH 60FPS MOUSE-MOVE PARALLAX (RESPECTS REDUCED MOTION)
========================================================================== */
function initParallax() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;

  els.heroStage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = els.heroStage.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  els.heroStage.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
  });

  function tick() {
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;

    els.layerWord.style.transform = `translate3d(${curX * -10}px, ${curY * -6}px, 0)`;
    els.planeBack.style.transform = `translate3d(${curX * -18}px, ${curY * -12}px, 0)`;
    els.layerHero.style.transform = `translate3d(${curX * 16}px, ${curY * 12}px, 0)`;
    els.planeFront.style.transform = `translate3d(${curX * 38}px, ${curY * 26}px, 0)`;

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   NAVIGATION CONTROLS: SWIPE, DRAG, KEYBOARD, CLICKS
========================================================================== */
function initInteractions() {
  // Missing hero image fallback handler
  els.heroImg.addEventListener('error', () => {
    els.heroImg.hidden = true;
    els.heroFallback.hidden = false;
  });

  // Navbar scroll styling
  window.addEventListener(
    'scroll',
    () => {
      els.navbar.classList.toggle('is-scrolled', window.scrollY > 36);
    },
    { passive: true }
  );

  // Prev / Next arrows
  els.prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1, 'prev'));
  els.nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1, 'next'));

  // Size switcher
  els.btnSizeStd.addEventListener('click', () => {
    currentSize = 'std';
    updateDisplayedPrice();
  });
  els.btnSizeXl.addEventListener('click', () => {
    currentSize = 'xl';
    updateDisplayedPrice();
  });

  // Right preview list & bottom thumbnails
  els.previewList.addEventListener('click', (e) => {
    const btn = e.target.closest('.preview-item');
    if (btn) goToSlide(Number(btn.dataset.index));
  });

  els.thumbTrack.addEventListener('click', (e) => {
    const btn = e.target.closest('.thumb-btn');
    if (btn) goToSlide(Number(btn.dataset.index));
  });

  // Catalog "İncele ↑" smooth scroll + slide switch
  els.catalogGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-explore]');
    if (!btn) return;
    const targetIdx = Number(btn.dataset.explore);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => goToSlide(targetIdx), 260);
  });

  // Keyboard Left / Right Arrows + Esc to close modal
  window.addEventListener('keydown', (e) => {
    if (!els.orderModal.hidden) {
      if (e.key === 'Escape') closeOrderModal();
      return;
    }
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1, 'next');
    if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1, 'prev');
  });

  // Desktop Click-and-Drag & Mobile Touch Swipe
  let dragStartX = 0;
  let isPointerDown = false;

  els.heroStage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, .info-panel, .preview-panel, .stage-bottom-bar')) return;
    isPointerDown = true;
    dragStartX = e.clientX;
    els.heroStage.classList.add('is-dragging');
  });

  window.addEventListener('pointerup', (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    els.heroStage.classList.remove('is-dragging');
    const deltaX = e.clientX - dragStartX;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) goToSlide(currentIndex + 1, 'next');
      else goToSlide(currentIndex - 1, 'prev');
    }
  });
}

/* ==========================================================================
   WHATSAPP DIRECT ORDER MODAL LOGIC
========================================================================== */
function openOrderModal() {
  els.orderBurgerSelect.value = String(currentIndex);
  els.orderSizeSelect.value = currentSize;
  updateModalTotal();
  els.orderModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  els.orderModal.hidden = true;
  document.body.style.overflow = '';
}

function updateModalTotal() {
  const burger = BURGERS[Number(els.orderBurgerSelect.value)] || BURGERS[0];
  const unitPrice = els.orderSizeSelect.value === 'xl' ? burger.priceXl : burger.priceStd;
  const qty = Math.max(1, parseInt(els.orderQtyInput.value, 10) || 1);
  const selectedSauces = els.sauceChecks.querySelectorAll('input:checked').length;
  const total = unitPrice * qty + selectedSauces * SAUCE_PRICE;
  els.modalTotal.textContent = `₺${total.toLocaleString('tr-TR')}`;
  return { burger, unitPrice, qty, total };
}

function initModal() {
  ['navOrderBtn', 'heroOrderBtn', 'previewOrderBtn', 'closingOrderBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', openOrderModal);
  });

  document.getElementById('modalCloseBtn').addEventListener('click', closeOrderModal);
  els.orderModal.addEventListener('click', (e) => {
    if (e.target === els.orderModal) closeOrderModal();
  });

  [els.orderBurgerSelect, els.orderSizeSelect, els.orderQtyInput].forEach((input) => {
    input.addEventListener('input', updateModalTotal);
    input.addEventListener('change', updateModalTotal);
  });
  els.sauceChecks.addEventListener('change', updateModalTotal);

  els.orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const { burger, qty, total } = updateModalTotal();
    const sizeText = els.orderSizeSelect.value === 'xl' ? burger.xlLabel : burger.stdLabel;
    const sauces = Array.from(els.sauceChecks.querySelectorAll('input:checked')).map((i) => i.value);
    const deliveryType = els.orderTypeSelect.value;
    const customerName = els.orderNameInput.value.trim();
    const note = els.orderNoteInput.value.trim();

    const lines = [
      'Merhaba Balta Burger Buca! Web sitesi üzerinden yeni sipariş:',
      `• Müşteri: ${customerName}`,
      `• Teslimat: ${deliveryType}`,
      `• Ürün: ${qty}x ${burger.name} (${sizeText}) — Patates dahil`,
      sauces.length ? `• Ekstra Soslar: ${sauces.join(', ')}` : null,
      note ? `• Adres / Not: ${note}` : null,
      `• Tahmini Toplam: ₺${total.toLocaleString('tr-TR')}`
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
    closeOrderModal();
  });
}

/* ==========================================================================
   BOOT
========================================================================== */
function init() {
  buildStaticUI();
  applySlideContent(BURGERS[0]);
  renderFloatingAccents(BURGERS[0], false);
  updateLiveBranchStatus();
  initParallax();
  initInteractions();
  initModal();
  initPreloader();
}

document.addEventListener('DOMContentLoaded', init);
