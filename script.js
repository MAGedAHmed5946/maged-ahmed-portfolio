/* ==========================================================================
   Maged Ahmed Portfolio — RDR2 Diegetic UI Engine (Zero Audio / Silent)
   - Sliding painted crimson brush-stroke selectors (Hero Menu + Projects List)
   - Interactive Two-Pane Projects Catalogue Browser + Segmented Tick Bars
   - Visual Revolver Cylinder rotation on navigation/selection
   - Ambient frontier dust/ember particle canvas (respects reduced motion)
   - Mobile full-screen RDR2 Pause Drawer
   - Lightbox zoom viewer & smooth link ink-curtain transitions
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Project Catalogue Data (drives RDR2 Two-Pane Browser)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    'green-cut': {
      badge: 'Entry 01 · Zovarix',
      image: 'images/projects/green-cut/1.png',
      kicker: 'Unreal Engine 5.8 · Pure C++ · Slate UI',
      title: 'Green Cut',
      desc: 'First-person clearing game with two runtime-built maps (Sunflower Field & Winter Palace), a 20 cm snow height-field across 56 procedural mesh chunks, 12 viewer-triggered events, and cinematic shows.',
      spec: '<strong>Build:</strong> Open &amp; Sign-in Win64 Shipping &nbsp;|&nbsp; <strong>Events:</strong> 12',
      href: 'project-green-cut.html',
      stats: [
        ['C++ Gameplay Systems', 10, true],
        ['Slate / UMG UI', 9, false],
        ['Live Integration', 8, false],
        ['Runtime Optimization', 9, true]
      ]
    },
    'vault-scoop': {
      badge: 'Entry 02 · Zovarix',
      image: 'images/projects/vault-scoop/1.png',
      kicker: 'Unreal Engine 5.8 · C++ · WebSocket Plugin',
      title: 'Vault Scoop',
      desc: 'First-person scooping game across three sites (Bank Vault, Gold Mine, Villa Garden) with a local WebSocket gift plugin, FIFO queued action runner, and 64-bit pile instancing, pooling, and hidden reserve.',
      spec: '<strong>Plugin:</strong> Golden LiveX WS &nbsp;|&nbsp; <strong>Sites:</strong> 3',
      href: 'project-vault-scoop.html',
      stats: [
        ['C++ Gameplay Systems', 9, true],
        ['WebSocket / Queue', 10, true],
        ['Slate / UMG UI', 9, false],
        ['Instancing & Pooling', 10, false]
      ]
    },
    'road-rush-2': {
      badge: 'Entry 03 · Zovarix',
      image: 'images/projects/road-rush-2/1.png',
      kicker: 'Unreal Engine 5.8 · C++ · Custom Vehicle',
      title: 'Road Rush 2',
      desc: 'Arcade driving survival across three biomes and four cars with a custom swept-chassis vehicle controller, clean-pass combo scoring, 14 data-table audience actions, two-stage loading, and 14 automation tests.',
      spec: '<strong>Cars:</strong> 4 &nbsp;|&nbsp; <strong>Tests:</strong> 14 Registered',
      href: 'project-road-rush-2.html',
      stats: [
        ['Vehicle & Physics', 10, true],
        ['Data-Table Actions', 9, false],
        ['UI & Loading Pipeline', 9, false],
        ['Automation Tests', 9, true]
      ]
    },
    'camel-race': {
      badge: 'Entry 04 · Zovarix',
      image: 'images/projects/camel-race/1.jpg',
      kicker: 'Unreal Engine 5.8 · C++ · Embedded HTTP Server',
      title: 'Camel Race',
      desc: 'Live-audience desert oval race where each viewer spawns a named camel. Features an embedded 6-route HTTP webhook server with Bearer auth & deduplication, race director, 7 gift actions, Niagara VFX, and a Python test app.',
      spec: '<strong>Webhook:</strong> 6 Routes &nbsp;|&nbsp; <strong>Tooling:</strong> Python App',
      href: 'project-camel-race.html',
      stats: [
        ['HTTP Webhook Server', 10, true],
        ['Race Director Logic', 9, false],
        ['Niagara & VFX', 8, false],
        ['Python Test Tooling', 9, true]
      ]
    },
    'skytower': {
      badge: 'Entry 05 · Zovarix',
      image: 'images/projects/skytower/1.png',
      kicker: 'Unreal Engine 5.8 · C++ & Blueprints',
      title: 'SkyTower',
      desc: 'Vertical platformer with three themes, windowed 20 m chunk generation, speed-scaled jumping, floor & combo scoring, bomb health, and a partner rescue finale built on a reusable RunnerFramework module.',
      spec: '<strong>Module:</strong> RunnerFramework &nbsp;|&nbsp; <strong>Themes:</strong> 3',
      href: 'project-skytower.html',
      stats: [
        ['Framework Architecture', 10, true],
        ['Movement & Scoring', 9, false],
        ['Chunk Streaming', 9, false],
        ['C++ ↔ BP Integration', 9, true]
      ]
    },
    'flying-bird': {
      badge: 'Entry 06 · Zovarix',
      image: 'images/projects/flying-bird/1.png',
      kicker: 'Unreal Engine 5.8 · C++ & Blueprints',
      title: 'Flying Bird',
      desc: 'Side-view flying survival built on RunnerFramework with 14 help/hinder audience actions plus a random action, segmented timed directional pushes with swept collision, freeze/camera-flip effects, bomb health, and win-hold rules.',
      spec: '<strong>Actions:</strong> 14 + Random &nbsp;|&nbsp; <strong>Suites:</strong> Automation QA',
      href: 'project-flying-bird.html',
      stats: [
        ['Push & Collision Math', 10, true],
        ['Action Orchestration', 9, false],
        ['UMG & Key Rebinding', 8, false],
        ['Automation Tests', 9, true]
      ]
    },
    'experience': {
      badge: 'Entry 07 · Graduation Project',
      image: 'images/experience-thumbnail.png',
      kicker: 'Unreal Engine · Blueprints · ConvAI · HTTP Sync',
      title: 'Experience',
      desc: 'Immersive 3D tourism simulation featuring fast-travel routing, dynamic horse-riding, a ConvAI voice-interactive virtual tour guide, and bidirectional HTTP API synchronization with a companion mobile app.',
      spec: '<strong>Role:</strong> UE Developer &nbsp;|&nbsp; <strong>AI:</strong> ConvAI Voice Guide',
      href: 'project-experience.html',
      stats: [
        ['World & Mechanics', 9, true],
        ['AI Tour Guide (ConvAI)', 9, true],
        ['HTTP Mobile Sync', 8, false],
        ['Blueprint Architecture', 9, false]
      ]
    },
    'size-matters': {
      badge: 'Entry 08 · Game Jam',
      image: 'images/size-matters.jpg',
      kicker: 'Unreal Engine · Blueprints · 3D Puzzle',
      title: 'Size Matters',
      desc: '3D puzzle prototype centered on a dynamic shrink-ray scaling mechanic, physics-aware interactions, and clean Blueprint actor communication delivered under game jam constraints.',
      spec: '<strong>Type:</strong> Game Jam &nbsp;|&nbsp; <strong>Genre:</strong> 3D Puzzle',
      href: 'project-size-matters.html',
      stats: [
        ['Puzzle Logic', 9, true],
        ['Physics Interactions', 8, false],
        ['Blueprint Systems', 8, false],
        ['Rapid Prototyping', 9, true]
      ]
    },
    'denshway': {
      badge: 'Entry 09 · Game Jam',
      image: 'images/denshway-revenge.jpg',
      kicker: 'Unreal Engine · Blueprints · AI & Combat',
      title: 'Denshway Revenge',
      desc: 'Historical-themed third-person action prototype combining AI behavior systems, Anim Montages, combat state logic, and tight collaboration with artists under strict deadlines.',
      spec: '<strong>Type:</strong> Game Jam &nbsp;|&nbsp; <strong>Genre:</strong> Action',
      href: 'project-denshway.html',
      stats: [
        ['AI Behavior', 8, true],
        ['Animation Montages', 9, false],
        ['Combat Logic', 8, false],
        ['Team Collaboration', 9, true]
      ]
    },
    'dungeon': {
      badge: 'Entry 10 · Gameplay Project',
      image: 'images/dungeon-rider.jpg',
      kicker: 'Unreal Engine · Blueprints',
      title: 'Dungeon Rider',
      desc: 'Focused gameplay systems prototype emphasizing structured Blueprint game logic, interactive mechanics, and clean communication between level actors.',
      spec: '<strong>Engine:</strong> Unreal Engine &nbsp;|&nbsp; <strong>Focus:</strong> Gameplay',
      href: 'project-dungeon.html',
      stats: [
        ['Gameplay Mechanics', 8, true],
        ['Actor Communication', 8, false],
        ['Level Scripting', 8, false],
        ['System Clarity', 8, true]
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Visual Revolver Cylinder Rotation (Silent visual feedback)
     ------------------------------------------------------------------------ */
  let cylinderAngle = 0;
  const heroCylinder = document.getElementById('hero-cylinder');
  const brandCylinder = document.getElementById('brand-cylinder');

  function spinRevolverChambers() {
    if (prefersReducedMotion) return;
    cylinderAngle += 60;
    if (heroCylinder) heroCylinder.style.transform = `rotate(${cylinderAngle}deg)`;
    if (brandCylinder) brandCylinder.style.transform = `rotate(${cylinderAngle}deg)`;
  }

  /* ------------------------------------------------------------------------
     3. Smooth Scroll + Internal Page Ink-Curtain Transitions
     ------------------------------------------------------------------------ */
  const curtain = document.getElementById('page-curtain');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => setDrawerOpen(!mobileDrawer.classList.contains('is-open')));
    if (drawerClose) drawerClose.addEventListener('click', () => setDrawerOpen(false));
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      spinRevolverChambers();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  if (curtain && !prefersReducedMotion) {
    window.addEventListener('pageshow', () => curtain.classList.remove('is-active'));
    document.querySelectorAll('a[href$=".html"]').forEach((link) => {
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      link.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const dest = link.getAttribute('href');
        curtain.classList.add('is-active');
        setTimeout(() => { window.location.href = dest; }, 165);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Top Pause Strip Scroll-Spy + Sliding Crimson Indicator
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('#desktop-nav .nav-link[href^="#"]'));
  const navIndicator = document.getElementById('nav-indicator');
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function moveNavIndicator(activeLink) {
    if (!navIndicator || !activeLink) return;
    const navRect = activeLink.parentElement.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${linkRect.left - navRect.left}px)`;
    navIndicator.style.opacity = '1';
  }

  function updateScrollState() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 32);
    if (!trackedSections.length) return;
    const scrollPos = window.scrollY + 180;
    let current = trackedSections[0];
    for (const sec of trackedSections) {
      if (sec.offsetTop <= scrollPos) current = sec;
    }
    let activeLink = navLinks[0];
    navLinks.forEach((link) => {
      const match = link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('is-active', match);
      if (match) activeLink = link;
    });
    moveNavIndicator(activeLink);
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', updateScrollState, { passive: true });
  window.addEventListener('load', updateScrollState);
  updateScrollState();

  /* ------------------------------------------------------------------------
     5. Hero Pause-Menu Sliding Crimson Brush Bar + Keyboard Navigation
     ------------------------------------------------------------------------ */
  const pauseMenu = document.getElementById('pause-menu');
  const menuBrush = document.getElementById('menu-brush-slider');
  const menuItems = pauseMenu ? Array.from(pauseMenu.querySelectorAll('.pause-menu-item')) : [];
  let selectedMenuIdx = 0;

  function selectMenuItem(idx) {
    if (!menuItems.length || !menuBrush) return;
    selectedMenuIdx = (idx + menuItems.length) % menuItems.length;
    menuItems.forEach((el, i) => el.classList.toggle('is-selected', i === selectedMenuIdx));
    const target = menuItems[selectedMenuIdx];
    const top = target.offsetTop;
    menuBrush.style.height = `${target.offsetHeight}px`;
    menuBrush.style.transform = `translateY(${top}px)`;
    menuBrush.style.opacity = '1';
  }

  if (menuItems.length && menuBrush) {
    menuItems.forEach((item, idx) => {
      item.addEventListener('mouseenter', () => {
        if (idx !== selectedMenuIdx) {
          selectMenuItem(idx);
          spinRevolverChambers();
        }
      });
      item.addEventListener('focus', () => selectMenuItem(idx));
    });
    window.addEventListener('load', () => selectMenuItem(0));
    window.addEventListener('resize', () => selectMenuItem(selectedMenuIdx));
    selectMenuItem(0);

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        if (mobileDrawer?.classList.contains('is-open')) {
          setDrawerOpen(false);
        } else if (lightbox?.classList.contains('is-open')) {
          closeLightbox();
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }
      if (window.scrollY < window.innerHeight * 0.65 && window.innerWidth > 980) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectMenuItem(selectedMenuIdx + 1);
          spinRevolverChambers();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectMenuItem(selectedMenuIdx - 1);
          spinRevolverChambers();
        } else if (e.key === 'Enter' && document.activeElement === document.body) {
          menuItems[selectedMenuIdx]?.click();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. RDR2 Two-Pane Projects Catalogue Browser + Segmented Tick Bars
     ------------------------------------------------------------------------ */
  const tabs = Array.from(document.querySelectorAll('.catalogue-tab'));
  const catItems = Array.from(document.querySelectorAll('.catalogue-item'));
  const catBrush = document.getElementById('catalogue-brush-slider');
  const mobileCards = Array.from(document.querySelectorAll('.mobile-plate-card'));
  const previewPane = document.getElementById('catalogue-preview');
  const previewBadge = document.getElementById('preview-badge');
  const previewImage = document.getElementById('preview-image');
  const previewKicker = document.getElementById('preview-kicker');
  const previewTitle = document.getElementById('preview-title');
  const previewDesc = document.getElementById('preview-desc');
  const previewSpec = document.getElementById('preview-spec');
  const previewLink = document.getElementById('preview-link');

  function renderTickBars(stats) {
    stats.forEach(([label, val, accent], idx) => {
      const container = document.getElementById(`stat-t-${idx}`);
      const valEl = document.getElementById(`stat-v-${idx}`);
      if (!container) return;
      const row = container.closest('.rdr-stat-row');
      if (row) {
        const labelSpan = row.querySelector('.rdr-stat-label span:first-child');
        if (labelSpan) labelSpan.textContent = label;
      }
      if (valEl) valEl.textContent = `${val}/10`;
      container.innerHTML = '';
      for (let i = 0; i < 10; i += 1) {
        const tick = document.createElement('span');
        tick.className = 'rdr-tick';
        if (i < val) {
          tick.classList.add('is-filled');
          if (accent) tick.classList.add('is-accent');
        }
        container.appendChild(tick);
      }
    });
  }

  function moveCatBrush(item) {
    if (!catBrush || !item || item.classList.contains('is-hidden')) return;
    catBrush.style.height = `${item.offsetHeight}px`;
    catBrush.style.transform = `translateY(${item.offsetTop}px)`;
    catBrush.style.opacity = '1';
  }

  let switchTimer = null;
  function showProject(slug, itemEl, immediate = false) {
    const data = PROJECTS[slug];
    if (!data || !previewPane) return;
    catItems.forEach((el) => el.classList.toggle('is-active', el === itemEl));
    moveCatBrush(itemEl);

    const applyData = () => {
      if (previewBadge) previewBadge.textContent = data.badge;
      if (previewImage) {
        previewImage.src = data.image;
        previewImage.alt = data.title;
      }
      if (previewKicker) previewKicker.textContent = data.kicker;
      if (previewTitle) previewTitle.textContent = data.title;
      if (previewDesc) previewDesc.textContent = data.desc;
      if (previewSpec) previewSpec.innerHTML = data.spec;
      if (previewLink) previewLink.href = data.href;
      renderTickBars(data.stats);
      previewPane.classList.remove('is-switching');
    };

    if (immediate || prefersReducedMotion) {
      applyData();
      return;
    }

    clearTimeout(switchTimer);
    previewPane.classList.add('is-switching');
    switchTimer = setTimeout(applyData, 140);
  }

  if (catItems.length && previewPane) {
    catItems.forEach((item) => {
      const slug = item.getAttribute('data-project');
      item.addEventListener('click', () => {
        showProject(slug, item);
        spinRevolverChambers();
      });
      item.addEventListener('mouseenter', () => {
        if (!item.classList.contains('is-active')) showProject(slug, item);
      });
    });

    showProject('green-cut', catItems[0], true);
    window.addEventListener('resize', () => {
      const active = catItems.find((el) => el.classList.contains('is-active') && !el.classList.contains('is-hidden'));
      if (active) moveCatBrush(active);
    });
  }

  if (tabs.length) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        spinRevolverChambers();

        let firstVisible = null;
        catItems.forEach((item) => {
          const show = filter === 'all' || item.getAttribute('data-category') === filter;
          item.classList.toggle('is-hidden', !show);
          if (show && !firstVisible) firstVisible = item;
        });

        mobileCards.forEach((card) => {
          const show = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('is-hidden', !show);
        });

        if (firstVisible) {
          showProject(firstVisible.getAttribute('data-project'), firstVisible);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll-Triggered Ink Reveals
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     8. Lightbox Viewer (Gallery, Main Screenshot, Catalogue Preview, WIP)
     ------------------------------------------------------------------------ */
  let lightbox = null;
  let closeLightbox = () => {};
  const zoomable = document.querySelectorAll('.project-gallery img, .project-main-image, .wip-image, #preview-image');

  if (zoomable.length) {
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Expanded image preview');
    lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close preview">&times;</button><img alt="Expanded screenshot">';
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    zoomable.forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || 'Expanded screenshot';
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     9. Ambient Frontier Dust / Ember Canvas (Hero only, GPU-light)
     ------------------------------------------------------------------------ */
  const dustCanvas = document.getElementById('frontier-dust');
  if (dustCanvas && !prefersReducedMotion) {
    const ctx = dustCanvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      const motes = [];
      const COUNT = 34;

      const resize = () => {
        width = dustCanvas.width = dustCanvas.offsetWidth;
        height = dustCanvas.height = dustCanvas.offsetHeight;
      };
      resize();
      window.addEventListener('resize', resize, { passive: true });

      for (let i = 0; i < COUNT; i += 1) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.9 + 0.6,
          vx: Math.random() * 0.28 + 0.08,
          vy: -(Math.random() * 0.24 + 0.06),
          alpha: Math.random() * 0.35 + 0.1,
          warm: Math.random() > 0.45
        });
      }

      const tick = () => {
        ctx.clearRect(0, 0, width, height);
        for (const m of motes) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.x > width + 8) m.x = -8;
          if (m.y < -8) {
            m.y = height + 8;
            m.x = Math.random() * width;
          }
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = m.warm
            ? `rgba(214, 156, 74, ${m.alpha})`
            : `rgba(239, 231, 214, ${m.alpha * 0.7})`;
          ctx.fill();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }
})();
