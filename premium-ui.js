/* Final Pro App Shell, Firebase Login Tracking Hook, Aladhan International Prayer API & Motion System */
(function () {
  const bd = (s) => String(s).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

  // 1. Splash screen
  const splash = document.getElementById('iu-splash');
  if (splash) {
    if (sessionStorage.getItem('iu_splash_seen')) splash.style.display = 'none';
    else {
      const closeSplash = () => {
        splash.classList.add('hide');
        sessionStorage.setItem('iu_splash_seen', '1');
        setTimeout(() => { splash.style.display = 'none'; }, 500);
      };
      setTimeout(closeSplash, 1100);
      splash.addEventListener('click', closeSplash);
    }
  }

  // 2. Clean Top Nav Actions (Theme Toggle + Logout/Profile)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('iu_theme');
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
      if (isDark) { root.classList.add('iu-light'); localStorage.setItem('iu_theme', 'light'); }
      else { root.classList.add('iu-dark'); localStorage.setItem('iu_theme', 'dark'); }
      syncIcon();
    });
    acts.appendChild(tBtn);

    if (document.getElementById('aboutsec')) {
      const loBtn = document.createElement('button');
      loBtn.className = 'iu-logout-inline';
      loBtn.type = 'button';
      loBtn.textContent = 'লগআউট';
      loBtn.addEventListener('click', () => {
        localStorage.removeItem('iu_gate_authed');
        sessionStorage.removeItem('iu_gate_authed');
        const fbOut = document.getElementById('logout');
        if (fbOut && !fbOut.hidden) fbOut.click();
        window.location.reload();
      });
      acts.appendChild(loBtn);
    }
    navInner.appendChild(acts);
  }

  // 3. Upgrade Mobile Bottom Nav Center Button
  const mobNav = document.querySelector('.iu-bottom-nav');
  if (mobNav) {
    const links = mobNav.querySelectorAll('a');
    if (links[2]) links[2].classList.add('iu-center-fab');
  }

  // 4. Airbnb-Style App Shell on index.html (No duplicate nav cards!)
  if (document.getElementById('aboutsec') && document.querySelector('header.hero')) {
    document.body.classList.add('iu-has-shell');

    const slides = [
      {
        badge: '★ ভর্তি চলছে ২০২৬',
        title: 'ইমদাদুল উলুম মাদ্রাসা',
        sub: 'খিল্লাপাড়া, চৌদ্দগ্রাম, কুমিল্লা · প্লে – ষষ্ঠ (সরফ)',
        cta: 'আবেদন করুন',
        href: '#apply',
        feats: ['📚 ৩টি প্রধান বিভাগ', '🎓 প্লে থেকে ষষ্ঠ (সরফ)', '🏠 আবাসিক ও অনাবাসিক', '🕌 দ্বীনি ও আধুনিক শিক্ষা'],
        desc: 'নূরানী, হেফজ ও নাজেরা এবং কিতাব বিভাগের সুবিন্যস্ত পাঠ্যক্রমে অভিজ্ঞ ওস্তাদদের তত্ত্বাবধানে পাঠদান।'
      },
      {
        badge: '🎓 অনলাইন ফলাফল',
        title: 'পরীক্ষার ফলাফল দেখুন',
        sub: 'রোল নম্বর ও নাম দিয়ে তাৎক্ষণিক মার্কশিট',
        cta: 'ফল দেখুন',
        href: 'result.html',
        feats: ['📊 বিষয়ভিত্তিক নম্বর', '🏆 মেধাক্রম তালিকা', '🖨️ প্রিন্ট ও সেভ সুবিধা', '⚡ তাৎক্ষণিক ফলাফল'],
        desc: 'অভিভাবক ও শিক্ষার্থীরা ঘরে বসেই প্রথম, দ্বিতীয় ও তৃতীয় পরীক্ষার পূর্ণাঙ্গ ফলাফল দেখতে পারবেন।'
      },
      {
        badge: '🎬 ভিডিও ও ফটো',
        title: 'মাদ্রাসার আর্কাইভ',
        sub: 'বার্ষিক মাহফিল, হিফজ সমাবর্তন ও স্মৃতি',
        cta: 'দেখুন',
        href: 'archive.html',
        feats: ['📅 তারিখ ও সালভিত্তিক', '🎥 ভিডিও প্লেয়ার', '🖼️ ফটো গ্যালারি', '☁️ ক্লাউড সংরক্ষিত'],
        desc: 'মাদ্রাসার বিভিন্ন অনুষ্ঠানের ভিডিও ও ছবি তারিখ ও সাল অনুযায়ী সাজানো রয়েছে।'
      },
      {
        badge: '📊 ১০০% স্বচ্ছতা',
        title: 'বার্ষিক হিসাব ও পোর্টাল',
        sub: 'অপরিবর্তনীয় হিসাবের খাতা ও অ্যাডমিন প্যানেল',
        cta: 'হিসাব দেখুন',
        href: '#asec',
        feats: ['🔒 মোছা যায় না এমন হিসাব', '📈 বার্ষিক আয়-ব্যয়', '👩‍🏫 শিক্ষক ও বেতন', '📲 বকেয়া WhatsApp নোটিশ'],
        desc: 'মাদ্রাসার আয়-ব্যয়ের স্বচ্ছ হিসাব এবং কেবল অনুমোদিত Gmail-এর মাধ্যমে নিরাপদ পরিচালনা।'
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
        <button class="iu-cat" data-slide="3"><svg viewBox="0 0 24 24"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg><span>হিসাব ও পোর্টাল</span></button>
      </div>

      <div class="iu-carousel-wrap">
        <div class="iu-carousel-track" id="iu-carousel-track">
          ${slides.map((s, i) => `
            <div class="iu-hero-slide ${i === 0 ? 'active' : (i === 1 ? 'next' : 'prev')}" data-idx="${i}">
              <div class="iu-slide-bg"></div>
              <div class="iu-slide-top">
                <span class="iu-glass-pill">${s.badge}</span>
                <button type="button" class="iu-glass-icon iu-next-slide" aria-label="পরের কার্ড">→</button>
              </div>
              <div class="iu-slide-bot">
                <div><h2>${s.title}</h2><p>${s.sub}</p></div>
                <span class="iu-slide-cta">${s.cta}</span>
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
          <a class="iu-sp-item" href="portal.html"><div class="iu-sp-ico">🛡️</div><div><b>অ্যাডমিন পোর্টাল</b><div style="font-size:12px;color:var(--mut)">ছাত্র, বেতন নোটিশ ও লগইন ইতিহাস</div></div></a>
        </div>
      </div>`;

    const detailOv = document.createElement('div');
    detailOv.id = 'iu-detail-overlay';
    detailOv.hidden = true;
    detailOv.innerHTML = `
      <div class="iu-detail-sheet">
        <div class="iu-detail-hero">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <button type="button" class="iu-glass-icon" id="iu-det-close">←</button>
            <span class="iu-glass-pill" id="iu-det-badge"></span>
          </div>
          <div>
            <h2 id="iu-det-title" style="color:#fff;font-size:24px;margin:0 0 4px"></h2>
            <p id="iu-det-sub" style="margin:0;font-size:13px;opacity:.9"></p>
          </div>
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

    let startX = 0;
    const track = document.getElementById('iu-carousel-track');
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx < -40) setSlide(curSlide + 1);
      else if (dx > 40) setSlide(curSlide - 1);
    });
    track.addEventListener('click', (e) => {
      if (e.target.closest('.iu-next-slide')) { e.stopPropagation(); setSlide(curSlide + 1); return; }
      const s = slides[curSlide];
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
    document.getElementById('iu-det-go').addEventListener('click', () => { detailOv.hidden = true; });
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

    // 5. International Location-Based Prayer Times (Aladhan API)
    const bar = document.createElement('section');
    bar.className = 'iu-islamic-bar';
    bar.innerHTML = `
      <div class="iu-islamic-card iu-mask-reveal">
        <div class="iu-prayer-head">
          <span class="iu-hijri-pill" id="iu-hijri-label">🌙 হিজরি তারিখ ও নামাজের সময়...</span>
          <button type="button" class="iu-loc-btn" id="iu-gps-btn">📍 আমার লোকেশন</button>
        </div>
        <div class="iu-waqt-grid" id="iu-waqt-grid"><div class="iu-skeleton" style="grid-column:1/-1;height:48px;margin:0"></div></div>
        <div class="iu-prayer-foot">
          <span class="iu-next-cd" id="iu-next-cd">পরবর্তী ওয়াক্ত হিসাব হচ্ছে...</span>
          <span id="iu-tz-label"></span>
        </div>
      </div>`;
    shell.insertAdjacentElement('afterend', bar);

    const to12 = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return bd(`${h % 12 || 12}:${String(m).padStart(2, '0')}`); };
    const toMins = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
    let cdTimer = null;

    function renderTimings(timings, hijriText, locName, tz) {
      document.getElementById('iu-hijri-label').textContent = `🌙 ${hijriText} · ${locName}`;
      document.getElementById('iu-tz-label').textContent = `টাইমজোন: ${tz}`;
      const list = [
        { name: 'ফজর', key: 'Fajr' }, { name: 'সূর্যোদয়', key: 'Sunrise' },
        { name: 'যোহর', key: 'Dhuhr' }, { name: 'আসর', key: 'Asr' },
        { name: 'মাগরিব', key: 'Maghrib' }, { name: 'এশা', key: 'Isha' }
      ];
      function tick() {
        const now = new Date();
        const curSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
        let nextIdx = list.findIndex((w) => toMins(timings[w.key]) * 60 > curSec);
        if (nextIdx === -1) nextIdx = 0;
        const activeIdx = nextIdx === 0 ? list.length - 1 : nextIdx - 1;
        document.getElementById('iu-waqt-grid').innerHTML = list.map((w, i) => `
          <div class="iu-waqt-box ${i === activeIdx ? 'now' : ''}"><span>${w.name}</span><b>${to12(timings[w.key])}</b></div>`).join('');
        let diff = toMins(timings[list[nextIdx].key]) * 60 - curSec;
        if (diff < 0) diff += 86400;
        document.getElementById('iu-next-cd').textContent =
          `⏳ পরবর্তী (${list[nextIdx].name}): ${bd(Math.floor(diff / 3600))} ঘণ্টা ${bd(Math.floor((diff % 3600) / 60))} মি. ${bd(diff % 60)} সে.`;
      }
      if (cdTimer) clearInterval(cdTimer);
      tick();
      cdTimer = setInterval(tick, 1000);
    }

    async function fetchPrayerTimes(lat, lng, locName) {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka';
      const todayKey = new Date().toISOString().slice(0, 10) + `_${lat.toFixed(2)}_${lng.toFixed(2)}`;
      try {
        const cached = JSON.parse(localStorage.getItem('iu_prayer_cache') || 'null');
        if (cached && cached.key === todayKey) { renderTimings(cached.timings, cached.hijri, locName, tz); return; }
      } catch {}
      try {
        const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=1&school=1&timezonestring=${encodeURIComponent(tz)}`;
        const res = await fetch(url);
        const json = await res.json();
        if (json?.data?.timings) {
          const t = json.data.timings, h = json.data.date.hijri;
          const hijriText = `${bd(h.day)} ${h.month.en} ${bd(h.year)} হিজরি`;
          localStorage.setItem('iu_prayer_cache', JSON.stringify({ key: todayKey, timings: t, hijri: hijriText }));
          renderTimings(t, hijriText, locName, tz);
        }
      } catch {}
    }
    const savedLoc = JSON.parse(localStorage.getItem('iu_user_loc') || 'null');
    if (savedLoc) fetchPrayerTimes(savedLoc.lat, savedLoc.lng, savedLoc.name);
    else fetchPrayerTimes(23.2194, 91.3189, 'চৌদ্দগ্রাম, কুমিল্লা');

    document.getElementById('iu-gps-btn').addEventListener('click', () => {
      const btn = document.getElementById('iu-gps-btn');
      if (!navigator.geolocation) return;
      btn.textContent = 'খোঁজা হচ্ছে...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude, name: 'আপনার লোকেশন' };
          localStorage.setItem('iu_user_loc', JSON.stringify(loc));
          btn.textContent = '✓ আপডেট হয়েছে';
          fetchPrayerTimes(loc.lat, loc.lng, loc.name);
        },
        () => { btn.textContent = '📍 অনুমতি নেই'; }
      );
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

  // 7. Mandatory Login Gate (with Firebase Google Auth Hook)
  if (document.getElementById('aboutsec')) {
    const isLogged = localStorage.getItem('iu_gate_authed') === '1' || sessionStorage.getItem('iu_gate_authed') === '1';
    if (!isLogged) {
      const gate = document.createElement('div');
      gate.id = 'iu-login-gate';
      gate.innerHTML = `
        <div class="iu-lg-top">
          <div class="iu-lg-brand">
            <h2>ইমদাদুল উলুম মাদ্রাসা</h2>
            <p>খিল্লাপাড়া, চৌদ্দগ্রাম, কুমিল্লা</p>
          </div>
          <div class="iu-lg-art">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="1.8"><path d="M12 3L4 9v12h16V9l-8-6z"/><path d="M9 21v-6a3 3 0 0 1 6 0v6"/></svg>
          </div>
        </div>
        <div class="iu-lg-sheet">
          <h3>স্বাগতম (Welcome Back)</h3>
          <p class="iu-lg-sub">অ্যাপে প্রবেশ করতে আপনার Google অ্যাকাউন্ট অথবা মোবাইল/ইমেইল দিয়ে লগইন করুন।</p>
          <button type="button" class="iu-lg-google" id="iu-lg-google-btn">
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/><path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.1-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5L1.6 17.1C3.5 21 7.4 24 12 24z"/></svg>
            <span>Google দিয়ে নিরাপদ লগইন (প্রস্তাবিত)</span>
          </button>
          <div class="iu-lg-div">অথবা</div>
          <form id="iu-lg-form" novalidate>
            <div class="iu-lg-field">
              <span class="iu-lg-ico">✉️</span>
              <input type="text" id="iu-lg-email" placeholder="ইমেইল বা মোবাইল নম্বর" required>
              <div class="iu-lg-hint" id="iu-lg-email-hint"></div>
            </div>
            <div class="iu-lg-field">
              <span class="iu-lg-ico">🔒</span>
              <input type="password" id="iu-lg-pass" placeholder="পাসওয়ার্ড / পিন" required>
              <button type="button" class="iu-lg-eye" id="iu-lg-eye">👁️</button>
              <div class="iu-lg-hint" id="iu-lg-pass-hint"></div>
            </div>
            <div class="iu-lg-row">
              <label class="iu-lg-chk"><input type="checkbox" id="iu-lg-keep" checked> আমাকে লগইন রাখুন</label>
            </div>
            <button type="submit" class="iu-lg-btn">লগইন করুন</button>
          </form>
        </div>`;
      document.body.appendChild(gate);

      const em = document.getElementById('iu-lg-email'), pw = document.getElementById('iu-lg-pass');
      const emH = document.getElementById('iu-lg-email-hint'), pwH = document.getElementById('iu-lg-pass-hint');
      document.getElementById('iu-lg-eye').addEventListener('click', () => { pw.type = pw.type === 'password' ? 'text' : 'password'; });

      document.getElementById('iu-guest-enter').addEventListener('click', () => { sessionStorage.setItem('iu_gate_authed', '1'); gate.classList.add('hide'); setTimeout(() => gate.remove(), 450); });
  window.iuUnlockGate = function () {
        if (document.getElementById('iu-lg-keep')?.checked) localStorage.setItem('iu_gate_authed', '1');
        else sessionStorage.setItem('iu_gate_authed', '1');
        gate.classList.add('hide');
        setTimeout(() => gate.remove(), 500);
      };

      document.getElementById('iu-lg-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const v = em.value.trim();
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^(\+?88)?01[3-9][0-9]{8}$/.test(v);
        if (!ok) { emH.textContent = 'সঠিক ইমেইল বা ১১ সংখ্যার মোবাইল নম্বর লিখুন'; return; }
        if (pw.value.length < 4) { pwH.textContent = 'কমপক্ষে ৪ অক্ষর লিখুন'; return; }
        if (window.iuLogVisitor) window.iuLogVisitor(v, 'form');
        window.iuUnlockGate();
      });

      document.getElementById('iu-lg-google-btn').addEventListener('click', () => {
        const fbLogin = document.getElementById('login');
        if (fbLogin) fbLogin.click();
        else window.iuUnlockGate();
      });
    }
  }
})();

// === MANDATORY FOODIE-STYLE LOGIN GATE (Sign In + Sign Up + Gmail Verification + Reset) ===
(function () {
  if (!document.getElementById('aboutsec')) return;
  const isLogged = localStorage.getItem('iu_gate_authed') === '1' || sessionStorage.getItem('iu_gate_authed') === '1';
  if (isLogged) return;

  const gate = document.createElement('div');
  gate.id = 'iu-login-gate';
  gate.innerHTML = `
    <div class="iu-lg-top">
      <div class="iu-lg-brand">
        <h2>ইমদাদুল উলুম মাদ্রাসা</h2>
        <p>খিল্লাপাড়া, চৌদ্দগ্রাম, কুমিল্লা</p>
      </div>
      <div class="iu-lg-art">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="1.8"><path d="M12 3L4 9v12h16V9l-8-6z"/><path d="M9 21v-6a3 3 0 0 1 6 0v6"/></svg>
      </div>
    </div>
    <div class="iu-lg-sheet">
      <div class="iu-lg-tabs" id="iu-auth-tabs">
        <button type="button" class="iu-lg-tab on" data-mode="in">লগইন (Log In)</button>
        <button type="button" class="iu-lg-tab" data-mode="up">নতুন অ্যাকাউন্ট</button>
      </div>

      <!-- SIGN IN PANEL -->
      <div id="iu-pane-in">
        <form id="iu-lg-form" novalidate>
          <div class="iu-lg-field">
            <span class="iu-lg-ico">✉️</span>
            <input type="text" id="iu-lg-email" placeholder="Gmail অথবা মোবাইল নম্বর" required>
            <div class="iu-lg-hint" id="iu-lg-email-hint"></div>
          </div>
          <div class="iu-lg-field">
            <span class="iu-lg-ico">🔒</span>
            <input type="password" id="iu-lg-pass" placeholder="অ্যাপসের পাসওয়ার্ড" required>
            <button type="button" class="iu-lg-eye" id="iu-lg-eye">👁️</button>
            <div class="iu-lg-hint" id="iu-lg-pass-hint"></div>
          </div>
          <div class="iu-lg-row">
            <label class="iu-lg-chk"><input type="checkbox" id="iu-lg-keep" checked> লগইন রাখুন</label>
            <button type="button" class="iu-lg-link" id="iu-forgot-btn">পাসওয়ার্ড ভুলে গেছেন?</button>
          </div>
          <button type="submit" class="iu-lg-btn" id="iu-in-btn">লগইন করুন</button>
        </form>
        <div class="iu-lg-div">অথবা</div>
        <button type="button" class="iu-lg-google" id="iu-lg-google-btn">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/><path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.1-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5L1.6 17.1C3.5 21 7.4 24 12 24z"/></svg>
          <span>Google দিয়ে এক-ক্লিক লগইন</span>
        </button>
        <button type="button" id="iu-guest-enter" style="width:100%;margin-top:12px;padding:11px;border-radius:12px;background:transparent !important;color:var(--pri,#0f3d2a) !important;border:1.5px solid var(--pri,#0f3d2a) !important;box-shadow:none !important;font-weight:700;font-size:14px">অভিভাবক / অতিথি হিসেবে প্রবেশ করুন →</button>
      </div>

      <!-- SIGN UP PANEL -->
      <div id="iu-pane-up" hidden>
        <form id="iu-up-form" novalidate>
          <div class="iu-lg-field">
            <span class="iu-lg-ico">👤</span>
            <input type="text" id="iu-up-name" placeholder="আপনার পূর্ণ নাম" required>
          </div>
          <div class="iu-lg-field">
            <span class="iu-lg-ico">✉️</span>
            <input type="text" id="iu-up-email" placeholder="Gmail (ওটিপি/ভেরিফাই) বা মোবাইল নম্বর" required>
            <div class="iu-lg-hint" id="iu-up-email-hint"></div>
          </div>
          <div class="iu-lg-field">
            <span class="iu-lg-ico">🔑</span>
            <input type="password" id="iu-up-pass" placeholder="নতুন পাসওয়ার্ড দিন (কমপক্ষে ৬ অক্ষর)" required>
            <button type="button" class="iu-lg-eye" id="iu-up-eye">👁️</button>
            <div class="iu-lg-hint" id="iu-up-pass-hint"></div>
          </div>
          <button type="submit" class="iu-lg-btn" id="iu-up-btn">অ্যাকাউন্ট তৈরি ও ভেরিফাই করুন</button>
        </form>
      </div>

      <!-- GMAIL VERIFICATION PANEL -->
      <div id="iu-pane-verify" class="iu-verify-box" hidden>
        <div style="font-size:38px">📩</div>
        <h4>আপনার Gmail যাচাই করুন</h4>
        <p id="iu-ver-msg">আপনার Gmail ইনবক্সে একটি ভেরিফিকেশন লিংক পাঠানো হয়েছে। লিংকে ক্লিক করে নিচের বাটনে চাপ দিন।</p>
        <button type="button" class="iu-lg-btn" id="iu-ver-check">আমি ভেরিফাই করেছি ✓</button>
        <div style="margin-top:12px;display:flex;justify-content:center;gap:16px"><button type="button" class="iu-lg-link" id="iu-ver-resend">আবার লিংক পাঠান</button><button type="button" class="iu-lg-link" id="iu-ver-skip">পরে যাচাই করে ঢুকুন →</button></div>
        <div class="iu-lg-hint" id="iu-ver-hint" style="margin-top:8px"></div>
      </div>
    </div>
  `;
  document.body.appendChild(gate);

  const tabs = gate.querySelectorAll('.iu-lg-tab');
  const paneIn = document.getElementById('iu-pane-in');
  const paneUp = document.getElementById('iu-pane-up');
  const paneVer = document.getElementById('iu-pane-verify');

  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((x) => x.classList.remove('on'));
    t.classList.add('on');
    paneVer.hidden = true;
    paneIn.hidden = t.dataset.mode !== 'in';
    paneUp.hidden = t.dataset.mode !== 'up';
  }));

  document.getElementById('iu-lg-eye').addEventListener('click', () => {
    const p = document.getElementById('iu-lg-pass'); p.type = p.type === 'password' ? 'text' : 'password';
  });
  document.getElementById('iu-up-eye').addEventListener('click', () => {
    const p = document.getElementById('iu-up-pass'); p.type = p.type === 'password' ? 'text' : 'password';
  });

  window.iuUnlockGate = function () {
    if (document.getElementById('iu-lg-keep')?.checked) localStorage.setItem('iu_gate_authed', '1');
    else sessionStorage.setItem('iu_gate_authed', '1');
    gate.classList.add('hide');
    setTimeout(() => gate.remove(), 500);
  };

  // Sign In Submit
  document.getElementById('iu-lg-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const em = document.getElementById('iu-lg-email').value.trim();
    const pw = document.getElementById('iu-lg-pass').value;
    const hint = document.getElementById('iu-lg-pass-hint');
    const btn = document.getElementById('iu-in-btn');
    if (!em || pw.length < 6) { hint.textContent = 'সঠিক Gmail/নম্বর এবং কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন'; return; }
    btn.disabled = true; btn.textContent = 'যাচাই হচ্ছে...'; hint.textContent = '';
    try {
      if (window.iuAuthAPI) await window.iuAuthAPI.signIn(em, pw);
      window.iuUnlockGate();
    } catch (err) {
      hint.textContent = 'লগইন ব্যর্থ! ইমেইল/নম্বর বা পাসওয়ার্ড ভুল, অথবা নতুন অ্যাকাউন্ট তৈরি করুন।';
    }
    btn.disabled = false; btn.textContent = 'লগইন করুন';
  });

  // Sign Up Submit
  document.getElementById('iu-up-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const nm = document.getElementById('iu-up-name').value.trim();
    const em = document.getElementById('iu-up-email').value.trim();
    const pw = document.getElementById('iu-up-pass').value;
    const emH = document.getElementById('iu-up-email-hint');
    const pwH = document.getElementById('iu-up-pass-hint');
    const btn = document.getElementById('iu-up-btn');
    emH.textContent = ''; pwH.textContent = '';

    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || /^(\+?88)?01[3-9][0-9]{8}$/.test(em);
    if (!ok) { emH.textContent = 'সঠিক Gmail বা ১১ সংখ্যার মোবাইল নম্বর দিন'; return; }
    if (pw.length < 6) { pwH.textContent = 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে'; return; }

    btn.disabled = true; btn.textContent = 'তৈরি হচ্ছে...';
    try {
      if (window.iuAuthAPI) {
        const res = await window.iuAuthAPI.signUp(nm, em, pw);
        if (res.isPhone) { window.iuUnlockGate(); }
        else { paneUp.hidden = true; paneVer.hidden = false; }
      } else {
        window.iuUnlockGate();
      }
    } catch (err) {
      pwH.textContent = 'অ্যাকাউন্ট তৈরি হয়নি (' + (err.code || 'এই Gmail আগে থেকেই আছে') + ')';
    }
    btn.disabled = false; btn.textContent = 'অ্যাকাউন্ট তৈরি ও ভেরিফাই করুন';
  });

  // Gmail Verification Check
  document.getElementById('iu-ver-check').addEventListener('click', async () => {
    const vh = document.getElementById('iu-ver-hint');
    if (window.iuAuthAPI) {
      const ok = await window.iuAuthAPI.checkVerified();
      if (ok) window.iuUnlockGate();
      else vh.textContent = 'এখনো Gmail-এর লিংকে ক্লিক করা হয়নি (ইনবক্স বা Spam চেক করুন)।';
    } else window.iuUnlockGate();
  });
  document.getElementById('iu-ver-skip').addEventListener('click', () => window.iuUnlockGate());
  document.getElementById('iu-ver-resend').addEventListener('click', async () => {
    if (window.iuAuthAPI) {
      await window.iuAuthAPI.resendVerify();
      document.getElementById('iu-ver-hint').textContent = 'নতুন ভেরিফিকেশন লিংক পাঠানো হয়েছে ✓';
    }
  });

  // Forgot Password
  document.getElementById('iu-forgot-btn').addEventListener('click', async () => {
    const em = document.getElementById('iu-lg-email').value.trim();
    const hint = document.getElementById('iu-lg-email-hint');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      hint.textContent = 'পাসওয়ার্ড রিসেট করতে উপরে আপনার Gmail লিখে আবার চাপুন।';
      return;
    }
    try {
      if (window.iuAuthAPI) await window.iuAuthAPI.resetPass(em);
      hint.style.color = '#17663a';
      hint.textContent = 'আপনার Gmail-এ পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে ✓';
    } catch {
      hint.textContent = 'রিসেট লিংক পাঠানো যায়নি।';
    }
  });

  // Google Sign In (Direct synchronous popup so mobile browsers never block it)
  document.getElementById('iu-lg-google-btn').addEventListener('click', () => {
    const h = document.getElementById('iu-lg-pass-hint');
    if (h) h.textContent = '';
    if (window.iuAuthAPI && window.iuAuthAPI.googleSignIn) {
      window.iuAuthAPI.googleSignIn().catch((err) => {
        if (h) h.textContent = 'Google লগইন সম্পন্ন হয়নি (' + (err.code || 'popup-closed') + ')। Chrome ব্রাউজার থেকে চেষ্টা করুন।';
      });
    } else {
      const fbLogin = document.getElementById('login');
      if (fbLogin) fbLogin.click();
      else window.iuUnlockGate();
    }
  });
})();
