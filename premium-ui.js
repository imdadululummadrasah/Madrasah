/* Complete Airbnb-Style Flutter App Shell, Aladhan Prayer API, Liquid Glass, Spotlight & Mask Reveal */
(function () {
  const bd = (s) => String(s).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
  const sGet = (k) => { try { return sessionStorage.getItem(k); } catch { return null; } };
  const sSet = (k, v) => { try { sessionStorage.setItem(k, v); } catch {} };
  const lGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const lSet = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  // 1. Splash screen dismiss
  const splash = document.getElementById('iu-splash');
  if (splash) {
    if (sGet('iu_splash_seen')) splash.style.display = 'none';
    else {
      const closeSplash = () => {
        splash.classList.add('hide');
        sSet('iu_splash_seen', '1');
        setTimeout(() => { splash.style.display = 'none'; }, 500);
      };
      setTimeout(closeSplash, 900);
      splash.addEventListener('click', closeSplash);
    }
  }

  // 2. Clean Top Nav Actions (Theme Toggle)
  const root = document.documentElement;
  const savedTheme = lGet('iu_theme');
  if (savedTheme === 'dark') root.classList.add('iu-dark');
  else if (savedTheme === 'light') root.classList.add('iu-light');

  const navInner = document.querySelector('nav .nv');
  if (navInner) {
    const acts = document.createElement('div');
    acts.className = 'iu-nav-actions';
    const tBtn = document.createElement('button');
    tBtn.className = 'iu-theme-inline';
    tBtn.type = 'button';
    const syncIcon = () => {
      const isDark = root.classList.contains('iu-dark') || (!root.classList.contains('iu-light') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      tBtn.textContent = isDark ? '☀️' : '🌙';
    };
    syncIcon();
    tBtn.addEventListener('click', () => {
      const isDark = root.classList.contains('iu-dark') || (!root.classList.contains('iu-light') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      root.classList.remove('iu-dark', 'iu-light');
      if (isDark) { root.classList.add('iu-light'); lSet('iu_theme', 'light'); }
      else { root.classList.add('iu-dark'); lSet('iu_theme', 'dark'); }
      syncIcon();
    });
    acts.appendChild(tBtn);
    /* অ্যাডমিন বাটন পাবলিক হেডার থেকে সরানো হয়েছে — ফুটারে অ্যাডমিন পোর্টাল লিংক আছে */
    navInner.appendChild(acts);
  }

  // 3. 01 - LIQUID GLASS Sliding Tab Bar (Cross-page glide + Touch Scrubbing)
  const mobNav = document.querySelector('.iu-bottom-nav');
  if (mobNav) {
    const links = Array.from(mobNav.querySelectorAll('a'));
    const ind = document.createElement('div');
    ind.className = 'iu-lg-indicator';
    mobNav.prepend(ind);

    const pName = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    let activeIdx = 0;
    if (pName.includes('result')) activeIdx = 2;
    else if (pName.includes('archive')) activeIdx = 3;
    else if (pName.includes('portal')) activeIdx = 4;
    else if (location.hash === '#apply') activeIdx = 1;

    const placeInd = (idx, animate, extraScale) => {
      const target = links[idx];
      if (!target) return;
      links.forEach((a, i) => a.classList.toggle('active', i === idx));
      if (!animate) ind.style.transition = 'none';
      const x = target.offsetLeft;
      const w = target.offsetWidth;
      if (w > 0) {
        ind.style.width = w + 'px';
        ind.style.transform = `translate3d(${x}px, 0, 0)${extraScale ? ' scaleX(1.10) scaleY(0.94)' : ''}`;
      }
      if (!animate) {
        ind.offsetHeight;
        ind.style.transition = '';
      } else {
        ind.classList.add('gliding');
        setTimeout(() => {
          ind.classList.remove('gliding');
          if (w > 0) ind.style.transform = `translate3d(${x}px, 0, 0)`;
        }, 280);
      }
    };

    const prevSaved = sGet('iu_prev_tab');
    const prevIdx = prevSaved !== null ? parseInt(prevSaved, 10) : activeIdx;
    sSet('iu_prev_tab', String(activeIdx));

    requestAnimationFrame(() => {
      if (!isNaN(prevIdx) && prevIdx >= 0 && prevIdx < links.length && prevIdx !== activeIdx) {
        placeInd(prevIdx, false, false);
        requestAnimationFrame(() => placeInd(activeIdx, true, true));
      } else {
        placeInd(activeIdx, false, false);
      }
    });
    window.addEventListener('resize', () => placeInd(activeIdx, false, false));

    // Touch drag scrubbing across Liquid Glass bar
    let scrubbing = false, scrubIdx = activeIdx;
    mobNav.addEventListener('touchstart', () => { scrubbing = true; }, { passive: true });
    mobNav.addEventListener('touchmove', (e) => {
      if (!scrubbing) return;
      const rect = mobNav.getBoundingClientRect();
      const tx = Math.max(6, Math.min(rect.width - 6, e.touches[0].clientX - rect.left));
      const idx = Math.min(links.length - 1, Math.max(0, Math.floor((tx / rect.width) * links.length)));
      scrubIdx = idx;
      const target = links[idx];
      if (target) {
        ind.classList.add('dragging');
        const clampedX = Math.max(6, Math.min(rect.width - target.offsetWidth - 6, tx - target.offsetWidth / 2));
        ind.style.width = target.offsetWidth + 'px';
        ind.style.transform = `translate3d(${clampedX}px, 0, 0) scale(1.04)`;
        links.forEach((a, i) => a.classList.toggle('active', i === idx));
      }
    }, { passive: true });
    mobNav.addEventListener('touchend', () => {
      if (!scrubbing) return;
      scrubbing = false;
      ind.classList.remove('dragging');
      if (scrubIdx !== activeIdx) {
        sSet('iu_prev_tab', String(activeIdx));
        placeInd(scrubIdx, true, true);
        const href = links[scrubIdx].getAttribute('href') || '';
        setTimeout(() => { location.href = href; }, 160);
      } else {
        placeInd(activeIdx, true, false);
      }
    }, { passive: true });

    links.forEach((a, i) => {
      a.addEventListener('click', (e) => {
        sSet('iu_prev_tab', String(activeIdx));
        activeIdx = i;
        placeInd(i, true, true);
        const href = a.getAttribute('href') || '';
        const isSamePage = (href.startsWith('#') || (href.includes('#') && pName === 'index.html'));
        if (!isSamePage && href && !href.endsWith(pName)) {
          e.preventDefault();
          setTimeout(() => { location.href = href; }, 220);
        }
      });
    });
  }

  // Smooth Tab Panel Animation for Portal, Hisab & Staff tabs
  document.addEventListener('click', (e) => {
    const tb = e.target.closest('.tabs button, .sub button');
    if (!tb) return;
    requestAnimationFrame(() => {
      document.querySelectorAll('[id^="t_"]:not([hidden]), #a_list, #s_list').forEach((panel) => {
        panel.classList.remove('iu-tab-anim');
        panel.offsetHeight;
        panel.classList.add('iu-tab-anim');
      });
    });
  });

  // 4. AIRBNB-STYLE APP SHELL ON index.html
  if (document.getElementById('aboutsec') && document.querySelector('header.hero')) {
    document.body.classList.add('iu-has-shell');

    const slides = [
      {
        photo: 'assets/slide-1.jpg',
        badge: '★ নতুন বছরের ভর্তি চলছে',
        title: 'ইমদাদুল উলুম মাদ্রাসা',
        sub: 'খিল্লাপাড়া, চৌদ্দগ্রাম, কুমিল্লা · প্লে – ষষ্ঠ (সরফ)',
        tagTop: 'প্লে–ষষ্ঠ',
        tagBot: 'ভর্তি খোলা',
        cta: 'আবেদন করুন',
        href: '#apply',
        feats: ['📚 ৩টি প্রধান বিভাগ', '🎓 প্লে থেকে ষষ্ঠ (সরফ)', '🏠 আবাসিক ও অনাবাসিক', '🕌 দ্বীনি ও আধুনিক শিক্ষা'],
        desc: 'নূরানী, হেফজ ও নাজেরা এবং কিতাব বিভাগের সুবিন্যস্ত পাঠ্যক্রমে অভিজ্ঞ ওস্তাদদের তত্ত্বাবধানে পাঠদান।'
      },
      {
        photo: 'assets/slide-2.jpg',
        badge: '🎓 অনলাইন ফলাফল',
        title: 'পরীক্ষার ফলাফল দেখুন',
        sub: 'রোল নম্বর ও নাম দিয়ে তাৎক্ষণিক মার্কশিট',
        tagTop: 'ফলাফল',
        tagBot: 'দেখুন',
        cta: 'ফল দেখুন',
        href: 'result.html',
        feats: ['📊 বিষয়ভিত্তিক নম্বর', '🏆 মেধাক্রম তালিকা', '🖨️ প্রিন্ট ও সেভ সুবিধা', '⚡ তাৎক্ষণিক ফলাফল'],
        desc: 'অভিভাবক ও শিক্ষার্থীরা ঘরে বসেই প্রথম, দ্বিতীয় ও তৃতীয় পরীক্ষার পূর্ণাঙ্গ ফলাফল দেখতে পারবেন।'
      },
      {
        photo: 'assets/slide-2.jpg',
        badge: '🎬 ভিডিও ও ফটো',
        title: 'মাদ্রাসার আর্কাইভ',
        sub: 'বার্ষিক মাহফিল, হিফজ সমাবর্তন ও স্মৃতি',
        tagTop: 'আর্কাইভ',
        tagBot: 'ভিডিও/ফটো',
        cta: 'দেখুন',
        href: 'archive.html',
        feats: ['📅 তারিখ ও সালভিত্তিক', '🎥 ভিডিও প্লেয়ার', '🖼️ ফটো গ্যালারি', '☁️ ক্লাউড সংরক্ষিত'],
        desc: 'মাদ্রাসার বিভিন্ন অনুষ্ঠানের ভিডিও ও ছবি তারিখ ও সাল অনুযায়ী সাজানো রয়েছে।'
      },
      {
        photo: 'assets/slide-1.jpg',
        badge: '📊 ১০০% স্বচ্ছতা',
        title: 'বার্ষিক হিসাব',
        sub: 'স্বচ্ছ বার্ষিক আয়-ব্যয়ের সারসংক্ষেপ',
        tagTop: 'হিসাব',
        tagBot: 'স্বচ্ছতা',
        cta: 'হিসাব দেখুন',
        href: '#asec',
        feats: ['🔒 মোছা যায় না এমন হিসাব', '📈 বার্ষিক আয়-ব্যয়', '👩‍🏫 শিক্ষক ও বেতন', '📲 WhatsApp/SMS নোটিশ'],
        desc: 'মাদ্রাসার আয়-ব্যয়ের স্বচ্ছ হিসাব এবং কেবল imdadululummadrasah2020@gmail.com-এর মাধ্যমে নিরাপদ পরিচালনা।'
      }
    ];

    const shell = document.createElement('section');
    shell.id = 'iu-app-shell';
    shell.innerHTML = `
      <div class="iu-search-pill" id="iu-open-search" role="button" tabindex="0">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <div class="iu-search-pill-txt">
          <b>কী খুঁজছেন?</b>
          <span>ফলাফল · ভর্তি · আর্কাইভ · হিসাব</span>
        </div>
        <span class="iu-search-badge">খুঁজুন</span>
      </div>

      <div class="iu-cats" id="iu-cats">
        <button class="iu-cat on" data-slide="0"><svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg><span>পরিচিতি ও ভর্তি</span></button>
        <button class="iu-cat" data-slide="1"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"/><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5"/></svg><span>ফলাফল</span></button>
        <button class="iu-cat" data-slide="2"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 16 12 10 15 10 9"/></svg><span>আর্কাইভ</span></button>
        <button class="iu-cat" data-slide="3"><svg viewBox="0 0 24 24"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg><span>বার্ষিক হিসাব</span></button>
        <a class="iu-cat-link" href="#tsec"><svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span>শিক্ষক তালিকা</span></a>
      </div>

      <div class="iu-carousel-wrap">
        <div class="iu-carousel-track" id="iu-carousel-track">
          ${slides.map((s, i) => `
            <div class="iu-hero-slide ${i === 0 ? 'active' : (i === 1 ? 'next' : 'prev')}" data-idx="${i}" style="background-image:url('${s.photo}')">
              <div class="iu-slide-photo-scrim"></div>
              <div class="iu-slide-top">
                <span class="iu-glass-pill">${s.badge}</span>
                <div style="display:flex;gap:8px">
                  <button type="button" class="iu-glass-icon iu-heart-btn" aria-label="পছন্দ">♡</button>
                  <button type="button" class="iu-glass-icon iu-next-slide" aria-label="পরের কার্ড">→</button>
                </div>
              </div>
              <div class="iu-slide-bot">
                <div><h2>${s.title}</h2><p>${s.sub}</p></div>
                <div class="iu-price-pill"><b>${s.tagTop}</b><span>${s.tagBot}</span></div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="iu-dots" id="iu-dots">
          ${slides.map((_, i) => `<span class="iu-dot ${i === 0 ? 'on' : ''}"></span>`).join('')}
        </div>
      </div>
    `;

    const searchOv = document.createElement('div');
    searchOv.id = 'iu-search-overlay';
    searchOv.hidden = true;
    searchOv.innerHTML = `
      <div class="iu-search-panel">
        <div class="iu-sp-top">
          <input type="search" id="iu-sp-input" placeholder="কী খুঁজতে চান লিখুন..." />
          <button type="button" class="iu-sp-close" id="iu-sp-close">✕</button>
        </div>
        <div>
          <a class="iu-sp-item" href="result.html"><div class="iu-sp-ico">🎓</div><div><b>পরীক্ষার ফলাফল</b><div style="font-size:12px;color:var(--mut)">রোল ও নাম দিয়ে মার্কশিট দেখুন</div></div></a>
          <a class="iu-sp-item" href="#apply"><div class="iu-sp-ico">📝</div><div><b>অনলাইন ভর্তি আবেদন</b><div style="font-size:12px;color:var(--mut)">প্লে থেকে ষষ্ঠ (সরফ) শ্রেণি</div></div></a>
          <a class="iu-sp-item" href="archive.html"><div class="iu-sp-ico">🎬</div><div><b>ভিডিও ও ফটো আর্কাইভ</b><div style="font-size:12px;color:var(--mut)">তারিখ ও সালভিত্তিক অনুষ্ঠান</div></div></a>
          <a class="iu-sp-item" href="#asec"><div class="iu-sp-ico">📊</div><div><b>বার্ষিক হিসাব</b><div style="font-size:12px;color:var(--mut)">স্বচ্ছ আয়-ব্যয় সারসংক্ষেপ</div></div></a>
          <a class="iu-sp-item" href="portal.html"><div class="iu-sp-ico">🛡️</div><div><b>অ্যাডমিন পোর্টাল</b><div style="font-size:12px;color:var(--mut)">ছাত্র, বেতন নোটিশ ও ফলাফল</div></div></a>
        </div>
      </div>`;

    const detailOv = document.createElement('div');
    detailOv.id = 'iu-detail-overlay';
    detailOv.hidden = true;
    detailOv.innerHTML = `
      <div class="iu-detail-sheet">
        <div class="iu-detail-hero" id="iu-det-hero" style="background-size:cover;background-position:center">
          <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
            <button type="button" class="iu-glass-icon" id="iu-det-close">←</button>
            <span class="iu-glass-pill" id="iu-det-badge"></span>
          </div>
          <div style="position:relative;z-index:2">
            <h2 id="iu-det-title" style="color:#fff;font-size:24px;margin:0 0 4px"></h2>
            <p id="iu-det-sub" style="margin:0;font-size:13px;opacity:.92"></p>
          </div>
          <div class="iu-slide-photo-scrim"></div>
        </div>
        <div class="iu-detail-body">
          <div class="iu-detail-grid" id="iu-det-feats"></div>
          <p id="iu-det-desc" style="font-size:15px;color:var(--mut);line-height:1.7"></p>
        </div>
        <div class="iu-detail-foot">
          <div><b style="font-size:14px">ইমদাদুল উলুম মাদ্রাসা</b><div style="font-size:12px;color:var(--mut)">চৌদ্দগ্রাম, কুমিল্লা</div></div>
          <a id="iu-det-go" href="#apply" class="btn iu-reserve-btn">এগিয়ে যান →</a>
        </div>
      </div>`;

    document.querySelector('nav').insertAdjacentElement('afterend', shell);
    document.body.appendChild(searchOv);
    document.body.appendChild(detailOv);

    let curSlide = 0;
    const slideEls = Array.from(document.querySelectorAll('.iu-hero-slide'));
    const dotEls = Array.from(document.querySelectorAll('.iu-dot'));
    const catEls = Array.from(document.querySelectorAll('.iu-cat'));

    function setSlide(idx) {
      if (isNaN(idx)) return;
      curSlide = (idx + slides.length) % slides.length;
      slideEls.forEach((el, i) => {
        el.classList.remove('active', 'next', 'prev');
        if (i === curSlide) el.classList.add('active');
        else if (i === (curSlide + 1) % slides.length) el.classList.add('next');
        else el.classList.add('prev');
      });
      dotEls.forEach((d, i) => d.classList.toggle('on', i === curSlide));
      catEls.forEach((c, i) => c.classList.toggle('on', i === curSlide));
    }

    catEls.forEach((c) => c.addEventListener('click', () => setSlide(Number(c.dataset.slide))));

    let startX = 0, dragX = 0, isDragging = false;
    const track = document.getElementById('iu-carousel-track');
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx < -40) setSlide(curSlide + 1);
      else if (dx > 40) setSlide(curSlide - 1);
    });
    track.addEventListener('mousedown', (e) => { isDragging = true; dragX = e.clientX; });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragX;
      const active = slideEls[curSlide];
      if (active) active.style.transform = `translateX(${dx * 0.35}px) rotateY(${Math.max(-18, Math.min(18, dx * 0.08))}deg)`;
    });
    window.addEventListener('mouseup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.clientX - dragX;
      const active = slideEls[curSlide];
      if (active) active.style.transform = '';
      if (dx < -45) setSlide(curSlide + 1);
      else if (dx > 45) setSlide(curSlide - 1);
    });

    track.addEventListener('click', (e) => {
      const hb = e.target.closest('.iu-heart-btn');
      if (hb) { e.stopPropagation(); hb.classList.toggle('liked'); hb.textContent = hb.classList.contains('liked') ? '♥' : '♡'; return; }
      if (e.target.closest('.iu-next-slide')) { e.stopPropagation(); setSlide(curSlide + 1); return; }
      const s = slides[curSlide];
      document.getElementById('iu-det-hero').style.backgroundImage = `url('${s.photo}')`;
      document.getElementById('iu-det-badge').textContent = s.badge;
      document.getElementById('iu-det-title').textContent = s.title;
      document.getElementById('iu-det-sub').textContent = s.sub;
      document.getElementById('iu-det-desc').textContent = s.desc;
      document.getElementById('iu-det-feats').innerHTML = s.feats.map((f) => `<div class="iu-detail-feat">${f}</div>`).join('');
      const goBtn = document.getElementById('iu-det-go');
      goBtn.textContent = s.cta + ' →';
      goBtn.href = s.href;
      detailOv.hidden = false;
    });

    document.getElementById('iu-det-close').addEventListener('click', () => { detailOv.hidden = true; });
    document.getElementById('iu-det-go').addEventListener('click', (e) => {
      const b = e.currentTarget;
      b.classList.add('morphed');
      b.textContent = '✓ খোলা হচ্ছে...';
      setTimeout(() => { detailOv.hidden = true; b.classList.remove('morphed'); }, 360);
    });
    detailOv.addEventListener('click', (e) => { if (e.target === detailOv) detailOv.hidden = true; });

    document.getElementById('iu-open-search').addEventListener('click', () => {
      searchOv.hidden = false;
      setTimeout(() => document.getElementById('iu-sp-input').focus(), 100);
    });
    document.getElementById('iu-sp-close').addEventListener('click', () => { searchOv.hidden = true; });
    searchOv.addEventListener('click', (e) => { if (e.target === searchOv) searchOv.hidden = true; });
    document.querySelectorAll('.iu-sp-item').forEach((a) => a.addEventListener('click', () => { searchOv.hidden = true; }));
    document.getElementById('iu-sp-input').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll('.iu-sp-item').forEach((it) => {
        it.style.display = it.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
      });
    });

    const bento = document.createElement('section');
    bento.className = 'iu-bento-wrap iu-mask-reveal';
    bento.innerHTML = `
      <h3 class="iu-bento-title">✨ দ্রুত সেবা ও তথ্য</h3>
      <div class="iu-bento-grid">
        <a class="iu-bento-card" href="result.html">
          <div class="iu-bento-ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"/><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5"/></svg></div>
          <div><b>পরীক্ষার ফলাফল</b><span>রোল দিয়ে A4 মার্কশিট</span></div>
        </a>
        <a class="iu-bento-card" href="#apply">
          <div class="iu-bento-ico"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15h6"/></svg></div>
          <div><b>ভর্তি আবেদন</b><span>প্লে – ষষ্ঠ শ্রেণি</span></div>
        </a>
        <a class="iu-bento-card" href="archive.html">
          <div class="iu-bento-ico"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 9 16 12 10 15 10 9"/></svg></div>
          <div><b>ভিডিও ও ফটো</b><span>মাদ্রাসার আর্কাইভ</span></div>
        </a>
        <a class="iu-bento-card" href="#asec">
          <div class="iu-bento-ico"><svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg></div>
          <div><b>বার্ষিক হিসাব</b><span>আয়-ব্যয়ের স্বচ্ছ তথ্য</span></div>
        </a>
      </div>`;
    shell.insertAdjacentElement('afterend', bento);

    const tileIcons = [
      '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
    ];
    document.querySelectorAll('#admission .tile .art').forEach((art, idx) => {
      if (!art.querySelector('.iu-art-svg')) {
        const box = document.createElement('div');
        box.className = 'iu-art-svg';
        box.innerHTML = tileIcons[idx % tileIcons.length];
        art.appendChild(box);
      }
    });


  }

  // 6. Spotlight & Mask Reveal Observer
  const trackSpot = (e) => {
    const el = e.target.closest('button, .btn, .iu-slide-cta');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    el.style.setProperty('--sx', (cx - rect.left) + 'px');
    el.style.setProperty('--sy', (cy - rect.top) + 'px');
    if (e.type === 'touchstart') {
      el.classList.add('iu-spot-active');
      setTimeout(() => el.classList.remove('iu-spot-active'), 450);
    }
  };
  document.addEventListener('mousemove', trackSpot, { passive: true });
  document.addEventListener('touchstart', trackSpot, { passive: true });

  document.querySelectorAll('.card, .tile').forEach((el) => {
    if (!el.classList.contains('rv')) el.classList.add('iu-mask-reveal');
  });
  const revealEls = document.querySelectorAll('.rv, .iu-mask-reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  }
})();
