/**
 * Pet360 Live 30-Minute Order Tracker
 * - Animated electric scooter moving along SVG Tier-1 city delivery route
 * - Live countdown timer + thermal chill bag monitor (4°C)
 * - Interactive stage simulation + live sync with active order from Chatbot / Menu
 */

(function () {
  'use strict';

  const STAGES = [
    {
      index: 0,
      title: 'Order Confirmed',
      detail: 'Received at Tier-1 Micro-Kitchen & matched to pet health profile.',
      eta: '29:00',
      progress: 0.08,
      temp: '4.0°C'
    },
    {
      index: 1,
      title: 'Fresh Kitchen Packing',
      detail: 'Human-grade fresh bowl portioned, vacuum-sealed & hygiene verified.',
      eta: '22:15',
      progress: 0.32,
      temp: '3.8°C'
    },
    {
      index: 2,
      title: 'Thermal Seal Check',
      detail: 'Packed inside insulated Pet360 cold-chain courier box with ice gel.',
      eta: '15:40',
      progress: 0.56,
      temp: '4.1°C'
    },
    {
      index: 3,
      title: 'Rider On The Way',
      detail: 'Aarav K. is gliding via EV scooter — 1.4 km from your pawstep!',
      eta: '07:20',
      progress: 0.80,
      temp: '4.2°C'
    },
    {
      index: 4,
      title: 'Delivered To Pawstep',
      detail: 'Handed over fresh under 30 minutes. Happy tail wags ahead!',
      eta: '00:00',
      progress: 1.0,
      temp: '4.2°C'
    }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    const routePath = document.getElementById('delivery-route-path');
    const riderMarker = document.getElementById('rider-marker');
    const etaEl = document.getElementById('live-eta-timer');
    const statusBadge = document.getElementById('live-stage-badge');
    const tempEl = document.getElementById('live-temp-readout');
    const orderIdEl = document.getElementById('order-id-text');
    const orderItemEl = document.getElementById('order-item-text');
    const orderHubEl = document.getElementById('order-hub-text');
    const stepEls = document.querySelectorAll('[data-track-step]');
    const nextStageBtn = document.getElementById('simulate-next-stage');
    const autoPlayBtn = document.getElementById('simulate-autoplay');

    if (!routePath || !riderMarker) return;

    // Populate active order details
    const order = window.Pet360Store ? window.Pet360Store.getActiveOrder() : null;
    if (order) {
      if (orderIdEl) orderIdEl.textContent = order.orderId;
      if (orderItemEl) orderItemEl.textContent = order.itemName + ' (₹' + order.total + ')';
      if (orderHubEl) orderHubEl.textContent = order.city;
    }

    const totalLen = routePath.getTotalLength();
    let currentStage = 2;
    let currentProgress = STAGES[currentStage].progress;
    let targetProgress = currentProgress;
    let remainingSeconds = 15 * 60 + 40;
    let autoPlayTimer = null;

    function placeRiderAt(fraction) {
      const clamped = Math.max(0, Math.min(1, fraction));
      const pt = routePath.getPointAtLength(clamped * totalLen);
      riderMarker.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ', ' + pt.y.toFixed(1) + ')');
    }

    function animateRider() {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.002) {
        currentProgress += diff * 0.08;
        placeRiderAt(currentProgress);
        requestAnimationFrame(animateRider);
      } else {
        currentProgress = targetProgress;
        placeRiderAt(currentProgress);
      }
    }

    function renderStage(idx) {
      currentStage = idx;
      const stage = STAGES[idx];
      targetProgress = stage.progress;
      requestAnimationFrame(animateRider);

      if (statusBadge) statusBadge.textContent = stage.title;
      if (tempEl) tempEl.textContent = stage.temp + ' Fresh Chill';

      const parts = stage.eta.split(':');
      remainingSeconds = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
      updateTimerDisplay();

      stepEls.forEach(function (el) {
        const sIdx = parseInt(el.getAttribute('data-track-step'), 10);
        el.classList.remove('done', 'active');
        if (sIdx < idx) el.classList.add('done');
        else if (sIdx === idx) el.classList.add('active');
      });
    }

    function updateTimerDisplay() {
      if (!etaEl) return;
      if (remainingSeconds <= 0) {
        etaEl.textContent = 'ARRIVED!';
        return;
      }
      const mins = Math.floor(remainingSeconds / 60);
      const secs = remainingSeconds % 60;
      etaEl.textContent = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0') + ' mins';
    }

    // Live 1-second countdown tick
    setInterval(function () {
      if (remainingSeconds > 0 && currentStage < 4) {
        remainingSeconds -= 1;
        updateTimerDisplay();
      }
    }, 1000);

    // Clicking timeline steps lets user inspect each stage
    stepEls.forEach(function (el) {
      el.style.cursor = 'pointer';
      el.addEventListener('click', function () {
        renderStage(parseInt(el.getAttribute('data-track-step'), 10));
      });
    });

    if (nextStageBtn) {
      nextStageBtn.addEventListener('click', function () {
        const next = (currentStage + 1) % STAGES.length;
        renderStage(next);
      });
    }

    if (autoPlayBtn) {
      autoPlayBtn.addEventListener('click', function () {
        if (autoPlayTimer) {
          clearInterval(autoPlayTimer);
          autoPlayTimer = null;
          autoPlayBtn.textContent = 'Play Live Demo ▶';
          return;
        }
        renderStage(0);
        autoPlayBtn.textContent = 'Pause Demo ⏸';
        autoPlayTimer = setInterval(function () {
          if (currentStage < STAGES.length - 1) {
            renderStage(currentStage + 1);
          } else {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
            autoPlayBtn.textContent = 'Replay 30-Min Demo ↻';
          }
        }, 2000);
      });
    }

    placeRiderAt(currentProgress);
    renderStage(2);
  });
})();
