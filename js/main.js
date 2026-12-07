(function () {
  'use strict';

  function initAnnouncementBar() {
    var bar = document.getElementById('announcement-bar');
    var closeBtn = document.getElementById('announcement-close');
    if (!bar) return;

    try {
      if (window.sessionStorage.getItem('vf_hide_announcement') === '1') {
        bar.classList.add('is-hidden');
      }
    } catch (e) {}

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        bar.classList.add('is-hidden');
        try {
          window.sessionStorage.setItem('vf_hide_announcement', '1');
        } catch (e) {}
      });
    }
  }

  function openOverlay(overlayId) {
    if (window.VFCart) window.VFCart.closeAllOverlays();
    var el = document.getElementById(overlayId);
    var backdrop = document.getElementById('global-backdrop');
    if (el && backdrop) {
      el.classList.add('is-open');
      el.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function renderAccountDrawer() {
    var body = document.getElementById('account-drawer-body');
    if (!body || !window.VF_CATALOG || !window.VFCart) return;

    var wishlistIds = window.VFCart.getWishlist();
    var orders = window.VFCart.getOrders();
    var escapeHtml = window.VF_CATALOG.escapeHtml;
    var formatMoney = window.VF_CATALOG.formatMoney;

    var savedHtml = wishlistIds.length
      ? wishlistIds.map(function (id) {
          var p = window.VF_CATALOG.getProductById(id);
          if (!p) return '';
          return (
            '<div style="display:grid;grid-template-columns:64px 1fr;gap:0.75rem;padding-block:0.7rem;border-bottom:1px solid var(--border-hairline);align-items:center;">' +
              '<a href="product-details.html?slug=' + encodeURIComponent(p.slug) + '" style="aspect-ratio:4/3;background:var(--bg-subtle);overflow:hidden;border-radius:2px;">' +
                '<img src="' + escapeHtml(p.images[0]) + '" alt="' + escapeHtml(p.name) + '" style="width:100%;height:100%;object-fit:cover;" />' +
              '</a>' +
              '<div>' +
                '<a href="product-details.html?slug=' + encodeURIComponent(p.slug) + '" style="font-size:0.86rem;font-weight:600;display:block;">' + escapeHtml(p.name) + '</a>' +
                '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.25rem;">' +
                  '<span class="tabular-nums" style="font-size:0.82rem;color:var(--text-secondary);">' + formatMoney(p.price) + '</span>' +
                  '<button type="button" class="js-add-to-cart" data-product-id="' + escapeHtml(p.id) + '" style="font-size:0.78rem;font-weight:600;text-decoration:underline;">Move to Bag</button>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('')
      : '<p style="font-size:0.86rem;color:var(--text-muted);">No saved pieces yet. Click the heart icon on any product to save it here.</p>';

    var ordersHtml = orders.length
      ? orders.map(function (o) {
          return (
            '<div style="padding:0.85rem;background:var(--bg-subtle);border:1px solid var(--border-hairline);border-radius:2px;margin-bottom:0.6rem;font-size:0.84rem;">' +
              '<div style="display:flex;justify-content:space-between;margin-bottom:0.2rem;">' +
                '<strong style="font-family:var(--font-mono);">' + escapeHtml(o.orderNumber) + '</strong>' +
                '<span class="tabular-nums" style="font-weight:600;">' + formatMoney(o.total) + '</span>' +
              '</div>' +
              '<div style="color:var(--text-muted);font-size:0.78rem;">' + escapeHtml(o.date) + ' · ' + escapeHtml(o.status) + '</div>' +
            '</div>'
          );
        }).join('')
      : '<p style="font-size:0.86rem;color:var(--text-muted);">No demo orders placed in this browser yet.</p>';

    body.innerHTML =
      '<div style="padding:1rem;background:var(--bg-subtle);border:1px solid var(--border-hairline);border-radius:2px;margin-bottom:1.5rem;">' +
        '<div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);">Studio Demo Account</div>' +
        '<div style="font-weight:600;margin-top:0.2rem;">Guest Collector</div>' +
        '<div style="font-size:0.82rem;color:var(--text-secondary);">Wishlist & demo order history persist locally in your browser.</div>' +
      '</div>' +
      '<h3 style="font-size:0.82rem;text-transform:uppercase;letter-spacing:0.07em;margin-bottom:0.65rem;">Saved Wishlist (' + wishlistIds.length + ')</h3>' +
      '<div style="margin-bottom:1.75rem;">' + savedHtml + '</div>' +
      '<h3 style="font-size:0.82rem;text-transform:uppercase;letter-spacing:0.07em;margin-bottom:0.65rem;">Recent Demo Orders</h3>' +
      ordersHtml;
  }

  function initSearchModal() {
    var input = document.getElementById('global-search-input');
    var resultsEl = document.getElementById('global-search-results');
    var form = document.getElementById('global-search-form');
    if (!input || !resultsEl || !window.VF_CATALOG) return;

    function updateResults(q) {
      var term = q.trim().toLowerCase();
      var escapeHtml = window.VF_CATALOG.escapeHtml;
      var formatMoney = window.VF_CATALOG.formatMoney;
      var matches = window.VF_CATALOG.products.filter(function (p) {
        if (!term) return p.isTrending;
        return (
          p.name.toLowerCase().indexOf(term) !== -1 ||
          p.category.toLowerCase().indexOf(term) !== -1 ||
          p.brand.toLowerCase().indexOf(term) !== -1 ||
          p.shortDescription.toLowerCase().indexOf(term) !== -1
        );
      }).slice(0, 4);

      if (!matches.length) {
        resultsEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;padding-block:1rem;">No matching objects found for "' + escapeHtml(q) + '".</p>';
        return;
      }

      resultsEl.innerHTML = matches.map(function (p) {
        return (
          '<a href="product-details.html?slug=' + encodeURIComponent(p.slug) + '" style="display:grid;grid-template-columns:72px 1fr auto;gap:1rem;align-items:center;padding-block:0.75rem;border-bottom:1px solid var(--border-hairline);">' +
            '<img src="' + escapeHtml(p.images[0]) + '" alt="' + escapeHtml(p.name) + '" style="width:72px;height:54px;object-fit:cover;border-radius:2px;background:var(--bg-subtle);" />' +
            '<div>' +
              '<div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);">' + escapeHtml(p.category) + ' · ' + escapeHtml(p.brand) + '</div>' +
              '<div style="font-weight:600;font-size:0.94rem;">' + escapeHtml(p.name) + '</div>' +
            '</div>' +
            '<span class="tabular-nums" style="font-weight:600;">' + formatMoney(p.price) + '</span>' +
          '</a>'
        );
      }).join('');
    }

    input.addEventListener('input', function () {
      updateResults(input.value);
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = input.value.trim();
        window.location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
      });
    }

    updateResults('');
  }

  function openQuickView(productId) {
    var modalBody = document.getElementById('quick-view-body');
    if (!modalBody || !window.VF_CATALOG) return;
    var p = window.VF_CATALOG.getProductById(productId);
    if (!p) return;

    var escapeHtml = window.VF_CATALOG.escapeHtml;
    var formatMoney = window.VF_CATALOG.formatMoney;

    var colorOpts = p.colors.map(function (c, i) {
      return (
        '<button type="button" class="swatch-btn js-qv-color' + (i === 0 ? ' is-active' : '') + '" data-color="' + escapeHtml(c.name) + '">' +
          '<span class="swatch-dot" style="background:' + escapeHtml(c.hex) + ';"></span>' +
          '<span>' + escapeHtml(c.name) + '</span>' +
        '</button>'
      );
    }).join('');

    modalBody.innerHTML =
      '<div class="quick-view-grid">' +
        '<div style="aspect-ratio:4/3;background:var(--bg-subtle);border-radius:2px;overflow:hidden;">' +
          '<img src="' + escapeHtml(p.images[0]) + '" alt="' + escapeHtml(p.name) + '" style="width:100%;height:100%;object-fit:cover;" />' +
        '</div>' +
        '<div>' +
          '<div class="eyebrow">' + escapeHtml(p.category) + ' · ' + escapeHtml(p.brand) + '</div>' +
          '<h2 style="font-family:var(--font-serif);font-size:1.9rem;font-weight:500;line-height:1.15;margin-bottom:0.5rem;">' + escapeHtml(p.name) + '</h2>' +
          '<div style="display:flex;align-items:baseline;gap:0.65rem;margin-bottom:0.9rem;">' +
            '<span class="tabular-nums" style="font-size:1.25rem;font-weight:600;">' + formatMoney(p.price) + '</span>' +
            (p.originalPrice ? '<span class="product-compare-price tabular-nums">' + formatMoney(p.originalPrice) + '</span>' : '') +
          '</div>' +
          '<p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:1.1rem;">' + escapeHtml(p.shortDescription) + '</p>' +
          '<div style="margin-bottom:1.25rem;">' +
            '<div style="font-size:0.78rem;font-weight:600;margin-bottom:0.4rem;">Finish</div>' +
            '<div class="swatch-row">' + colorOpts + '</div>' +
          '</div>' +
          '<div style="display:flex;gap:0.65rem;flex-wrap:wrap;">' +
            '<button type="button" id="qv-add-btn" class="btn btn-primary" style="flex:1;"' + (p.inStock ? '' : ' disabled') + '>' + (p.inStock ? 'Add to Bag' : 'Out of Stock') + '</button>' +
            '<a href="product-details.html?slug=' + encodeURIComponent(p.slug) + '" class="btn btn-secondary">Full Details</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    var selectedColor = p.colors[0] ? p.colors[0].name : 'Standard';
    modalBody.querySelectorAll('.js-qv-color').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modalBody.querySelectorAll('.js-qv-color').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        selectedColor = btn.getAttribute('data-color');
      });
    });

    var addBtn = document.getElementById('qv-add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        if (window.VFCart) {
          window.VFCart.closeAllOverlays();
          window.VFCart.addToCart(p.id, { color: selectedColor });
        }
      });
    }

    openOverlay('quick-view-modal');
  }

  /* Homepage Hydration */
  function initHomepageSections() {
    if (!window.VF_CATALOG) return;
    var escapeHtml = window.VF_CATALOG.escapeHtml;

    var catGrid = document.getElementById('categories-grid');
    if (catGrid) {
      catGrid.innerHTML = window.VF_CATALOG.categories.map(function (c) {
        return (
          '<a href="shop.html?category=' + encodeURIComponent(c.name) + '" class="category-card">' +
            '<div class="category-media">' +
              '<img src="' + escapeHtml(c.image) + '" alt="' + escapeHtml(c.name) + ' collection" loading="lazy" />' +
            '</div>' +
            '<div class="category-title">' + escapeHtml(c.name) + '</div>' +
            '<div class="category-meta">' + escapeHtml(c.subtitle) + ' · ' + c.count + ' pieces</div>' +
          '</a>'
        );
      }).join('');
    }

    var trendingGrid = document.getElementById('trending-products-grid');
    if (trendingGrid) {
      var trending = window.VF_CATALOG.products.filter(function (p) { return p.isTrending; }).slice(0, 4);
      trendingGrid.innerHTML = trending.map(window.VF_CATALOG.renderProductCardHtml).join('');
    }

    var bestGrid = document.getElementById('bestsellers-products-grid');
    if (bestGrid) {
      var best = window.VF_CATALOG.products.filter(function (p) { return p.isBestSeller; }).slice(0, 4);
      bestGrid.innerHTML = best.map(window.VF_CATALOG.renderProductCardHtml).join('');
    }

    var galleryGrid = document.getElementById('studio-gallery-grid');
    if (galleryGrid) {
      galleryGrid.innerHTML = window.VF_CATALOG.gallery.map(function (item) {
        return (
          '<a href="' + escapeHtml(item.href) + '" class="gallery-card">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.caption) + '" loading="lazy" />' +
            '<div class="gallery-caption">' + escapeHtml(item.caption) + '</div>' +
          '</a>'
        );
      }).join('');
    }

    var slider = document.getElementById('testimonials-slider');
    if (slider) {
      var slides = window.VF_CATALOG.testimonials;
      var currentIdx = 0;
      var track = document.getElementById('testimonials-track');
      var dotsWrap = document.getElementById('testimonials-dots');

      if (track && dotsWrap) {
        track.innerHTML = slides.map(function (t, idx) {
          return (
            '<div class="testimonial-slide' + (idx === 0 ? ' is-active' : '') + '">' +
              '<div style="display:flex;gap:0.2rem;margin-bottom:1rem;" aria-label="5 out of 5 stars">' +
                '<span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span><span>&#9733;</span>' +
              '</div>' +
              '<blockquote class="testimonial-quote">&ldquo;' + escapeHtml(t.quote) + '&rdquo;</blockquote>' +
              '<div class="testimonial-meta-row">' +
                '<div>' +
                  '<div class="testimonial-author">' + escapeHtml(t.name) + '</div>' +
                  '<div class="testimonial-role">' + escapeHtml(t.role) + ' · ' + escapeHtml(t.outcome) + '</div>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        dotsWrap.innerHTML = slides.map(function (_, idx) {
          return '<button type="button" class="slider-dot' + (idx === 0 ? ' is-active' : '') + '" data-slide="' + idx + '" aria-label="Show testimonial ' + (idx + 1) + '"></button>';
        }).join('');

        function showSlide(next) {
          currentIdx = (next + slides.length) % slides.length;
          track.querySelectorAll('.testimonial-slide').forEach(function (el, idx) {
            el.classList.toggle('is-active', idx === currentIdx);
          });
          dotsWrap.querySelectorAll('.slider-dot').forEach(function (dot, idx) {
            dot.classList.toggle('is-active', idx === currentIdx);
          });
        }

        var prevBtn = document.getElementById('testimonial-prev');
        var nextBtn = document.getElementById('testimonial-next');
        if (prevBtn) prevBtn.addEventListener('click', function () { showSlide(currentIdx - 1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { showSlide(currentIdx + 1); });
        dotsWrap.querySelectorAll('.slider-dot').forEach(function (dot) {
          dot.addEventListener('click', function () {
            showSlide(Number(dot.getAttribute('data-slide')));
          });
        });
      }
    }
  }

  /* Newsletter Forms (on Homepage & Footer) */
  function initNewsletterForms() {
    document.querySelectorAll('.js-newsletter-form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        var feedback = form.parentElement.querySelector('.js-newsletter-feedback');
        var val = input ? input.value.trim() : '';

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          if (feedback) {
            feedback.textContent = 'Please enter a valid email address.';
            feedback.className = 'form-feedback is-error js-newsletter-feedback';
          }
          return;
        }

        if (feedback) {
          feedback.textContent = 'Subscribed. Welcome code ATELIER10 is ready at checkout.';
          feedback.className = 'form-feedback is-success js-newsletter-feedback';
        }
        if (input) input.value = '';
        if (window.VFCart) {
          window.VFCart.showToast('Newsletter Confirmed', 'Use code ATELIER10 for 10% off.');
        }
      });
    });
  }

  /* Contact Page Form & FAQ Accordion */
  function initContactPage() {
    var contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('contact-name').value.trim();
        var email = document.getElementById('contact-email').value.trim();
        var subject = document.getElementById('contact-subject').value.trim();
        var message = document.getElementById('contact-message').value.trim();
        var fb = document.getElementById('contact-form-feedback');

        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || message.length < 10) {
          fb.textContent = 'Please fill in your name, a valid email address, subject, and a message (at least 10 characters).';
          fb.className = 'form-feedback is-error';
          return;
        }

        fb.textContent = 'Frontend demo submission recorded. Our SoHo concierge responds within 1 business day in production.';
        fb.className = 'form-feedback is-success';
        contactForm.reset();
        if (window.VFCart) {
          window.VFCart.showToast('Inquiry Recorded (Demo)', 'Thank you, ' + name + '.');
        }
      });
    }

    document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = trigger.closest('.accordion-item');
        if (!item) return;
        var isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  /* Global Delegated Event Handlers */
  document.addEventListener('click', function (e) {
    var addBtn = e.target.closest('.js-add-to-cart');
    if (addBtn && window.VFCart) {
      window.VFCart.addToCart(addBtn.getAttribute('data-product-id'));
      return;
    }

    var wishBtn = e.target.closest('.js-wishlist-toggle');
    if (wishBtn && window.VFCart) {
      window.VFCart.toggleWishlist(wishBtn.getAttribute('data-product-id'));
      wishBtn.classList.remove('heart-pop');
      void wishBtn.offsetWidth;
      wishBtn.classList.add('heart-pop');
      return;
    }

    var qvBtn = e.target.closest('.js-quick-view');
    if (qvBtn) {
      openQuickView(qvBtn.getAttribute('data-product-id'));
      return;
    }

    if (e.target.closest('.js-open-cart') && window.VFCart) {
      window.VFCart.openCartDrawer();
      return;
    }

    if (e.target.closest('.js-open-search')) {
      openOverlay('search-modal');
      var searchInput = document.getElementById('global-search-input');
      if (searchInput) {
        window.setTimeout(function () { searchInput.focus(); }, 100);
      }
      return;
    }

    if (e.target.closest('.js-open-account')) {
      renderAccountDrawer();
      openOverlay('account-drawer');
      return;
    }

    if (e.target.closest('.js-open-mobile-menu')) {
      openOverlay('mobile-drawer');
      return;
    }

    if (e.target.closest('.js-close-overlay') || e.target.id === 'global-backdrop') {
      if (window.VFCart) window.VFCart.closeAllOverlays();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && window.VFCart) {
      window.VFCart.closeAllOverlays();
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    initAnnouncementBar();
    initSearchModal();
    initHomepageSections();
    initNewsletterForms();
    initContactPage();
    if (window.VFAnimations) {
      window.VFAnimations.refreshReveals();
    }
  });
})();
