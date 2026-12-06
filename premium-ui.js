/* Premium UI, Islamic Bar, Theme Switcher & Motion Interactions */
(function () {
  // 1. Splash screen dismiss
  const splash = document.getElementById('iu-splash');
  if (splash) {
    if (sessionStorage.getItem('iu_splash_seen')) {
      splash.style.display = 'none';
    } else {
      const closeSplash = () => {
        splash.classList.add('hide');
        sessionStorage.setItem('iu_splash_seen', '1');
        setTimeout(() => { splash.style.display = 'none'; }, 600);
      };
      setTimeout(closeSplash, 1250);
      splash.addEventListener('click', closeSplash);
    }
  }

  // 2. Top Scroll Progress Bar
  const prog = document.createElement('div');
  prog.id = 'iu-scroll-prog';
  document.body.appendChild(prog);
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + '%';
  }, { passive: true });

  // 3. Manual Dark / Light Theme Toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('iu_theme');
  if (savedTheme === 'dark') root.classList.add('iu-dark');
  else if (savedTheme === 'light') root.classList.add('iu-light');

  const tBtn = document.createElement('button');
  tBtn.id = 'iu-theme-btn';
  tBtn.type = 'button';
  tBtn.title = 'থিম পরিবর্তন করুন';
  const syncThemeIcon = () => {
    const isDark = root.classList.contains('iu-dark') || (!root.classList.contains('iu-light') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    tBtn.textContent = isDark ? '☀️' : '🌙';
  };
  syncThemeIcon();
  tBtn.addEventListener('click', () => {
    const isDark = root.classList.contains('iu-dark') || (!root.classList.contains('iu-light') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.classList.remove('iu-dark', 'iu-light');
    if (isDark) {
      root.classList.add('iu-light');
      localStorage.setItem('iu_theme', 'light');
    } else {
      root.classList.add('iu-dark');
      localStorage.setItem('iu_theme', 'dark');
    }
    syncThemeIcon();
  });
  document.body.appendChild(tBtn);

  // 4. Material Ripple on Buttons
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button, .btn');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const circle = document.createElement('span');
    const d = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = d + 'px';
    circle.style.left = (e.clientX - rect.left - d / 2) + 'px';
    circle.style.top = (e.clientY - rect.top - d / 2) + 'px';
    circle.className = 'iu-ripple';
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });

  // 5. Scroll-reveal & Shrinking Sticky Nav
  const rvs = document.querySelectorAll('.rv');
  if (rvs.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    rvs.forEach(el => io.observe(el));
  }
  const nav = document.querySelector('nav');
  if (nav) {
    window.addEventListener('scroll', () => { nav.classList.toggle('sc', window.scrollY > 36); }, { passive: true });
  }

  // 6. Live Hijri Date, Chauddagram Prayer Times & Rotating Hadith (injected on index.html below .stats or .hero)
  const statsOrHero = document.querySelector('#stats') || document.querySelector('header.hero');
  if (statsOrHero && document.getElementById('aboutsec')) {
    let hijriStr = '';
    try {
      hijriStr = new Intl.DateTimeFormat('bn-BD-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
    } catch {
      hijriStr = 'ইসলামিক ক্যালেন্ডার';
    }
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const waqts = [
      { n: 'ফজর', t: '৫:০৫', m: 305 },
      { n: 'যোহর', t: '১১:৫৫', m: 715 },
      { n: 'আসর', t: '৩:৪০', m: 940 },
      { n: 'মাগরিব', t: '৫:১৫', m: 1035 },
      { n: 'এশা', t: '৬:৩৫', m: 1115 }
    ];
    let activeIdx = 0;
    for (let i = 0; i < waqts.length; i++) {
      if (mins >= waqts[i].m) activeIdx = i;
    }

    const hadiths = [
      { t: 'ইলম অর্জনের মর্যাদা', b: '“যে ব্যক্তি ইলম অর্জনের পথ অবলম্বন করে, আল্লাহ তার জন্য জান্নাতের পথ সহজ করে দেন।” — সহীহ মুসলিম' },
      { t: 'কুরআন শিক্ষার ফযীলত', b: '“তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি, যে নিজে কুরআন শেখে এবং অন্যকে শেখায়।” — সহীহ বুখারী' },
      { t: 'সৎ সন্তানের দোয়া', b: '“মানুষ মারা গেলে তিনটি আমল ছাড়া সব বন্ধ হয়ে যায়: সদকায়ে জারিয়া, উপকারী ইলম ও নেক সন্তান।” — সহীহ মুসলিম' }
    ];

    const bar = document.createElement('section');
    bar.className = 'iu-islamic-bar rv in';
    bar.innerHTML = `
      <div class="iu-islamic-card">
        <div>
          <span class="iu-hijri-pill">🌙 ${hijriStr} · চৌদ্দগ্রাম</span>
          <div class="iu-waqt-row">
            ${waqts.map((w, idx) => `<span class="iu-waqt ${idx === activeIdx ? 'now' : ''}">${w.n}: ${w.t}</span>`).join('')}
          </div>
        </div>
        <div class="iu-hadith-box" id="iu-hadith-rotator">
          <b>${hadiths[0].t}</b>
          <span>${hadiths[0].b}</span>
        </div>
      </div>`;
    statsOrHero.insertAdjacentElement('afterend', bar);

    let hi = 0;
    const hBox = document.getElementById('iu-hadith-rotator');
    setInterval(() => {
      if (!hBox) return;
      hBox.style.opacity = '0';
      setTimeout(() => {
        hi = (hi + 1) % hadiths.length;
        hBox.innerHTML = `<b>${hadiths[hi].t}</b><span>${hadiths[hi].b}</span>`;
        hBox.style.opacity = '1';
      }, 350);
    }, 6000);
  }
})();
