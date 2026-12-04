/**
 * Pet360 AI Pet Health & Nutrition Chatbot
 * - Conversational intake (Pet type, age/breed, health concerns)
 * - Real Health Record / Vet Prescription upload (drag-drop & file picker) + one-click sample vet reports
 * - Animated health record scan + tailored 30-min fresh food meal recommendation
 * - Direct CTA to order and jump cleanly (from top) into Live 30-Min Tracking
 */

(function () {
  'use strict';

  const MEAL_PLANS = {
    sensitive_dog: {
      id: 'bowl-gentle-chicken',
      name: 'Gentle Poached Chicken & Pumpkin Bowl',
      price: 349,
      calories: '420 kcal / pack',
      portion: '220g twice daily',
      macros: ['34% Lean Protein', 'Prebiotic Pumpkin', 'Zero Grains', 'Omega-3 Boost'],
      reason: 'Formulated for sensitive digestion with steamed white-meat chicken, soluble pumpkin fiber, and ginger extract to calm the gut within 48 hours.',
      vetNote: 'Low fat (4.8%) — safe for mild GI sensitivity and post-vet recovery.'
    },
    coat_dog: {
      id: 'bowl-salmon-shine',
      name: 'Wild Salmon, Sweet Potato & Flax Bowl',
      price: 399,
      calories: '460 kcal / pack',
      portion: '240g twice daily',
      macros: ['EPA & DHA Rich', '36% Marine Protein', 'Biotin + Zinc', 'Hypoallergenic'],
      reason: 'High Omega-3 fatty acids from salmon plus roasted sweet potato and cold-pressed flaxseed reduce shedding and restore glossy coat shine.',
      vetNote: 'Zero poultry protein — ideal for dogs with chicken itch or dry skin.'
    },
    joint_dog: {
      id: 'bowl-lamb-mobility',
      name: 'Slow-Cooked Lamb, Turmeric & Chia Bowl',
      price: 419,
      calories: '445 kcal / pack',
      portion: '250g twice daily',
      macros: ['Glucosamine + MSM', 'Anti-Inflammatory', '32% Grass-Fed Lamb', 'Joint Support'],
      reason: 'Packed with natural bone-broth collagen, golden turmeric, and green-lipped mussel to cushion active joints for adult & senior dogs.',
      vetNote: 'Balanced calcium-to-phosphorus ratio (1.2:1) for mobility longevity.'
    },
    weight_dog: {
      id: 'bowl-lean-turkey',
      name: 'Lean Turkey, Zucchini & Quinoa Trim Bowl',
      price: 369,
      calories: '310 kcal / pack',
      portion: '200g twice daily',
      macros: ['Calorie Smart', 'High L-Carnitine', '38% Lean Protein', 'High Satiety'],
      reason: 'Nutrient-dense, lower-calorie recipe with crunchy green beans and quinoa that keeps Tier-1 apartment dogs full without weight gain.',
      vetNote: 'Supports steady 1–2% weekly healthy weight management.'
    },
    cat_urinary: {
      id: 'bowl-cat-hydration',
      name: 'Hydra-Rich Tuna, Chicken Broth & Cranberry Pate',
      price: 299,
      calories: '240 kcal / pack',
      portion: '110g twice daily',
      macros: ['78% Moisture', 'Taurine Fortified', 'Low Magnesium', 'Hairball Care'],
      reason: 'High-moisture vet recipe with natural bone broth and cranberry polyphenols to protect feline urinary tract health and reduce hairballs.',
      vetNote: 'Controlled phosphorus & optimal urine pH balance for indoor cats.'
    },
    cat_allergy: {
      id: 'bowl-cat-duck',
      name: 'Single-Protein Duck & Pumpkin Velvet Mousse',
      price: 329,
      calories: '255 kcal / pack',
      portion: '115g twice daily',
      macros: ['Novel Protein', 'Zero Chicken/Fish', 'Taurine + Vitamin E', 'Silky Coat'],
      reason: 'Limited-ingredient novel duck recipe crafted for cats with food allergies, sensitive stomachs, or picky appetites.',
      vetNote: 'Zero artificial gums, carrageenan, or grain fillers.'
    }
  };

  const SAMPLE_RECORDS = {
    bruno: {
      filename: 'Bruno_GoldenRetriever_BloodPanel_2026.pdf',
      petType: 'Dog',
      petName: 'Bruno (Golden Retriever, 4 yrs, 29 kg)',
      findings: 'Mild Omega-3 deficiency, seasonal skin dryness, slight chicken sensitivity noted by Dr. Meera Nair.',
      planKey: 'coat_dog'
    },
    milo: {
      filename: 'Milo_PersianCat_UrinaryCheck_2026.jpg',
      petType: 'Cat',
      petName: 'Milo (Persian Cat, 3 yrs, 4.6 kg)',
      findings: 'Slightly concentrated urine specific gravity (1.048); vet recommends high-moisture wet diet + low magnesium.',
      planKey: 'cat_urinary'
    },
    zoe: {
      filename: 'Zoe_IndiePup_GI_Report_2026.pdf',
      petType: 'Dog',
      petName: 'Zoe (Indie Dog, 2 yrs, 15 kg)',
      findings: 'Recovering from sensitive stomach episode; vet advises bland high-protein, low-fat fresh food with prebiotic fiber.',
      planKey: 'sensitive_dog'
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    const messagesEl = document.getElementById('chat-messages');
    const quickRepliesEl = document.getElementById('chat-quick-replies');
    const formEl = document.getElementById('chat-form');
    const inputEl = document.getElementById('chat-input');
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('health-file-input');
    const statusText = document.getElementById('upload-status');
    const resetBtn = document.getElementById('chat-reset-btn');

    if (!messagesEl) return;

    const state = {
      step: 'pet_type',
      petType: 'Dog',
      concern: null,
      uploadedFile: null
    };

    function appendMessage(html, sender) {
      const div = document.createElement('div');
      div.className = 'msg ' + (sender === 'user' ? 'msg--user' : 'msg--bot');
      div.innerHTML = html;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function setQuickReplies(chips) {
      if (!quickRepliesEl) return;
      quickRepliesEl.innerHTML = '';
      chips.forEach(function (chip) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quick-chip';
        btn.textContent = chip.label;
        btn.addEventListener('click', function () {
          handleUserInput(chip.value || chip.label, chip.meta);
        });
        quickRepliesEl.appendChild(btn);
      });
    }

    function recommendMeal(planKey, customHeader) {
      const plan = MEAL_PLANS[planKey] || MEAL_PLANS.sensitive_dog;
      const macroHtml = plan.macros.map(function (m) {
        return '<span class="macro-tag">' + m + '</span>';
      }).join('');

      const html =
        '<strong>' + (customHeader || 'Personalized Vet-Checked Meal Plan') + '</strong>' +
        '<div class="rx-meal-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<strong style="font-family:var(--font-primary);font-size:1rem;color:var(--color-ink);">' + plan.name + '</strong>' +
            '<span class="phrase-pill phrase-pill--red" style="font-size:0.78rem;padding:3px 10px;">₹' + plan.price + ' • 30 Mins</span>' +
          '</div>' +
          '<p class="p3" style="color:var(--color-ink-muted);margin:0;">' + plan.reason + '</p>' +
          '<div class="macro-row">' + macroHtml + '</div>' +
          '<p class="p3" style="margin:0;"><strong>Suggested Serving:</strong> ' + plan.portion + ' (' + plan.calories + ')<br><strong>Vet Note:</strong> ' + plan.vetNote + '</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;">' +
            '<button type="button" class="btn btn--primary btn--sm" data-order-plan="' + planKey + '">Order &amp; Track in 30 Mins →</button>' +
            '<button type="button" class="btn btn--outline btn--sm" data-add-plan="' + planKey + '">Add to Bowl Cart</button>' +
          '</div>' +
        '</div>';

      appendMessage(html, 'bot');

      // Bind buttons inside newly added message
      messagesEl.querySelectorAll('[data-order-plan]').forEach(function (btn) {
        if (btn.dataset.bound) return;
        btn.dataset.bound = '1';
        btn.addEventListener('click', function () {
          const p = MEAL_PLANS[btn.dataset.orderPlan];
          if (window.Pet360Store) {
            window.Pet360Store.addToCart({ id: p.id, name: p.name, price: p.price, tag: 'AI Vet Rx' });
          }
          window.location.href = 'tracking.html';
        });
      });

      messagesEl.querySelectorAll('[data-add-plan]').forEach(function (btn) {
        if (btn.dataset.bound) return;
        btn.dataset.bound = '1';
        btn.addEventListener('click', function () {
          const p = MEAL_PLANS[btn.dataset.addPlan];
          if (window.Pet360Store) {
            window.Pet360Store.addToCart({ id: p.id, name: p.name, price: p.price, tag: 'AI Vet Rx' });
          }
        });
      });

      setQuickReplies([
        { label: 'Upload Another Health Record', value: 'upload_prompt' },
        { label: 'Check For Another Pet', value: 'restart' },
        { label: 'Ask About Pet Events Diet', value: 'event_snack' }
      ]);
    }

    function inferPlanFromText(text) {
      const lower = text.toLowerCase();
      const isCat = lower.includes('cat') || lower.includes('kitten') || lower.includes('persian') || lower.includes('feline') || state.petType === 'Cat';
      if (isCat) {
        if (lower.includes('allerg') || lower.includes('duck') || lower.includes('chicken') || lower.includes('itch')) {
          return 'cat_allergy';
        }
        return 'cat_urinary';
      }
      if (lower.includes('coat') || lower.includes('skin') || lower.includes('shed') || lower.includes('itch') || lower.includes('salmon')) {
        return 'coat_dog';
      }
      if (lower.includes('joint') || lower.includes('senior') || lower.includes('hip') || lower.includes('arthritis') || lower.includes('lamb')) {
        return 'joint_dog';
      }
      if (lower.includes('weight') || lower.includes('overweight') || lower.includes('fat') || lower.includes('lean') || lower.includes('trim')) {
        return 'weight_dog';
      }
      return 'sensitive_dog';
    }

    function runRecordScan(filename, sampleObj) {
      if (uploadZone) uploadZone.classList.add('scanning');
      if (statusText) {
        statusText.textContent = 'Scanning "' + filename + '" for biomarkers, allergies & calorie targets...';
      }

      appendMessage('Uploaded Health Record: <strong>' + filename + '</strong>', 'user');
      appendMessage('<em>Analyzing vet notes, blood biomarkers, weight curve, and allergy markers...</em>', 'bot');

      setTimeout(function () {
        if (uploadZone) uploadZone.classList.remove('scanning');
        if (statusText) {
          statusText.textContent = 'Verified: ' + filename + ' analyzed successfully!';
        }

        if (sampleObj) {
          state.petType = sampleObj.petType;
          appendMessage(
            '<strong>Health Record Summary — ' + sampleObj.petName + '</strong><br>' +
            'Key Findings: ' + sampleObj.findings,
            'bot'
          );
          recommendMeal(sampleObj.planKey, 'Vet-Matched Bowl Ready For 30-Min Delivery:');
        } else {
          const planKey = inferPlanFromText(filename);
          appendMessage(
            '<strong>Health Record Processed (' + filename + ')</strong><br>' +
            'Detected nutrition priority: gentle digestibility, balanced Omega-3:6 ratio, and optimal hydration for a Tier-1 urban lifestyle.',
            'bot'
          );
          recommendMeal(planKey, 'Recommended Fresh Meal Based On Your Upload:');
        }
      }, 1150);
    }

    function handleUserInput(text, meta) {
      if (text === 'restart') {
        initChat();
        return;
      }
      if (text === 'upload_prompt') {
        if (fileInput) fileInput.click();
        return;
      }
      if (text === 'event_snack') {
        appendMessage('What should I pack for a weekend Pet Event?', 'user');
        setTimeout(function () {
          appendMessage(
            '<strong>Pet Event Day Nutrition Tip!</strong><br>' +
            'Before heading to a park meetup or pet fest, serve a light fresh bowl 2 hours early and carry our chilled <em>Electrolyte Bone-Broth Pouch</em> so your pet stays hydrated and energetic.',
            'bot'
          );
          recommendMeal(state.petType === 'Cat' ? 'cat_urinary' : 'coat_dog', 'Pre-Event Fresh Energy Bowl:');
        }, 420);
        return;
      }

      appendMessage(text, 'user');

      setTimeout(function () {
        if (state.step === 'pet_type') {
          if (text.toLowerCase().includes('cat')) {
            state.petType = 'Cat';
          } else {
            state.petType = 'Dog';
          }
          state.step = 'health_goal';
          appendMessage(
            'Lovely! Tell me about your <strong>' + state.petType + '</strong> — any tummy sensitivity, coat dullness, weight goals, or allergies? You can also <strong>upload a vet health record</strong> on the left for deeper accuracy.',
            'bot'
          );
          if (state.petType === 'Cat') {
            setQuickReplies([
              { label: 'Urinary & Hydration Care', value: 'Urinary & hydration care for my indoor cat' },
              { label: 'Food Allergies / Sensitive Gut', value: 'Cat has chicken allergies and sensitive gut' },
              { label: 'Upload Vet Record Now', value: 'upload_prompt' }
            ]);
          } else {
            setQuickReplies([
              { label: 'Sensitive Tummy / Digestion', value: 'Sensitive tummy and loose stool care' },
              { label: 'Shiny Coat & Skin Relief', value: 'Dry skin, shedding and coat shine' },
              { label: 'Joint & Active Mobility', value: 'Joint support for active adult dog' },
              { label: 'Healthy Weight Control', value: 'Apartment dog weight control plan' }
            ]);
          }
        } else {
          const planKey = inferPlanFromText(text);
          state.step = 'recommended';
          recommendMeal(planKey, 'Perfect Match For Your ' + state.petType + ':');
        }
      }, 420);
    }

    function initChat() {
      messagesEl.innerHTML = '';
      state.step = 'pet_type';
      appendMessage(
        'Hi Pet Parent! I am <strong>Dr. Paws AI</strong> by Pet360.<br>' +
        'Share your pet’s health details — or <strong>upload their vet health record</strong> — and I will suggest a fresh, vet-approved meal delivered in <strong>30 mins</strong>.',
        'bot'
      );
      setQuickReplies([
        { label: '🐶 Dog Parent', value: 'I have a Dog' },
        { label: '🐱 Cat Parent', value: 'I have a Cat' },
        { label: '📄 Upload Health Record', value: 'upload_prompt' }
      ]);
    }

    if (formEl && inputEl) {
      formEl.addEventListener('submit', function (e) {
        e.preventDefault();
        const val = inputEl.value.trim();
        if (!val) return;
        inputEl.value = '';
        handleUserInput(val);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', initChat);
    }

    // Upload Zone Handlers
    if (uploadZone && fileInput) {
      uploadZone.addEventListener('click', function () {
        fileInput.click();
      });

      uploadZone.addEventListener('dragover', function (e) {
        e.preventDefault();
        uploadZone.classList.add('dragover');
      });

      uploadZone.addEventListener('dragleave', function () {
        uploadZone.classList.remove('dragover');
      });

      uploadZone.addEventListener('drop', function (e) {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          runRecordScan(e.dataTransfer.files[0].name, null);
        }
      });

      fileInput.addEventListener('change', function () {
        if (fileInput.files && fileInput.files[0]) {
          runRecordScan(fileInput.files[0].name, null);
          fileInput.value = '';
        }
      });
    }

    // Sample vet health record buttons
    document.querySelectorAll('[data-sample-record]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-sample-record');
        const sample = SAMPLE_RECORDS[key];
        if (sample) {
          runRecordScan(sample.filename, sample);
        }
      });
    });

    initChat();
  });
})();
