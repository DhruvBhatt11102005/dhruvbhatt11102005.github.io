/* --------------------------------------------------------------------------
   DHRUV BHATT PORTFOLIO — INTERACTIVE UI & 3D MOTION LOGIC
   -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader sequence
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('loaded');
      }, 700);
    });
  }

  // 2. Custom Interactive 3D Dual Cursor
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  
  if (cursorDot && cursorRing && window.innerWidth > 900) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }, { passive: true });

    function renderCursorRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      requestAnimationFrame(renderCursorRing);
    }
    renderCursorRing();

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .glass-card, .tilt-3d');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  }

  // 3. Scroll Progress & Sticky Navbar
  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  // 4. 3D Tilt Effect on Cards
  const tiltCards = document.querySelectorAll('.tilt-3d');
  
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
      
      // Pass mouse coordinates for dynamic glass spotlight
      card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });

  // 5. Hero Browser Stage Typing & Scene Rotation
  const stageUrls = [
    "dhruvbhatt11102005.github.io/Seawind_Animation/",
    "dhruvbhatt11102005.github.io/Kshipra_PharmaChem/",
    "dhruvbhatt11102005.github.io/Xelans_Market_2_Design/"
  ];

  const typedUrlEl = document.getElementById('typedUrl');
  const stageScenes = document.querySelectorAll('.stage-scene');
  let currentUrlIdx = 0;
  let currentCharIdx = 0;
  let isDeleting = false;

  function typeStageUrl() {
    if (!typedUrlEl) return;

    const currentUrl = stageUrls[currentUrlIdx];

    if (!isDeleting) {
      currentCharIdx++;
      typedUrlEl.textContent = currentUrl.substring(0, currentCharIdx);

      if (currentCharIdx === currentUrl.length) {
        isDeleting = true;
        setTimeout(typeStageUrl, 2000);
        return;
      }
    } else {
      currentCharIdx--;
      typedUrlEl.textContent = currentUrl.substring(0, currentCharIdx);

      if (currentCharIdx === 0) {
        isDeleting = false;
        currentUrlIdx = (currentUrlIdx + 1) % stageUrls.length;

        // Switch active scene visual
        stageScenes.forEach((scene, idx) => {
          scene.classList.toggle('active', idx === currentUrlIdx);
        });
      }
    }

    setTimeout(typeStageUrl, isDeleting ? 30 : 60);
  }

  typeStageUrl();

  // 6. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((el) => revealObserver.observe(el));

  // 7. Animated Statistics Counter
  const countElements = document.querySelectorAll('[data-counter]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetVal = parseInt(el.getAttribute('data-counter'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        let currentVal = 0;
        const duration = 1500;
        const stepTime = 30;
        const increment = Math.max(1, Math.ceil(targetVal / (duration / stepTime)));

        const timer = setInterval(() => {
          currentVal += increment;
          if (currentVal >= targetVal) {
            currentVal = targetVal;
            clearInterval(timer);
          }
          el.textContent = `${currentVal}${suffix}`;
        }, stepTime);

        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  countElements.forEach((el) => countObserver.observe(el));

  // 8. Navigation Active State Observer
  const navButtons = document.querySelectorAll('nav.nav-menu button');
  const sectionIds = ['about', 'experience', 'work', 'skills', 'contact'];
  
  window.addEventListener('scroll', () => {
    let currentActiveSection = '';

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 0) {
          currentActiveSection = id;
        }
      }
    });

    navButtons.forEach((btn) => {
      const target = btn.getAttribute('data-target');
      btn.classList.toggle('active', target === currentActiveSection);
    });
  }, { passive: true });

  // Nav Button Scroll Handler
  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 9. Toast Notification & Interactive Contact Button Handlers
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  document.body.appendChild(toast);

  let toastTimer = null;
  function showToast(message) {
    toast.innerHTML = `<span>✨</span><span>${message}</span>`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // Email Copy & Open Handler for all mailto links (Navbar, Contact Card, etc.)
  const mailtoLinks = document.querySelectorAll('a[href^="mailto:"]');
  mailtoLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const email = 'dtbhatt2005@gmail.com';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => {
          showToast('Email copied to clipboard! (dtbhatt2005@gmail.com)');
        }).catch(() => {
          showToast('Opening email client...');
        });
      } else {
        showToast('Opening email client...');
      }
    });
  });

  // Phone Copy Handler
  const phoneBtn = document.getElementById('phoneContactBtn');
  if (phoneBtn) {
    phoneBtn.addEventListener('click', (e) => {
      const phone = '+918401587100';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(phone).then(() => {
          showToast('Phone number copied to clipboard! (+91 84015 87100)');
        }).catch(() => {
          showToast('Calling +91 84015 87100...');
        });
      }
    });
  }
});
