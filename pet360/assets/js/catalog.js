/**
 * Pet360 Menu & Pet Events Interactive Filters + RSVP + Quick Order
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // Filter pills (works for both Menu categories and Pet Events Tier-1 city filters)
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      const groupName = group.getAttribute('data-filter-group');
      const pills = group.querySelectorAll('[data-filter]');
      const items = document.querySelectorAll('[data-filter-target="' + groupName + '"]');

      pills.forEach(function (pill) {
        pill.addEventListener('click', function () {
          const val = pill.getAttribute('data-filter');
          pills.forEach(function (p) { p.classList.remove('active'); });
          pill.classList.add('active');

          items.forEach(function (card) {
            const tags = (card.getAttribute('data-tags') || '').toLowerCase();
            if (val === 'all' || tags.includes(val.toLowerCase())) {
              card.style.display = '';
            } else {
              card.style.display = 'none';
            }
          });
        });
      });
    });

    // Add-to-cart buttons on Menu page
    document.querySelectorAll('[data-add-meal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const meal = {
          id: btn.getAttribute('data-meal-id'),
          name: btn.getAttribute('data-meal-name'),
          price: parseInt(btn.getAttribute('data-meal-price'), 10) || 349,
          tag: btn.getAttribute('data-meal-tag') || '30-Min Fresh'
        };
        if (window.Pet360Store) {
          window.Pet360Store.addToCart(meal);
        }
      });
    });

    // Order & Track Now buttons (saves meal + navigates to top of tracking.html)
    document.querySelectorAll('[data-order-now]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const meal = {
          id: btn.getAttribute('data-meal-id'),
          name: btn.getAttribute('data-meal-name'),
          price: parseInt(btn.getAttribute('data-meal-price'), 10) || 349,
          tag: 'Express 30-Min'
        };
        if (window.Pet360Store) {
          window.Pet360Store.addToCart(meal);
        }
        window.location.href = 'tracking.html';
      });
    });

    // Event RSVP buttons
    document.querySelectorAll('[data-rsvp-event]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const eventTitle = btn.getAttribute('data-rsvp-event');
        if (btn.classList.contains('rsvped')) {
          if (window.Pet360Toast) {
            window.Pet360Toast('You already hold a VIP Paw Pass for ' + eventTitle + '!');
          }
          return;
        }
        btn.classList.add('rsvped');
        btn.textContent = 'Paw Pass Reserved ✓';
        btn.classList.remove('btn--primary', 'btn--secondary');
        btn.classList.add('btn--tertiary');
        if (window.Pet360Toast) {
          window.Pet360Toast('RSVP Confirmed! Free Pet360 Fresh Treat Bar pass saved for ' + eventTitle + '.');
        }
      });
    });
  });
})();
