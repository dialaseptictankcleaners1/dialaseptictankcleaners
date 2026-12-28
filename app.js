/* ==========================================================================
   DIAL-A-SEPTIC TANK CLEANERS - OPTIMIZED CLIENT JAVASCRIPT
   Navbar, Deferred Hero Video, Forms & WhatsApp Dispatch, Counters, Reveals, Cookies
   ========================================================================== */

if (window.location.pathname === '/index.html' || window.location.pathname === '/home/index.html') {
  try {
    window.history.replaceState(null, '', '/home' + window.location.hash);
  } catch (e) {}
}

const PHONE_NUMBER = '918019993611';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroVideo();
  initBookingForms();
  initStatsCounter();
  initTestimonialVideos();
  initScrollReveals();
  initLegalTOC();
  initCookieConsent();
});

/* 1. NAVBAR & STICKY HEADER */
function initNavbar() {
  const header = document.querySelector('.header-nav');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (header) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          header.classList.toggle('scrolled', window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* 2. BOOKING FORMS & LEAD CAPTURE */
function initBookingForms() {
  const heroForm = document.getElementById('heroDispatchForm');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = document.getElementById('heroService').value;
      const locality = document.getElementById('heroLocality').value;
      const phone = document.getElementById('heroPhone').value;

      if (!phone || phone.length < 10) {
        showToast('⚠️ Please enter a valid 10-digit mobile number.');
        return;
      }

      showToast('🚀 Emergency Dispatch Request Received! Connecting via WhatsApp...');

      setTimeout(() => {
        const message = `🚨 *EMERGENCY DISPATCH REQUEST*%0A%0A• Service: ${encodeURIComponent(service)}%0A• Locality: ${encodeURIComponent(locality)}%0A• Contact Phone: ${encodeURIComponent(phone)}%0A%0APlease confirm nearest tanker ETA immediately!`;
        window.open(`https://wa.me/${PHONE_NUMBER}?text=${message}`, '_blank', 'noopener');
        heroForm.reset();
      }, 700);
    });
  }

  const contactForm = document.getElementById('mainContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value;
      const phone = document.getElementById('contactPhone').value;
      const service = document.getElementById('contactService').value;
      const notes = document.getElementById('contactNotes').value;

      if (!phone || phone.length < 10) {
        showToast('⚠️ Please enter a valid 10-digit mobile number.');
        return;
      }

      showToast('✅ Booking Request Created! Opening WhatsApp...');

      setTimeout(() => {
        const message = `*BOOKING / AMC INQUIRY*%0A%0A• Name: ${encodeURIComponent(name)}%0A• Phone: ${encodeURIComponent(phone)}%0A• Service: ${encodeURIComponent(service)}%0A• Notes: ${encodeURIComponent(notes || 'None')}%0A%0AFrom www.dialaseptictankcleaners.com`;
        window.open(`https://wa.me/${PHONE_NUMBER}?text=${message}`, '_blank', 'noopener');
        contactForm.reset();
      }, 700);
    });
  }
}

/* 3. TOAST NOTIFICATION */
function showToast(text) {
  let toast = document.getElementById('liveToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'liveToast';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

/* 4. STATS ANIMATION & SMOOTH NUMERICAL COUNTER */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(numEl => {
          const rawText = numEl.textContent.trim();
          if (rawText.includes('1,200+')) {
            animateNumber(numEl, 0, 1200, 1200, (val) => `${val.toLocaleString('en-IN')}+`);
          } else if (rawText.includes('100%')) {
            animateNumber(numEl, 0, 100, 1000, (val) => `${val}%`);
          }
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  const statsSec = document.querySelector('.stats-section');
  if (statsSec) observer.observe(statsSec);
}

function animateNumber(element, start, end, duration, formatFn) {
  let startTime = null;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (end - start) * eased);
    element.textContent = formatFn ? formatFn(current) : current;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      element.textContent = formatFn ? formatFn(end) : end;
    }
  }
  window.requestAnimationFrame(step);
}

/* 5. SCROLL REVEAL ENGINE */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!revealElements.length) return;

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('revealed'));
    return;
  }

  document.querySelectorAll('.reveal-stagger').forEach(container => {
    Array.from(container.children).forEach((child, idx) => {
      child.style.transitionDelay = `${Math.min(idx, 5) * 0.08}s`;
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '60px 0px',
    threshold: 0.05
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* 6. HERO VIDEO BACKGROUND (DEFERRED TO PROTECT LCP & MOBILE DATA) */
function initHeroVideo() {
  const heroVideo = document.getElementById('heroVideoBg');
  if (!heroVideo) return;

  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g')) {
    return;
  }

  const startHeroVideo = () => {
    const src = heroVideo.getAttribute('data-src');
    if (src && !heroVideo.getAttribute('src')) {
      heroVideo.src = src;
    }
    heroVideo.muted = true;
    heroVideo.playsInline = true;

    heroVideo.addEventListener('timeupdate', () => {
      if (heroVideo.currentTime >= 20) {
        heroVideo.currentTime = 0;
        heroVideo.play().catch(() => {});
      }
    });

    heroVideo.addEventListener('playing', () => {
      heroVideo.classList.add('is-playing');
    }, { once: true });

    const p = heroVideo.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }
  };

  const scheduleStart = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => setTimeout(startHeroVideo, 800), { timeout: 2500 });
    } else {
      setTimeout(startHeroVideo, 1500);
    }
  };

  if (document.readyState === 'complete') {
    scheduleStart();
  } else {
    window.addEventListener('load', scheduleStart, { once: true });
  }
}

/* 7. PERMANENTLY MUTED TESTIMONIAL VIDEOS */
function initTestimonialVideos() {
  const testimonialVideos = document.querySelectorAll('.video-reviews-section video');
  if (!testimonialVideos.length) return;

  testimonialVideos.forEach(video => {
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;

    const enforceMute = () => {
      if (!video.muted || video.volume > 0) {
        video.muted = true;
        video.volume = 0;
      }
    };

    ['volumechange', 'play', 'playing'].forEach(evt => {
      video.addEventListener(evt, enforceMute);
    });
  });
}

/* 8. LEGAL & POLICY PAGES TOC TRACKER */
function initLegalTOC() {
  const tocLinks = document.querySelectorAll('.legal-toc .toc-link');
  const sections = document.querySelectorAll('.legal-content .legal-card');
  if (!tocLinks.length || !sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        tocLinks.forEach(link => {
          const match = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', match);
          if (match && window.innerWidth <= 960) {
            link.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        });
      }
    });
  }, {
    rootMargin: '-80px 0px -60% 0px',
    threshold: 0.05
  });

  sections.forEach(sec => observer.observe(sec));
}

/* 9. COOKIE CONSENT BANNER & PREFERENCE MANAGEMENT */
function initCookieConsent() {
  const COOKIE_STORAGE_KEY = 'dial_a_septic_cookie_choice';
  const savedChoice = localStorage.getItem(COOKIE_STORAGE_KEY);

  const statusEl = document.getElementById('cookieCurrentStatus');
  const btnAcceptManual = document.getElementById('btnAcceptCookiesManual');
  const btnRejectManual = document.getElementById('btnRejectCookiesManual');

  function updateStatusDisplay() {
    const current = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!statusEl) return;
    if (current === 'accepted') {
      statusEl.textContent = 'Accepted (All Cookies Enabled)';
      statusEl.style.color = 'var(--primary-brand)';
    } else if (current === 'rejected') {
      statusEl.textContent = 'Rejected (Essential Only)';
      statusEl.style.color = 'var(--accent-highlight)';
    } else {
      statusEl.textContent = 'Not Set (Pending Choice)';
      statusEl.style.color = 'var(--supporting-neutral)';
    }
  }

  updateStatusDisplay();

  if (btnAcceptManual) {
    btnAcceptManual.addEventListener('click', () => {
      localStorage.setItem(COOKIE_STORAGE_KEY, 'accepted');
      updateStatusDisplay();
      showToast('✓ Cookie preference saved: All cookies accepted.');
    });
  }

  if (btnRejectManual) {
    btnRejectManual.addEventListener('click', () => {
      localStorage.setItem(COOKIE_STORAGE_KEY, 'rejected');
      updateStatusDisplay();
      showToast('✓ Cookie preference saved: Non-essential rejected.');
    });
  }

  if (savedChoice) return;

  const showBanner = () => {
    let banner = document.getElementById('cookieConsentBanner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'cookieConsentBanner';
      banner.className = 'cookie-consent-banner';
      banner.innerHTML = `
        <div class="cookie-consent-header">
          <span class="cookie-consent-icon">🍪</span>
          <div class="cookie-consent-title">We Value Your Privacy</div>
        </div>
        <p class="cookie-consent-desc">
          We use essential cookies to ensure rapid WhatsApp &amp; phone booking, and to analyze website performance. Read our <a href="/cookies">Cookies Policy</a>.
        </p>
        <div class="cookie-consent-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btnAcceptCookies">Accept Cookies</button>
          <button type="button" class="btn btn-outline btn-sm" id="btnRejectCookies">Reject Non-Essential</button>
        </div>
      `;
      document.body.appendChild(banner);
    }

    requestAnimationFrame(() => banner.classList.add('show'));

    const acceptBtn = document.getElementById('btnAcceptCookies');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        localStorage.setItem(COOKIE_STORAGE_KEY, 'accepted');
        banner.classList.remove('show');
        updateStatusDisplay();
        showToast('✓ Cookies accepted. Thank you!');
      });
    }

    const rejectBtn = document.getElementById('btnRejectCookies');
    if (rejectBtn) {
      rejectBtn.addEventListener('click', () => {
        localStorage.setItem(COOKIE_STORAGE_KEY, 'rejected');
        banner.classList.remove('show');
        updateStatusDisplay();
        showToast('✓ Non-essential cookies rejected.');
      });
    }
  };

  setTimeout(showBanner, 1800);
}
