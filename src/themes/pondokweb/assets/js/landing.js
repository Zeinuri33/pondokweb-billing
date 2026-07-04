/**
 * Pondok Web — Landing Page JavaScript
 * Interactive features for the premium SaaS landing page.
 * Zero dependencies, vanilla JS.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ============================================
     1. NAVBAR SCROLL EFFECT
     ============================================ */
  const navbar = document.getElementById('landing-navbar');

  const handleNavbarScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ============================================
     2. MOBILE MENU TOGGLE
     ============================================ */
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const menuOverlay = document.getElementById('mobile-overlay');
  const menuPanel = document.getElementById('mobile-panel');
  const menuClose = document.getElementById('mobile-close');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  const openMenu = () => {
    if (!menuOverlay || !menuPanel) return;
    menuOverlay.classList.add('open');
    menuPanel.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (menuIconOpen) menuIconOpen.classList.add('hidden');
    if (menuIconClose) menuIconClose.classList.remove('hidden');
  };

  const closeMenu = () => {
    if (!menuOverlay || !menuPanel) return;
    menuOverlay.classList.remove('open');
    menuPanel.classList.remove('open');
    document.body.style.overflow = '';
    if (menuIconOpen) menuIconOpen.classList.remove('hidden');
    if (menuIconClose) menuIconClose.classList.add('hidden');
  };

  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* ============================================
     3. SMOOTH SCROLL FOR ANCHOR LINKS
     ============================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight : 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  /* ============================================
     4. DOMAIN CHECKER SIMULATION
     ============================================ */
  const domainForm = document.getElementById('domain-checker-form');
  const domainInput = document.getElementById('domain-input');
  const domainResult = document.getElementById('domain-result');
  const domainCheckBtn = document.getElementById('domain-check-btn');
  const signupUrl = domainCheckBtn ? domainCheckBtn.getAttribute('data-signup-url') || '/signup' : '/signup';

  const domainTLDs = [
    { tld: '.com', price: 'Rp 149K/thn', available: true },
    { tld: '.id', price: 'Rp 99K/thn', available: true },
    { tld: '.net', price: 'Rp 129K/thn', available: false },
    { tld: '.org', price: 'Rp 119K/thn', available: true },
    { tld: '.web.id', price: 'Rp 79K/thn', available: true },
  ];

  const checkDomain = (query) => {
    if (!query || query.trim() === '') {
      domainResult.innerHTML =
        '<div class="p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 flex items-center gap-3">' +
        '<svg class="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
        '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' +
        'Masukkan nama domain yang ingin dicari.</div>';
      domainResult.classList.remove('hidden');
      return;
    }

    const name = query.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (name.length < 2) {
      domainResult.innerHTML =
        '<div class="p-4 bg-orange-50 border border-orange-200 rounded-xl text-sm text-orange-600 flex items-center gap-3">' +
        '<svg class="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
        '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>' +
        'Nama domain minimal 2 karakter.</div>';
      domainResult.classList.remove('hidden');
      return;
    }

    domainCheckBtn.disabled = true;
    domainCheckBtn.innerHTML =
      '<svg class="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<circle cx="12" cy="12" r="10" stroke-dasharray="31.4 31.4" stroke-linecap="round"/></svg> Mencari...';

    setTimeout(() => {
      const resultsHtml = domainTLDs.map(tld => {
        const fullDomain = name + tld.tld;
        const statusIcon = tld.available
          ? '<svg class="w-5 h-5 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
          : '<svg class="w-5 h-5 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
        const statusText = tld.available
          ? '<span class="text-green-600 font-medium">Tersedia</span>'
          : '<span class="text-red-400">Tidak tersedia</span>';
        const buyLink = tld.available
          ? '<a href="' + signupUrl + '" class="px-3 py-1.5 bg-[#2C31B3] text-white text-xs font-semibold rounded-lg hover:bg-[#1E248C] transition no-underline">Beli</a>'
          : '';

        return '<div class="domain-result-tld flex items-center justify-between p-3 border-b border-gray-100 last:border-0">' +
          '<div class="flex items-center gap-3">' + statusIcon +
          '<div><span class="font-semibold text-gray-900">' + fullDomain + '</span>' +
          '<p class="text-xs text-gray-400">' + tld.price + '</p></div></div>' +
          '<div class="flex items-center gap-2">' + statusText + buyLink + '</div></div>';
      }).join('');

      const availableCount = domainTLDs.filter(d => d.available).length;

      domainResult.innerHTML =
        '<div class="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">' +
        '<div class="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">' +
        '<span class="text-sm font-semibold text-gray-700">Hasil pencarian untuk "' + name + '"</span>' +
        '<span class="text-xs text-gray-400">' + availableCount + ' domain tersedia</span></div>' +
        resultsHtml +
        '<div class="px-4 py-3 bg-gray-50 border-t border-gray-100 text-center">' +
        '<a href="' + signupUrl + '" class="text-sm text-[#2C31B3] font-semibold hover:underline">Lihat semua domain &#8594;</a></div></div>';

      domainResult.classList.remove('hidden');
      domainCheckBtn.disabled = false;
      domainCheckBtn.innerHTML =
        '<svg class="icon-pw icon-pw-sm" viewBox="0 0 24 24"><use href="#search"/></svg> Cari Domain';
    }, 1200);
  };

  if (domainForm) {
    domainForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (domainInput) checkDomain(domainInput.value);
    });
  }

  if (domainInput) {
    domainInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        checkDomain(domainInput.value);
      }
    });
  }

  /* ============================================
     5. FAQ ACCORDION
     ============================================ */
  document.querySelectorAll('.faq-item').forEach(item => {
    const summary = item.querySelector('summary');
    const answer = item.querySelector('.faq-answer');

    if (item.hasAttribute('open') && answer) {
      answer.classList.remove('hidden');
    }

    if (summary) {
      summary.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = item.hasAttribute('open');

        document.querySelectorAll('.faq-item[open]').forEach(other => {
          if (other !== item) {
            other.removeAttribute('open');
            const otherAnswer = other.querySelector('.faq-answer');
            if (otherAnswer) otherAnswer.classList.add('hidden');
            const otherIcon = other.querySelector('.faq-icon');
            if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
          }
        });

        if (isOpen) {
          item.removeAttribute('open');
          if (answer) answer.classList.add('hidden');
        } else {
          item.setAttribute('open', '');
          if (answer) answer.classList.remove('hidden');
        }
      });
    }
  });

  /* ============================================
     6. COUNTER ANIMATION
     ============================================ */
  const animateCounter = (el) => {
    const raw = el.getAttribute('data-target');
    const target = parseFloat(raw);
    if (isNaN(target)) return;

    const isDecimal = raw.indexOf('.') !== -1;
    const decimals = isDecimal ? (raw.split('.')[1] || '').length : 0;

    const duration = 2000;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      if (isDecimal) {
        el.textContent = current.toFixed(decimals);
      } else {
        el.textContent = Math.round(current);
      }

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = isDecimal ? target.toFixed(decimals) : Math.round(target);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.counter').forEach(counter => {
          if (!counter.dataset.animated) {
            counter.dataset.animated = 'true';
            animateCounter(counter);
          }
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.getElementById('stats');
  if (statsSection) counterObserver.observe(statsSection);

  /* ============================================
     7. PRICING TOGGLE
     ============================================ */
  const pricingToggle = document.getElementById('pricing-toggle');
  const toggleDot = document.getElementById('pricing-toggle-dot');
  let isYearly = false;

  const updatePricing = () => {
    isYearly = !isYearly;

    if (toggleDot) {
      toggleDot.style.transform = isYearly ? 'translateX(28px)' : 'translateX(0)';
    }

    document.querySelectorAll('.pricing-amount').forEach(el => {
      const monthlyPrice = el.dataset.monthly;
      const yearlyPrice = el.dataset.yearly;
      if (isYearly && yearlyPrice) {
        el.textContent = 'Rp ' + parseInt(yearlyPrice).toLocaleString('id-ID') + 'K';
      } else if (monthlyPrice) {
        el.textContent = 'Rp ' + parseInt(monthlyPrice).toLocaleString('id-ID') + 'K';
      }
    });

    document.querySelectorAll('.pricing-period-label').forEach(el => {
      const monthlyLabel = el.dataset.monthlyLabel || '';
      if (isYearly) {
        el.textContent = 'Hemat 20% dengan langganan tahunan';
        el.classList.add('text-green-600', 'font-medium');
        el.classList.remove('text-gray-400');
      } else {
        el.textContent = monthlyLabel;
        el.classList.remove('text-green-600', 'font-medium');
        el.classList.add('text-gray-400');
      }
    });

    if (pricingToggle) {
      pricingToggle.classList.toggle('bg-[#2C31B3]');
      pricingToggle.classList.toggle('bg-gray-200');
    }
  };

  if (pricingToggle) {
    pricingToggle.addEventListener('click', updatePricing);
  }

  /* ============================================
     8. SCROLL REVEAL ANIMATIONS
     ============================================ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  /* ============================================
     9. STAT ITEMS STAGGERED DELAY
     ============================================ */
  document.querySelectorAll('#stats .stat-item').forEach((item, index) => {
    item.style.transitionDelay = (index * 0.1) + 's';
  });

  /* ============================================
     10. DARK MODE TOGGLE
     ============================================ */
  const htmlEl = document.documentElement;
  const darkToggle = document.getElementById('dark-mode-toggle');
  const darkToggleMobile = document.getElementById('dark-mode-toggle-mobile');
  const moonIcon = document.getElementById('dark-mode-icon-moon');
  const sunIcon = document.getElementById('dark-mode-icon-sun');
  const moonIconMobile = document.getElementById('dark-mode-icon-moon-mobile');
  const sunIconMobile = document.getElementById('dark-mode-icon-sun-mobile');
  const darkLabelMobile = document.getElementById('dark-mode-label-mobile');

  const isDarkMode = () => htmlEl.classList.contains('dark');

  const setDarkMode = (enabled) => {
    if (enabled) {
      htmlEl.classList.add('dark');
      localStorage.setItem('pondokweb-dark-mode', 'dark');
    } else {
      htmlEl.classList.remove('dark');
      localStorage.setItem('pondokweb-dark-mode', 'light');
    }
    updateDarkIcons(enabled);
  };

  const updateDarkIcons = (enabled) => {
    if (moonIcon) moonIcon.classList.toggle('hidden', enabled);
    if (sunIcon) sunIcon.classList.toggle('hidden', !enabled);
    if (moonIconMobile) moonIconMobile.classList.toggle('hidden', enabled);
    if (sunIconMobile) sunIconMobile.classList.toggle('hidden', !enabled);
    if (darkLabelMobile) darkLabelMobile.textContent = enabled ? 'Mode Terang' : 'Mode Gelap';
  };

  const toggleDarkMode = () => setDarkMode(!isDarkMode());

  // Initialize dark mode: check localStorage first, then system preference
  const stored = localStorage.getItem('pondokweb-dark-mode');
  if (stored === 'dark') {
    setDarkMode(true);
  } else if (stored === 'light') {
    setDarkMode(false);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setDarkMode(true);
  } else {
    setDarkMode(false);
  }

  // Listen for system preference changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      // Only auto-switch if user hasn't set a manual preference
      if (!localStorage.getItem('pondokweb-dark-mode')) {
        setDarkMode(e.matches);
      }
    });
  }

  if (darkToggle) darkToggle.addEventListener('click', toggleDarkMode);
  if (darkToggleMobile) darkToggleMobile.addEventListener('click', toggleDarkMode);

  /* ============================================
     11. ENHANCED SCROLL REVEAL — section headers & cards
     ============================================ */
  const revealElements = () => {
    // Add .reveal to section headers that aren't already animated
    document.querySelectorAll('section[id] .text-center.max-w-3xl').forEach(el => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
      }
    });

    // Add .reveal to pricing cards with staggered delay
    document.querySelectorAll('#pricing .pricing-card').forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        el.style.transitionDelay = (i * 0.12) + 's';
      }
    });

    // Add .reveal to portfolio items with staggered delay
    document.querySelectorAll('#portfolio .group').forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        el.style.transitionDelay = (i * 0.12) + 's';
      }
    });

    // Add .reveal to product cards with staggered delay
    document.querySelectorAll('#products .product-card').forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        el.style.transitionDelay = (i * 0.12) + 's';
      }
    });

    // Add .reveal to testimonial cards with staggered delay
    document.querySelectorAll('#testimonials .testimonial-card').forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        el.style.transitionDelay = (i * 0.1) + 's';
      }
    });

    // Add .reveal to FAQ items with staggered delay
    document.querySelectorAll('#faq details.faq-item').forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        el.style.transitionDelay = (i * 0.08) + 's';
      }
    });

    // Add .reveal to domain preview items
    document.querySelectorAll('#domain .domain-preview').forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        el.style.transitionDelay = (i * 0.06) + 's';
      }
    });

    // Observe all .reveal elements
    document.querySelectorAll('.reveal').forEach(el => {
      revealObserver.observe(el);
    });
  };

  // Run after DOM is ready (slight delay for dynamic elements)
  revealElements();

  /* ============================================
     12. ESC KEY TO CLOSE MOBILE MENU
     ============================================ */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuPanel && menuPanel.classList.contains('open')) {
      closeMenu();
    }
  });
});
