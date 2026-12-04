/**
 * Pet360 Global Core Script
 * - Guarantees EVERY CTA & page navigation loads strictly from the top (y = 0)
 * - Fixed header shadow + responsive mobile menu
 * - Shared lightweight cart & active order state (localStorage)
 * - Smooth IntersectionObserver reveal animations
 */

(function () {
  'use strict';

  // 1. Force every page load (and bfcache restore) to start cleanly from the top
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  function scrollToVeryTop(smooth) {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: smooth ? 'smooth' : 'instant'
    });
  }

  // Immediate scroll-to-top on initial load & pageshow
  scrollToVeryTop(false);
  window.addEventListener('pageshow', function () {
    scrollToVeryTop(false);
  });

  // 2. Intercept ALL CTAs so clicking any CTA always loads from above (top: 0)
  document.addEventListener('click', function (e) {
    const cta = e.target.closest('[data-cta], a.btn, button.btn');
    if (!cta) return;

    // If it's a link pointing to another page (possibly with a hash), strip hash so it loads from top
    if (cta.tagName === 'A') {
      const href = cta.getAttribute('href') || '';
      if (href === '' || href === '#') {
        e.preventDefault();
        scrollToVeryTop(true);
        return;
      }
      if (href.startsWith('#')) {
        // Same-page CTA: scroll to very top so view opens from above
        e.preventDefault();
        scrollToVeryTop(true);
        return;
      }
      // Cross-page navigation: ensure clean top load (strip hash if any)
      if (href.includes('#') && !href.startsWith('http')) {
        e.preventDefault();
        const cleanUrl = href.split('#')[0] || 'index.html';
        sessionStorage.setItem('pet360_force_top', '1');
        window.location.href = cleanUrl;
      } else {
        sessionStorage.setItem('pet360_force_top', '1');
      }
    } else if (cta.hasAttribute('data-top-on-click')) {
      scrollToVeryTop(true);
    }
  });

  // 3. Shared Cart & Order Store
  const STORAGE_KEY = 'pet360_cart_v1';
  const ORDER_KEY = 'pet360_active_order_v1';

  window.Pet360Store = {
    getCart: function () {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      } catch {
        return [];
      }
    },
    saveCart: function (items) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      this.updateCartBadges();
    },
    addToCart: function (item) {
      const cart = this.getCart();
      const existing = cart.find(function (i) { return i.id === item.id; });
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          id: item.id,
          name: item.name,
          price: item.price,
          tag: item.tag || 'Fresh Meal',
          qty: 1
        });
      }
      this.saveCart(cart);
      this.setActiveOrder({
        orderId: 'P360-' + Math.floor(100000 + Math.random() * 900000),
        itemName: item.name,
        total: item.price,
        city: 'Bengaluru — Indiranagar Hub',
        etaMinutes: 26,
        startedAt: Date.now()
      });
      showToast('Added "' + item.name + '" — Ready for 30-Min Delivery!');
    },
    getActiveOrder: function () {
      try {
        return JSON.parse(localStorage.getItem(ORDER_KEY)) || {
          orderId: 'P360-482910',
          itemName: 'Fresh Chicken & Sweet Potato Bowl (Vet Rx)',
          total: 349,
          city: 'Mumbai — Bandra West Micro-Kitchen',
          etaMinutes: 24,
          startedAt: Date.now()
        };
      } catch {
        return null;
      }
    },
    setActiveOrder: function (order) {
      localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    },
    updateCartBadges: function () {
      const cart = this.getCart();
      const count = cart.reduce(function (sum, i) { return sum + (i.qty || 1); }, 0);
      document.querySelectorAll('[data-cart-count]').forEach(function (el) {
        el.textContent = count;
      });
    }
  };

  function showToast(message) {
    let toast = document.getElementById('pet360-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'pet360-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.__pet360ToastTimer);
    window.__pet360ToastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 3200);
  }
  window.Pet360Toast = showToast;

  // 4. DOM Ready Initializers
  document.addEventListener('DOMContentLoaded', function () {
    scrollToVeryTop(false);
    window.Pet360Store.updateCartBadges();

    // Fixed header elevation on scroll
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = function () {
        if (window.scrollY > 12) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Mobile drawer toggle
    const toggleBtn = document.querySelector('[data-menu-toggle]');
    const mobileNav = document.getElementById('mobile-nav');
    if (toggleBtn && mobileNav) {
      toggleBtn.addEventListener('click', function () {
        const isOpen = mobileNav.classList.toggle('open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // Smooth scroll-reveal animation
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length > 0) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

      reveals.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }
  });
})();
