(() => {
  'use strict';

  // === DATA BAHASA (ID / EN) ===
  const i18n = {
    id: {
      'nav.about': 'Tentang',
      'nav.history': 'Riwayat',
      'nav.tech': 'Teknologi',
      'nav.projects': 'Projek Saya',
      'nav.cta': 'Hubungi ↗',

      'hero.status': 'TANGERANG, INDONESIA',
      'hero.subtitle':
        'Merancang dan membangun aplikasi web modern yang cepat, presisi, dan nyaman digunakan — dari antarmuka editorial yang bersih hingga sistem operasional real-time.',
      'hero.btnProjects': 'Lihat Projek Saya',
      'hero.btnContact': 'Hubungi Sekarang',
      'hero.badgeRole': 'Frontend Web Developer',
      'lanyard.hint': 'DRAG / FLIP',
      'lanyard.specLabel': 'SPECIALIZATION',
      'lanyard.tapBack': 'KETUK UNTUK BALIK',

      'about.eyebrow': '01 / TENTANG SAYA',
      'about.title': 'Membangun solusi digital dengan presisi desain dan keandalan kode.',
      'about.quote':
        '"Kode yang baik bekerja tanpa terasa; desain yang baik membuat pengguna tahu ke mana harus melangkah pada pandangan pertama."',
      'about.p1':
        'Halo! Saya Arvarizzy Chandrawinata, seorang developer yang antusias mengembangkan aplikasi web modern yang cepat, elegan, dan fungsional. Berfokus pada antarmuka visual yang intuitif, arsitektur kode yang terstruktur, serta desain responsif yang memastikan tampilan web selalu rapi dan proporsional di semua ukuran perangkat — mulai dari smartphone hingga desktop.',
      'about.p2':
        'Mulai dari merancang pengalaman desktop-style di browser hingga mengoptimalkan alur kasir dan generator undangan digital otomatis, saya terbiasa menangani siklus pengembangan secara menyeluruh — dari konsep, UI/UX, hingga deployment.',
      'about.card1Label': 'FOKUS PENGEMBANGAN',
      'about.card1Val': 'Frontend Web, UI Engineering & Sistem POS',
      'about.card2Label': 'STACK UTAMA',
      'about.card2Val': 'React, TypeScript, Laravel & MySQL',
      'about.card3Label': 'DOMISILI',
      'about.card3Val': 'Tangerang, Indonesia',
      'about.principlesLabel': 'CORE PRINCIPLES',
      'about.pr1Title': 'Performance First',
      'about.pr1Desc': 'Kode yang optimal, struktur rapi, dan waktu muat halaman yang secepat kilat.',
      'about.pr2Title': 'Maintainable Code',
      'about.pr2Desc': 'Standar penulisan modular yang mudah dipahami, dirawat, dan dikembangkan.',
      'about.pr3Title': 'Multi-Device Responsive',
      'about.pr3Desc': 'Tampilan adaptif yang dirancang presisi agar selalu rapi dan nyaman di semua perangkat.',

      'history.eyebrow': '02 / RIWAYAT',
      'history.title': 'PENGALAMAN DAN PENDIDIKAN.',
      'history.workTitle': 'PENGALAMAN KERJA',
      'history.workPeriod': '2026 - SEKARANG',
      'history.workRole': 'FRONTEND DEVELOPER (PKL / INTERNSHIP)',
      'history.workDesc':
        'Menjalani praktik kerja lapangan (PKL) sebagai Frontend Developer dengan merancang desain antarmuka undangan pernikahan digital di Figma dan mengimplementasikannya menjadi halaman web interaktif. Selain itu, mengembangkan aplikasi web berbasis dynamic templating menggunakan Next.js dan Go yang mengubah input data klien menjadi tautan undangan otomatis lengkap dengan fitur kustomisasi nama tamu.',
      'history.eduTitle': 'PENDIDIKAN',
      'history.eduPeriod': '2024 - SEKARANG',
      'history.eduMajor': 'REKAYASA PERANGKAT LUNAK',

      'tech.eyebrow': '03 / TEKNOLOGI',
      'tech.title': 'Perangkat & Stack Pilihan',
      'tech.subtitle':
        'Fokus utama pada pengembangan Frontend & antarmuka responsif, didukung pengalaman menggunakan teknologi Backend, Database, dan Tools untuk membangun aplikasi secara utuh.',
      'tech.badgePrimary': 'UTAMA',
      'tech.badgeSupporting': 'PENDUKUNG',
      'tech.filterAll': 'Semua',
      'tech.filterFrontend': 'Frontend',
      'tech.filterBackend': 'Backend & Database',
      'tech.filterTools': 'Tools',

      'projects.eyebrow': '04 / PROJEK SAYA',
      'projects.title': 'Karya Terpilih',
      'projects.hint': 'Geser atau klik kartu depan untuk detail',
      'projects.openPill': '↗ OPEN PROJECT',

      'projects.p1.tag': 'Web POS System',
      'projects.p1.desc':
        'Aplikasi Point of Sale berbasis web untuk operasional harian gerai mie pedas — mendukung peran Admin & Kasir, level pedas tak terbatas, manajemen stok real-time, dan cetak struk.',
      'projects.p2.tag': 'Automation & Web App',
      'projects.p2.desc':
        'Aplikasi pembuat undangan digital berbasis web dengan dynamic form templating langsung dari pesanan WhatsApp serta generator tautan tamu otomatis.',
      'projects.p3.tag': 'Interactive Web OS',
      'projects.p3.desc':
        'Portofolio web interaktif bergaya sistem operasi desktop (arva-zyutta.my.id) lengkap dengan manajemen window, terminal CLI, dan mini-game.',

      'contact.eyebrow': '05 / HUBUNGI SAYA',
      'contact.title': 'Mari Berdiskusi & Berkolaborasi',
      'contact.waVal': '+62 812-1173-9840',
      'contact.nameLabel': 'NAMA LENGKAP',
      'contact.emailLabel': 'ALAMAT EMAIL',
      'contact.msgLabel': 'PESAN',
      'contact.namePlaceholder': 'Nama Anda',
      'contact.emailPlaceholder': 'nama@email.com',
      'contact.msgPlaceholder': 'Ceritakan kebutuhan projek atau kolaborasi Anda...',
      'contact.sendBtn': 'Kirim Pesan',
      'contact.sentBtn': 'Pesan Terkirim',
      'contact.errorEmpty': 'Mohon lengkapi nama, email yang valid, dan pesan Anda.',
      'contact.successMsg': 'Pesan siap dikirim! Membuka Gmail Compose untuk melanjutkan.',

      'modal.featuresTitle': 'FITUR UTAMA',
      'modal.stackTitle': 'TEKNOLOGI',
      'modal.visitSite': 'Kunjungi Situs ↗',
      'modal.askProject': 'Diskusikan Projek ↗',

      'footer.contact': 'Hubungi',
      'footer.backToTop': 'Kembali ke Atas ↑',
    },
    en: {
      'nav.about': 'About',
      'nav.history': 'History',
      'nav.tech': 'Technologies',
      'nav.projects': 'My Projects',
      'nav.cta': 'Contact ↗',

      'hero.status': 'TANGERANG, INDONESIA',
      'hero.subtitle':
        'Designing and building modern web applications that are fast, precise, and effortless to use — from clean editorial interfaces to real-time operational systems.',
      'hero.btnProjects': 'View My Projects',
      'hero.btnContact': 'Contact Now',
      'hero.badgeRole': 'Frontend Web Developer',
      'lanyard.hint': 'DRAG / FLIP',
      'lanyard.specLabel': 'SPECIALIZATION',
      'lanyard.tapBack': 'TAP TO FLIP',

      'about.eyebrow': '01 / ABOUT ME',
      'about.title': 'Crafting digital solutions with design precision and reliable code.',
      'about.quote':
        '"Good code works invisibly; good design lets people know where to go at first glance."',
      'about.p1':
        "Hi! I'm Arvarizzy Chandrawinata, a developer passionate about building modern web applications that are fast, elegant, and functional. Focused on intuitive visual interfaces, structured code architecture, and responsive design that keeps layouts clean and consistent across every device — from mobile to desktop.",
      'about.p2':
        'From building desktop-style experiences inside the browser to streamlining cashier workflows and automated digital invitation generators, I handle the full development cycle — from concept and UI/UX to deployment.',
      'about.card1Label': 'DEVELOPMENT FOCUS',
      'about.card1Val': 'Frontend Web, UI Engineering & POS Systems',
      'about.card2Label': 'PRIMARY STACK',
      'about.card2Val': 'React, TypeScript, Laravel & MySQL',
      'about.card3Label': 'LOCATION',
      'about.card3Val': 'Tangerang, Indonesia',
      'about.principlesLabel': 'CORE PRINCIPLES',
      'about.pr1Title': 'Performance First',
      'about.pr1Desc': 'Optimal code, clean structure, and lightning-fast page load times.',
      'about.pr2Title': 'Maintainable Code',
      'about.pr2Desc': 'Modular coding standards that are easy to understand, maintain, and scale.',
      'about.pr3Title': 'Multi-Device Responsive',
      'about.pr3Desc': 'Adaptive layouts crafted with precision to stay clean and comfortable on every device.',

      'history.eyebrow': '02 / HISTORY',
      'history.title': 'EXPERIENCE & EDUCATION.',
      'history.workTitle': 'WORK EXPERIENCE',
      'history.workPeriod': '2026 - PRESENT',
      'history.workRole': 'FRONTEND DEVELOPER (PKL / INTERNSHIP)',
      'history.workDesc':
        'Completed a Frontend Developer internship designing digital wedding invitation interfaces in Figma and building them into responsive web pages. Additionally, developed a dynamic templating web application using Next.js and Go that generates shareable invitation links from client data with custom guest name personalization.',
      'history.eduTitle': 'EDUCATION',
      'history.eduPeriod': '2024 - PRESENT',
      'history.eduMajor': 'SOFTWARE ENGINEERING',

      'tech.eyebrow': '03 / TECHNOLOGIES',
      'tech.title': 'Preferred Tools & Stack',
      'tech.subtitle':
        'Primarily focused on Frontend development & responsive interfaces, backed by hands-on experience with Backend, Database, and Tools to build complete web applications.',
      'tech.badgePrimary': 'PRIMARY',
      'tech.badgeSupporting': 'SUPPORTING',
      'tech.filterAll': 'All',
      'tech.filterFrontend': 'Frontend',
      'tech.filterBackend': 'Backend & Database',
      'tech.filterTools': 'Tools',

      'projects.eyebrow': '04 / MY PROJECTS',
      'projects.title': 'Selected Works',
      'projects.hint': 'Drag or click the front card for details',
      'projects.openPill': '↗ OPEN PROJECT',

      'projects.p1.tag': 'Web POS System',
      'projects.p1.desc':
        'Web-based Point of Sale application for daily spicy noodle outlet operations — featuring Admin & Cashier roles, unlimited spice levels, real-time inventory, and receipt printing.',
      'projects.p2.tag': 'Automation & Web App',
      'projects.p2.desc':
        'Web-based digital invitation builder featuring dynamic form templating directly from WhatsApp orders and an automated guest link generator.',
      'projects.p3.tag': 'Interactive Web OS',
      'projects.p3.desc':
        'Interactive desktop OS-style web portfolio (arva-zyutta.my.id) complete with window management, CLI terminal, and built-in mini-games.',

      'contact.eyebrow': '05 / CONTACT ME',
      'contact.title': "Let's Discuss & Collaborate",
      'contact.waVal': '+62 812-1173-9840',
      'contact.nameLabel': 'FULL NAME',
      'contact.emailLabel': 'EMAIL ADDRESS',
      'contact.msgLabel': 'MESSAGE',
      'contact.namePlaceholder': 'Your Name',
      'contact.emailPlaceholder': 'name@email.com',
      'contact.msgPlaceholder': 'Tell me about your project or collaboration idea...',
      'contact.sendBtn': 'Send Message',
      'contact.sentBtn': 'Message Sent',
      'contact.errorEmpty': 'Please fill in your name, a valid email, and your message.',
      'contact.successMsg': 'Message ready! Opening Gmail Compose to complete sending.',

      'modal.featuresTitle': 'KEY FEATURES',
      'modal.stackTitle': 'TECH STACK',
      'modal.visitSite': 'Visit Website ↗',
      'modal.askProject': 'Inquire About Project ↗',

      'footer.contact': 'Contact',
      'footer.backToTop': 'Back to Top ↑',
    },
  };

  // === DATA PROJEK ===
  const projectsData = {
    hotnoodle: {
      title: 'HotNoodle POS',
      stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Thermal Print'],
      url: null,
      id: {
        tag: '01 / Web POS System',
        desc: 'Aplikasi Point of Sale berbasis web yang dirancang khusus untuk operasional harian gerai mie pedas dengan kecepatan transaksi kasir dan kontrol penuh di sisi admin.',
        features: [
          'Manajemen peran ganda: Admin (laporan, stok, menu) & Kasir (transaksi cepat)',
          'Kustomisasi level pedas tak terbatas dan varian topping dinamis',
          'Pemantauan stok bahan baku secara real-time setiap transaksi selesai',
          'Cetak struk transaksi langsung dan rekap penjualan harian',
        ],
      },
      en: {
        tag: '01 / Web POS System',
        desc: 'Web-based Point of Sale application tailored for daily spicy noodle outlet operations, balancing fast cashier checkout with full administrative control.',
        features: [
          'Dual role access: Admin (reports, inventory, menu) & Cashier (fast checkout)',
          'Unlimited spice-level customization and dynamic topping variants',
          'Real-time ingredient stock deduction upon completed orders',
          'Direct receipt printing and daily sales summary reporting',
        ],
      },
    },
    invitation: {
      title: 'Digital Invitation Generator',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Dynamic Templating'],
      url: null,
      id: {
        tag: '02 / Automation & Web App',
        desc: 'Platform pembuat undangan digital berbasis web yang mempercepat alur produksi undangan dari pesanan WhatsApp menjadi halaman undangan siap sebar.',
        features: [
          'Dynamic form templating yang memetakan data pesanan WhatsApp secara otomatis',
          'Generator tautan undangan personal untuk setiap nama tamu',
          'Pratinjau langsung tata letak undangan sebelum dipublikasikan',
          'Desain responsif yang ringan dibuka di berbagai perangkat mobile',
        ],
      },
      en: {
        tag: '02 / Automation & Web App',
        desc: 'Web-based digital invitation builder that streamlines turning WhatsApp order details into ready-to-share personalized invitation pages.',
        features: [
          'Dynamic form templating mapped directly from WhatsApp order inputs',
          'Automated personalized guest link generator',
          'Live layout preview before publishing',
          'Lightweight responsive output optimized for mobile devices',
        ],
      },
    },
  };

  /* =========================================================
     STATE & DOM ELEMENTS
     ========================================================= */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggle');
  const langButtons = document.querySelectorAll('.lang-btn');
  const navLinks = document.querySelectorAll('.nav-pill .nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const techCards = document.querySelectorAll('.tech-card');

  const carouselScene = document.getElementById('carouselScene');
  const carouselTrack = document.getElementById('carouselTrack');
  const carouselPrevBtn = document.getElementById('carouselPrev');
  const carouselNextBtn = document.getElementById('carouselNext');
  const carouselDots = document.querySelectorAll('.carousel-dot');

  const lanyardAnchor = document.getElementById('lanyardAnchor');
  const lanyardStrap = document.getElementById('lanyardStrap');
  const lanyardCard = document.getElementById('lanyardCard');
  const flipTriggers = document.querySelectorAll('[data-flip-trigger]');

  const projectCards = document.querySelectorAll('.project-card');
  const modalBackdrop = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalClose');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalStack = document.getElementById('modalStack');
  const modalActions = document.getElementById('modalActions');

  const contactForm = document.getElementById('contactForm');
  const sendStage = document.querySelector('.send-btn-stage');
  const sendBtn = document.getElementById('sendBtn');
  const sendBtnText = sendBtn.querySelector('.btn-send-text');
  const formFeedback = document.getElementById('formFeedback');

  let currentLang = localStorage.getItem('arva_lang') || 'id';
  let currentTheme = localStorage.getItem('arva_theme') || 'light';

  // === TOGGLE TEMA & BAHASA ===
  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', currentTheme);
    localStorage.setItem('arva_theme', currentTheme);
  }

  applyTheme(currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  /* =========================================================
     LANGUAGE TOGGLE (ID | EN)
     ========================================================= */
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    htmlEl.setAttribute('lang', currentLang);
    localStorage.setItem('arva_lang', currentLang);

    const dict = i18n[currentLang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!dict[key]) return;

      // Preserve child SVG/dot inside buttons or nav links when targeting text span
      const labelSpan = el.querySelector('.nav-label') || el.querySelector('span:not(.nav-dot)');
      if (el.classList.contains('nav-link') && labelSpan) {
        labelSpan.textContent = dict[key];
      } else if (el.classList.contains('btn') && el.querySelector('svg')) {
        const textSpan = el.querySelector('span');
        if (textSpan) textSpan.textContent = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    // Update form placeholders
    document.getElementById('senderName').placeholder = dict['contact.namePlaceholder'];
    document.getElementById('senderEmail').placeholder = dict['contact.emailPlaceholder'];
    document.getElementById('senderMessage').placeholder = dict['contact.msgPlaceholder'];

    // Update toggle buttons active state
    langButtons.forEach((btn) => {
      const isMatch = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  applyLanguage(currentLang);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  /* =========================================================
     SCROLLSPY FOR FLOATING PILL NAVBAR (3 ITEMS)
     ========================================================= */
  function updateActiveNav() {
    const scrollPos = window.scrollY + 180;
    let activeId = 'tentang';

    sections.forEach((sec) => {
      const id = sec.getAttribute('id');
      if (id === 'tentang' || id === 'riwayat' || id === 'teknologi' || id === 'projek') {
        if (scrollPos >= sec.offsetTop) {
          activeId = id;
        }
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === activeId);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* =========================================================
     TECHNOLOGY CATEGORY FILTER
     ========================================================= */
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      techCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // === FISIKA LANYARD & FLIP KARTU ===
  if (lanyardAnchor && lanyardStrap && lanyardCard) {
    let posX = 0;
    let posY = 0;
    let velX = 0;
    let velY = 0;
    let spinAngle = 0;
    let spinVelocity = 0;
    let targetSpinAngle = null;
    let isDragging = false;
    let startClientX = 0;
    let startClientY = 0;
    let dragBaseX = 0;
    let dragBaseY = 0;
    let movedDistance = 0;

    const springK = 0.068;
    const damping = 0.88;
    const baseStrapHeight = 74;

    function triggerFlip(direction = 1) {
      const currentSnap = Math.round((targetSpinAngle ?? spinAngle) / 180) * 180;
      targetSpinAngle = currentSnap + 180 * direction;
      spinVelocity = 0;
    }

    function updateLanyardPhysics() {
      if (!isDragging) {
        // Pendulum + spring restoring force
        const forceX = -springK * posX;
        const forceY = -springK * posY;
        velX = (velX + forceX) * damping;
        velY = (velY + forceY) * damping;
        posX += velX;
        posY += velY;

        // 3D Spin momentum settling to nearest 180deg face
        if (targetSpinAngle !== null) {
          const diff = targetSpinAngle - spinAngle;
          spinAngle += diff * 0.14;
          if (Math.abs(diff) < 0.25) {
            spinAngle = targetSpinAngle;
            targetSpinAngle = null;
          }
        } else if (Math.abs(spinVelocity) > 0.05) {
          spinAngle += spinVelocity;
          spinVelocity *= 0.94;
          if (Math.abs(spinVelocity) <= 0.45) {
            targetSpinAngle = Math.round(spinAngle / 180) * 180;
            spinVelocity = 0;
          }
        }
      }

      const pendulumTilt = Math.max(-22, Math.min(22, posX * 0.11 + velX * 0.42));
      lanyardAnchor.style.transform = `translate3d(${posX.toFixed(2)}px, ${posY.toFixed(2)}px, 0) rotate(${pendulumTilt.toFixed(2)}deg)`;
      lanyardCard.style.transform = `rotateY(${spinAngle.toFixed(2)}deg)`;

      // Calculate strap angle & length from grommet pin to card clip
      const dx = posX;
      const dy = baseStrapHeight + posY;
      const strapLen = Math.max(52, Math.hypot(dx, dy));
      const strapAngle = -Math.atan2(dx, dy) * (180 / Math.PI);
      lanyardStrap.style.height = `${strapLen.toFixed(1)}px`;
      lanyardStrap.style.transform = `rotate(${strapAngle.toFixed(2)}deg)`;

      // Fade lanyard strap text in/out based on pull stretch distance
      const lanyardStrapText = lanyardStrap.querySelector('.lanyard-strap-text');
      if (lanyardStrapText) {
        const stretchDistance = strapLen - baseStrapHeight;
        const textOpacity = Math.min(1, Math.max(0, (stretchDistance - 15) / 70));
        lanyardStrapText.style.opacity = textOpacity.toFixed(3);
      }

      requestAnimationFrame(updateLanyardPhysics);
    }

    requestAnimationFrame(updateLanyardPhysics);

    function startDrag(clientX, clientY, target) {
      if (target.closest('a') || target.closest('[data-flip-trigger]')) return;
      isDragging = true;
      movedDistance = 0;
      startClientX = clientX;
      startClientY = clientY;
      dragBaseX = posX;
      dragBaseY = posY;
      velX = 0;
      velY = 0;
      targetSpinAngle = null;
      lanyardAnchor.classList.add('is-dragging');
    }

    function moveDrag(clientX, clientY) {
      if (!isDragging) return;
      const dx = clientX - startClientX;
      const dy = clientY - startClientY;
      movedDistance = Math.hypot(dx, dy);

      const nextX = Math.max(-155, Math.min(155, dragBaseX + dx));
      const nextY = Math.max(-30, Math.min(115, dragBaseY + dy));
      velX = (nextX - posX) * 0.55;
      velY = (nextY - posY) * 0.55;
      posX = nextX;
      posY = nextY;
    }

    function endDrag(target) {
      if (!isDragging) return;
      isDragging = false;
      lanyardAnchor.classList.remove('is-dragging');

      if (movedDistance < 7 && !target.closest('a')) {
        triggerFlip(1);
      } else if (Math.abs(velX) > 7) {
        // Fast sideways swipe imparts 3D spin momentum
        spinVelocity = Math.max(-24, Math.min(24, velX * 1.15));
      }
    }

    lanyardAnchor.addEventListener('mousedown', (e) => {
      startDrag(e.clientX, e.clientY, e.target);
    });
    window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
    window.addEventListener('mouseup', (e) => endDrag(e.target));

    lanyardAnchor.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 1) {
          startDrag(e.touches[0].clientX, e.touches[0].clientY, e.target);
        }
      },
      { passive: true }
    );
    window.addEventListener(
      'touchmove',
      (e) => {
        if (isDragging && e.touches.length === 1) {
          moveDrag(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    window.addEventListener('touchend', (e) => endDrag(e.target));

    flipTriggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerFlip(1);
      });
    });

    lanyardCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerFlip(1);
      }
    });
  }

  // === KONTROL CAROUSEL 3D & MODAL ===
  const totalSlides = projectCards.length;
  let activeSlideIndex = 0;
  let autoRotateTimer = null;
  let carouselDragging = false;
  let carouselStartX = 0;
  let carouselDragDelta = 0;

  function getSideOffset() {
    return window.innerWidth < 768 ? 180 : 340;
  }

  function syncCarouselUI() {
    const sideX = getSideOffset();

    projectCards.forEach((card, idx) => {
      let offset;
      if (totalSlides <= 2) {
        offset = idx === activeSlideIndex ? 0 : idx < activeSlideIndex ? -1 : 1;
      } else {
        offset = (idx - activeSlideIndex + totalSlides) % totalSlides;
        if (offset > totalSlides / 2) offset -= totalSlides;
      }

      card.classList.toggle('is-front', offset === 0);

      if (offset === 0) {
        card.style.transform = 'translateX(0px) translateZ(0px) rotateY(0deg) scale(1)';
        card.style.opacity = '1';
        card.style.zIndex = '10';
      } else if (offset === -1) {
        card.style.transform = `translateX(-${sideX}px) translateZ(-130px) rotateY(22deg) scale(0.9)`;
        card.style.opacity = '0.78';
        card.style.zIndex = '5';
      } else {
        card.style.transform = `translateX(${sideX}px) translateZ(-130px) rotateY(-22deg) scale(0.9)`;
        card.style.opacity = '0.78';
        card.style.zIndex = '5';
      }
    });

    carouselDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeSlideIndex);
    });
  }

  function goToSlide(targetIdx) {
    activeSlideIndex = ((targetIdx % totalSlides) + totalSlides) % totalSlides;
    syncCarouselUI();
  }

  function rotateStep(dir) {
    goToSlide(activeSlideIndex + dir);
  }

  function startAutoRotate() {
    stopAutoRotate();
    autoRotateTimer = setInterval(() => {
      if (!carouselDragging && modalBackdrop.hidden) {
        rotateStep(1);
      }
    }, 4500);
  }

  function stopAutoRotate() {
    if (autoRotateTimer) {
      clearInterval(autoRotateTimer);
      autoRotateTimer = null;
    }
  }

  if (carouselScene && carouselTrack) {
    syncCarouselUI();
    startAutoRotate();

    window.addEventListener('resize', syncCarouselUI);

    carouselPrevBtn?.addEventListener('click', () => {
      rotateStep(-1);
      startAutoRotate();
    });

    carouselNextBtn?.addEventListener('click', () => {
      rotateStep(1);
      startAutoRotate();
    });

    carouselDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide));
        startAutoRotate();
      });
    });

    carouselScene.addEventListener('mouseenter', stopAutoRotate);
    carouselScene.addEventListener('mouseleave', () => {
      if (!carouselDragging) startAutoRotate();
    });

    function startCarouselDrag(clientX) {
      carouselDragging = true;
      carouselStartX = clientX;
      carouselDragDelta = 0;
      carouselScene.classList.add('is-dragging');
      stopAutoRotate();
    }

    function moveCarouselDrag(clientX) {
      if (!carouselDragging) return;
      carouselDragDelta = clientX - carouselStartX;
    }

    function endCarouselDrag() {
      if (!carouselDragging) return;
      carouselDragging = false;
      carouselScene.classList.remove('is-dragging');

      if (Math.abs(carouselDragDelta) > 42) {
        rotateStep(carouselDragDelta < 0 ? 1 : -1);
      }
      startAutoRotate();
    }

    carouselScene.addEventListener('mousedown', (e) => startCarouselDrag(e.clientX));
    window.addEventListener('mousemove', (e) => moveCarouselDrag(e.clientX));
    window.addEventListener('mouseup', endCarouselDrag);

    carouselScene.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 1) startCarouselDrag(e.touches[0].clientX);
      },
      { passive: true }
    );
    carouselScene.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length === 1) moveCarouselDrag(e.touches[0].clientX);
      },
      { passive: true }
    );
    carouselScene.addEventListener('touchend', endCarouselDrag);
  }

  function openProjectModal(projectKey) {
    const data = projectsData[projectKey];
    if (!data) return;

    const localized = data[currentLang];
    const dict = i18n[currentLang];

    modalTag.textContent = localized.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = localized.desc;

    modalFeatures.innerHTML = '';
    localized.features.forEach((feat) => {
      const li = document.createElement('li');
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach((item) => {
      const chip = document.createElement('span');
      chip.className = 'stack-chip';
      chip.textContent = item;
      modalStack.appendChild(chip);
    });

    modalActions.innerHTML = '';
    if (data.url) {
      const visitLink = document.createElement('a');
      visitLink.href = data.url;
      visitLink.target = '_blank';
      visitLink.rel = 'noopener noreferrer';
      visitLink.className = 'btn btn-primary';
      visitLink.textContent = dict['modal.visitSite'];
      modalActions.appendChild(visitLink);
    }

    const inquireLink = document.createElement('a');
    inquireLink.href = '#hubungi';
    inquireLink.className = data.url ? 'btn btn-secondary' : 'btn btn-primary';
    inquireLink.textContent = dict['modal.askProject'];
    inquireLink.addEventListener('click', closeProjectModal);
    modalActions.appendChild(inquireLink);

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  projectCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (Math.abs(carouselDragDelta) > 8) return;
      if (idx !== activeSlideIndex) {
        goToSlide(idx);
      } else {
        openProjectModal(card.dataset.project);
      }
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card.dataset.project);
      }
    });
  });

  modalCloseBtn.addEventListener('click', closeProjectModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) {
      closeProjectModal();
    }
  });

  // === FORM KONTAK & ANIMASI PESAWAT KERTAS ===
  let isSending = false;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (isSending) return;

    const dict = i18n[currentLang];
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const message = document.getElementById('senderMessage').value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !message) {
      formFeedback.textContent = dict['contact.errorEmpty'];
      formFeedback.className = 'form-feedback is-error';
      return;
    }

    isSending = true;
    formFeedback.textContent = '';
    formFeedback.className = 'form-feedback';

    // 1. Launch paper airplane & dashed flight trail
    sendStage.classList.remove('is-sent');
    sendStage.classList.add('is-flying');

    // 2. Transition button to Sent + checkmark
    setTimeout(() => {
      sendStage.classList.remove('is-flying');
      sendStage.classList.add('is-sent');
      sendBtnText.textContent = dict['contact.sentBtn'];

      formFeedback.textContent = dict['contact.successMsg'];
      formFeedback.className = 'form-feedback is-success';

      // Open Gmail Web Compose pre-filled with the message
      const subject = encodeURIComponent(`[Portfolio] Pesan dari ${name}`);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
      window.open(
        `https://mail.google.com/mail/?view=cm&to=arvarizzygg@gmail.com&su=${subject}&body=${body}`,
        '_blank',
        'noopener,noreferrer'
      );

    // 3. Reset button back to normal
      setTimeout(() => {
        sendStage.classList.remove('is-sent');
        sendBtnText.textContent = i18n[currentLang]['contact.sendBtn'];
        contactForm.reset();
        isSending = false;
      }, 2800);
    }, 900);
  });

  // === CUSTOM CURSOR DOT (DESKTOP LERP) ===
  const cursorDot = document.querySelector('.custom-cursor-dot');
  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (cursorDot && isDesktopPointer) {
    let mouseX = -100;
    let mouseY = -100;
    let dotX = -100;
    let dotY = -100;
    let currentScale = 1;
    let targetScale = 1;

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.classList.add('is-visible');

        const interactive = e.target.closest('a, button, .lanyard-anchor, .project-card, [role="button"]');
        if (interactive) {
          targetScale = 2;
          cursorDot.classList.add('is-hovering');
        } else {
          targetScale = 1;
          cursorDot.classList.remove('is-hovering');
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('is-visible');
    });

    function animateCursorDot() {
      dotX += (mouseX - dotX) * 0.18;
      dotY += (mouseY - dotY) * 0.18;
      currentScale += (targetScale - currentScale) * 0.18;

      cursorDot.style.transform = `translate3d(${(dotX - 4.5).toFixed(2)}px, ${(dotY - 4.5).toFixed(2)}px, 0) scale(${currentScale.toFixed(3)})`;
      requestAnimationFrame(animateCursorDot);
    }

    requestAnimationFrame(animateCursorDot);
  }

  // === HERO TYPEWRITER EFFECT (ID / EN) ===
  const typewriterEl = document.getElementById('typewriterText');
  const typewriterPhrases = {
    id: [
      'Frontend Web Developer.',
      'Spesialis Tampilan Responsif.',
      'Pengembang Web Interaktif.',
      'Merancang UI Bersih & Presisi.',
    ],
    en: [
      'Frontend Web Developer.',
      'Responsive UI Specialist.',
      'Interactive Web Builder.',
      'Crafting Clean & Precise Interfaces.',
    ],
  };

  if (typewriterEl) {
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let lastLang = currentLang;

    function tickTypewriter() {
      if (lastLang !== currentLang) {
        lastLang = currentLang;
        phraseIdx = 0;
        charIdx = 0;
        isDeleting = false;
      }

      const list = typewriterPhrases[currentLang] || typewriterPhrases.id;
      const currentPhrase = list[phraseIdx % list.length];

      if (!isDeleting) {
        charIdx++;
        typewriterEl.textContent = currentPhrase.slice(0, charIdx);
        if (charIdx >= currentPhrase.length) {
          isDeleting = true;
          setTimeout(tickTypewriter, 1600);
          return;
        }
        setTimeout(tickTypewriter, 62);
      } else {
        charIdx--;
        typewriterEl.textContent = currentPhrase.slice(0, charIdx);
        if (charIdx <= 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % list.length;
          setTimeout(tickTypewriter, 320);
          return;
        }
        setTimeout(tickTypewriter, 34);
      }
    }

    tickTypewriter();
  }
})();
