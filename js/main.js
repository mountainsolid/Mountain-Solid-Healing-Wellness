/* ═══════════════════════════════════════════════════════════════
   MOUNTAIN SOLID HEALING & WELLNESS — Shared JavaScript
   ═══════════════════════════════════════════════════════════════ */

(function() {
  'use strict';

  // ─── Scroll-Aware Navigation ───
  var nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 40) { nav.classList.add('scrolled'); }
      else { nav.classList.remove('scrolled'); }
    });
    // On subpages without a full hero, start nav in scrolled state
    if (!document.querySelector('.hero')) {
      nav.classList.add('scrolled');
    }
  }

  // ─── Mobile Menu Toggle ───
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function() {
      toggle.classList.toggle('active');
      links.classList.toggle('active');
    });
    // Close menu on link click
    var allLinks = links.querySelectorAll('a');
    for (var i = 0; i < allLinks.length; i++) {
      allLinks[i].addEventListener('click', function() {
        toggle.classList.remove('active');
        links.classList.remove('active');
      });
    }
  }

  // ─── Scroll-Reveal Animations ───
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry, i) {
        if (entry.isIntersecting) {
          setTimeout(function() { entry.target.classList.add('visible'); }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    for (var j = 0; j < reveals.length; j++) {
      observer.observe(reveals[j]);
    }
  }

  // ─── Smooth Scroll for Anchor Links ───
  var anchors = document.querySelectorAll('a[href^="#"]');
  for (var k = 0; k < anchors.length; k++) {
    anchors[k].addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // ─── FAQ Accordion ───
  var faqItems = document.querySelectorAll('.faq-item');
  for (var f = 0; f < faqItems.length; f++) {
    (function(item) {
      var btn = item.querySelector('.faq-question');
      if (btn) {
        btn.addEventListener('click', function() {
          // Close others
          for (var x = 0; x < faqItems.length; x++) {
            if (faqItems[x] !== item) faqItems[x].classList.remove('open');
          }
          item.classList.toggle('open');
        });
      }
    })(faqItems[f]);
  }

  // ─── Pricing Track Toggle (Camp Baserock) ───
  var pricingData = {
    recharge: {
      color: 'teal',
      weekend: {
        name: 'Weekend Gateway',
        duration: 'Friday evening \u2013 Sunday afternoon',
        price: '$695',
        note: 'Starting from \u2014 shared cabin',
        features: [
          'Two nights in AC lakeside cabins',
          'All meals \u2014 farm-to-table',
          'Welcome campfire ceremony',
          'Two guided workshop sessions',
          'Full waterfront & activity access',
          'Digital detox kit & journal',
          'Community fire circle'
        ]
      },
      signature: {
        name: 'Signature Retreat',
        duration: '5 nights / 6 days',
        price: '$1,695',
        note: 'Starting from \u2014 shared cabin',
        features: [
          'Five nights in AC lakeside cabins',
          'All meals + snacks \u2014 farm-to-table',
          'Complete therapeutic workshop series',
          'Daily somatic & breathwork sessions',
          'One-on-one therapist session',
          'Full activity & adventure access',
          'Digital detox & integration toolkit',
          'Closing ceremony & keepsakes'
        ]
      }
    },
    reclaim: {
      color: 'rust',
      weekend: {
        name: 'Weekend Gateway',
        duration: 'Friday evening \u2013 Sunday afternoon',
        price: '$795',
        note: 'Starting from \u2014 shared cabin',
        features: [
          'Two nights in AC lakeside cabins',
          'All meals \u2014 farm-to-table',
          'Welcome campfire & intention setting',
          'Two guided therapeutic workshops',
          'Full waterfront & activity access',
          'Reflection journal & toolkit',
          'Wisdom circle & evening gathering'
        ]
      },
      signature: {
        name: 'Signature Retreat',
        duration: '5 nights / 6 days',
        price: '$1,895',
        note: 'Starting from \u2014 shared cabin',
        features: [
          'Five nights in premium AC cabins',
          'All meals + snacks \u2014 farm-to-table',
          'Complete identity & legacy workshop arc',
          'Daily mindful movement & breathwork',
          'Two one-on-one therapist sessions',
          'Full activity & nature therapy access',
          'Mid-life recalibration toolkit',
          'Closing ceremony, letter to self & keepsakes'
        ]
      }
    }
  };

  var pricingBtns = document.querySelectorAll('.pricing-toggle button');
  var pricingContainer = document.getElementById('pricingCards');

  function renderPricing(track) {
    if (!pricingContainer || !pricingData[track]) return;
    var d = pricingData[track];
    var cards = [d.weekend, d.signature];
    var html = '';
    for (var p = 0; p < cards.length; p++) {
      var c = cards[p];
      var featured = p === 1 ? ' featured' : '';
      html += '<div class="pricing-card price-' + d.color + featured + '">';
      html += '<div class="price-label">' + (p === 0 ? 'Start Here' : 'Go Deep') + '</div>';
      html += '<div class="price-name">' + c.name + '</div>';
      html += '<div class="price-duration">' + c.duration + '</div>';
      html += '<div class="price">' + c.price + '</div>';
      html += '<div class="price-note">' + c.note + '</div>';
      html += '<ul class="price-features">';
      for (var q = 0; q < c.features.length; q++) {
        html += '<li>' + c.features[q] + '</li>';
      }
      html += '</ul>';
      html += '<a href="mailto:mackerman@mountainsolidtherapy.com?subject=Camp%20Baserock%20-%20' + encodeURIComponent(c.name) + '" class="btn-pricing btn-pricing-' + d.color + '">Reserve Now &#8594;</a>';
      html += '</div>';
    }
    pricingContainer.innerHTML = html;
  }

  window.showTrack = function(track) {
    var rechargeBtn = document.getElementById('toggleRecharge');
    var reclaimBtn = document.getElementById('toggleReclaim');
    if (rechargeBtn) rechargeBtn.className = track === 'recharge' ? 'toggle-btn active-teal' : 'toggle-btn';
    if (reclaimBtn) reclaimBtn.className = track === 'reclaim' ? 'toggle-btn active-rust' : 'toggle-btn';
    renderPricing(track);
  };

  for (var b = 0; b < pricingBtns.length; b++) {
    (function(btn) {
      btn.addEventListener('click', function() {
        var track = btn.getAttribute('data-track') || (btn.id === 'toggleRecharge' ? 'recharge' : 'reclaim');
        window.showTrack(track);
      });
    })(pricingBtns[b]);
  }

  // Initialize pricing if on camp page
  if (pricingContainer) renderPricing('recharge');

  // ─── FAQ Builder (Camp Baserock) ───
  var faqList = document.getElementById('faqList');
  if (faqList) {
    var faqs = [
      { q: "Is this actually a sleepaway camp?", a: "Yes \u2014 you'll sleep in real cabins, eat in a dining hall, swim in a lake, and sit around a campfire. But it's designed specifically for adults. Think of it as summer camp meets therapeutic retreat, set in the Pocono Mountains of Pennsylvania." },
      { q: "Do I need any therapy or wellness experience?", a: "Not at all. Camp Baserock is designed for everyone \u2014 whether you've been in therapy for years or have never done a workshop in your life. Our facilitators meet you exactly where you are." },
      { q: "What's the difference between Recharge and Reclaim?", a: "Recharge is designed for adults 30\u201344 and focuses on burnout recovery, digital detox, and rediscovering play. Reclaim is for adults 45\u201360 and centers on identity, legacy, and reclaiming who you are beyond your roles. Both share the same camp, activities, and spirit \u2014 but the therapeutic content is tailored to each generation's needs." },
      { q: "Can I come alone? Will I know anyone?", a: "Most people come solo, and that's part of the magic. You'll be placed in a cabin with other campers and our programming builds genuine connection quickly. By the first campfire, you'll wonder why you were nervous." },
      { q: "Is there really no phone access?", a: "We strongly encourage a full digital detox. Your phone will be safely stored and available for emergencies. Most campers tell us it's the most freeing part of the experience." },
      { q: "What about dietary restrictions?", a: "Our kitchen accommodates all major dietary needs including vegetarian, vegan, gluten-free, dairy-free, and kosher. Just let us know when you register." },
      { q: "What if I'm not outdoorsy or athletic?", a: "Camp Baserock isn't about athletic performance \u2014 it's about presence. Every activity has multiple options and intensity levels. You can kayak the lake or journal beside it. There's no wrong way to do camp." },
      { q: "Where exactly is Camp Baserock located?", a: "Camp Baserock takes place in the Pocono Mountains of Northeastern Pennsylvania, about 2 hours from New York City and Philadelphia. The exact venue will be announced soon \u2014 but expect hundreds of acres, a private lake, and cabins nestled in the woods." }
    ];

    var faqHTML = '';
    for (var fi = 0; fi < faqs.length; fi++) {
      faqHTML += '<div class="faq-item reveal" onclick="this.classList.toggle(\'open\')">';
      faqHTML += '<button class="faq-question">' + faqs[fi].q + '<span class="faq-icon">+</span></button>';
      faqHTML += '<div class="faq-answer"><p>' + faqs[fi].a + '</p></div>';
      faqHTML += '</div>';
    }
    faqList.innerHTML = faqHTML;

    // Re-observe newly created FAQ items for scroll reveal
    var newFaqItems = faqList.querySelectorAll('.reveal');
    if (observer) {
      for (var nf = 0; nf < newFaqItems.length; nf++) {
        observer.observe(newFaqItems[nf]);
      }
    }
  }

  // ─── Star Field Generator (Camp Baserock hero) ───
  var starField = document.querySelector('.star-field');
  if (starField) {
    for (var s = 0; s < 120; s++) {
      var star = document.createElement('div');
      star.className = 'star';
      var size = Math.random() * 2.5 + 0.5;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.setProperty('--dur', (Math.random() * 4 + 2) + 's');
      star.style.setProperty('--min-opacity', (Math.random() * 0.3).toFixed(2));
      star.style.setProperty('--max-opacity', (Math.random() * 0.5 + 0.5).toFixed(2));
      star.style.animationDelay = (Math.random() * 5) + 's';
      starField.appendChild(star);
    }
  }

  // ─── Counter Animation (trust bar) ───
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0) {
    var countObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-count'), 10);
          var suffix = el.getAttribute('data-suffix') || '';
          var prefix = el.getAttribute('data-prefix') || '';
          var duration = 1500;
          var startTime = null;

          function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            var current = Math.floor(eased * target);
            el.textContent = prefix + current + suffix;
            if (progress < 1) requestAnimationFrame(animate);
            else el.textContent = prefix + target + suffix;
          }
          requestAnimationFrame(animate);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    for (var c = 0; c < counters.length; c++) {
      countObserver.observe(counters[c]);
    }
  }

})();
