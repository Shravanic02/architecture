(function () {
  'use strict';

  function resolveProduct() {
    if (!window.VF_CATALOG) return null;
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug');
    var id = params.get('id');
    var product = slug
      ? window.VF_CATALOG.getProductBySlug(slug)
      : id
      ? window.VF_CATALOG.getProductById(id)
      : null;
    return product || window.VF_CATALOG.products[0];
  }

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('pdp-root');
    if (!root || !window.VF_CATALOG || !window.VFCart) return;

    var product = resolveProduct();
    if (!product) return;

    window.VFCart.recordRecentlyViewed(product.id);
    document.title = product.name + ' — VELD & FORM';

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', product.shortDescription);

    var bcCat = document.getElementById('pdp-bc-category');
    var bcName = document.getElementById('pdp-bc-name');
    if (bcCat) {
      bcCat.textContent = product.category;
      bcCat.href = 'shop.html?category=' + encodeURIComponent(product.category);
    }
    if (bcName) bcName.textContent = product.name;

    var escapeHtml = window.VF_CATALOG.escapeHtml;
    var formatMoney = window.VF_CATALOG.formatMoney;

    var selectedColor = product.colors[0] ? product.colors[0].name : 'Standard';
    var selectedSize = product.sizes[0] || 'Standard';
    var quantity = 1;

    var thumbsHtml = product.images.map(function (img, idx) {
      return (
        '<button type="button" class="pdp-thumb-btn' + (idx === 0 ? ' is-active' : '') + '" data-img="' + escapeHtml(img) + '" aria-label="Show image ' + (idx + 1) + '">' +
          '<img src="' + escapeHtml(img) + '" alt="' + escapeHtml(product.name) + ' angle ' + (idx + 1) + '" />' +
        '</button>'
      );
    }).join('');

    var colorsHtml = product.colors.map(function (c, idx) {
      return (
        '<button type="button" class="swatch-btn js-pdp-color' + (idx === 0 ? ' is-active' : '') + '" data-color="' + escapeHtml(c.name) + '">' +
          '<span class="swatch-dot" style="background:' + escapeHtml(c.hex) + ';"></span>' +
          '<span>' + escapeHtml(c.name) + '</span>' +
        '</button>'
      );
    }).join('');

    var sizesHtml = product.sizes.map(function (s, idx) {
      return (
        '<button type="button" class="swatch-btn js-pdp-size' + (idx === 0 ? ' is-active' : '') + '" data-size="' + escapeHtml(s) + '">' +
          escapeHtml(s) +
        '</button>'
      );
    }).join('');

    var isSaved = window.VFCart.isWishlisted(product.id);

    root.innerHTML =
      '<div class="pdp-layout">' +
        '<div class="pdp-gallery">' +
          '<div class="pdp-main-image-wrap" id="pdp-zoom-wrap" title="Click to toggle zoom">' +
            '<img id="pdp-main-img" src="' + escapeHtml(product.images[0]) + '" alt="' + escapeHtml(product.name) + '" />' +
          '</div>' +
          '<div class="pdp-thumbs">' + thumbsHtml + '</div>' +
        '</div>' +
        '<div class="pdp-info">' +
          '<div class="eyebrow">' + escapeHtml(product.brand) + ' · ' + escapeHtml(product.sku) + '</div>' +
          '<h1 class="pdp-title">' + escapeHtml(product.name) + '</h1>' +
          '<div style="display:flex;align-items:center;gap:0.75rem;font-size:0.86rem;color:var(--text-secondary);">' +
            '<a href="#pdp-reviews" style="display:inline-flex;align-items:center;gap:0.3rem;text-decoration:underline;">' +
              '<span>&#9733; ' + product.rating.toFixed(1) + '</span>' +
              '<span>(' + product.reviewCount + ' reviews)</span>' +
            '</a>' +
            '<span aria-hidden="true">·</span>' +
            '<span>' + (product.inStock ? 'In Stock — Ready to Ship' : 'Currently on Backorder') + '</span>' +
          '</div>' +
          '<div class="pdp-price-row">' +
            '<span class="pdp-price tabular-nums">' + formatMoney(product.price) + '</span>' +
            (product.originalPrice
              ? '<span class="product-compare-price tabular-nums" style="font-size:1rem;">' + formatMoney(product.originalPrice) + '</span>' +
                '<span style="font-size:0.8rem;font-weight:600;color:var(--accent-sale);">Save ' + product.discountPercent + '%</span>'
              : '') +
          '</div>' +
          '<p style="color:var(--text-secondary);margin-bottom:1.5rem;">' + escapeHtml(product.description) + '</p>' +
          '<div style="margin-bottom:1.25rem;">' +
            '<div style="font-size:0.8rem;font-weight:600;">Finish: <span id="pdp-selected-color" style="font-weight:400;color:var(--text-secondary);">' + escapeHtml(selectedColor) + '</span></div>' +
            '<div class="swatch-row">' + colorsHtml + '</div>' +
          '</div>' +
          '<div style="margin-bottom:1.5rem;">' +
            '<div style="font-size:0.8rem;font-weight:600;">Size / Edition: <span id="pdp-selected-size" style="font-weight:400;color:var(--text-secondary);">' + escapeHtml(selectedSize) + '</span></div>' +
            '<div class="swatch-row">' + sizesHtml + '</div>' +
          '</div>' +
          '<div class="pdp-cta-grid">' +
            '<div class="qty-stepper">' +
              '<button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">−</button>' +
              '<span id="pdp-qty-val" class="tabular-nums">1</span>' +
              '<button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<button type="button" id="pdp-add-to-bag" class="btn btn-primary"' + (product.inStock ? '' : ' disabled') + '>' +
              (product.inStock ? 'Add to Bag — ' + formatMoney(product.price) : 'Backorder Only') +
            '</button>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr auto;gap:0.75rem;margin-top:0.75rem;">' +
            '<button type="button" id="pdp-buy-now" class="btn btn-accent"' + (product.inStock ? '' : ' disabled') + '>Buy Now (Demo Checkout)</button>' +
            '<button type="button" class="btn btn-secondary js-wishlist-toggle' + (isSaved ? ' is-active' : '') + '" data-product-id="' + escapeHtml(product.id) + '" aria-pressed="' + (isSaved ? 'true' : 'false') + '">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="' + (isSaved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>' +
              '<span>Wishlist</span>' +
            '</button>' +
          '</div>' +
          '<div style="margin-top:1.75rem;padding-top:1.25rem;border-top:1px solid var(--border-hairline);font-size:0.84rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:0.45rem;">' +
            '<div><strong>Shipping:</strong> ' + escapeHtml(product.shippingNote) + '</div>' +
            '<div><strong>Returns:</strong> ' + escapeHtml(product.returnPolicy) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* Gallery Interactions */
    var mainImg = document.getElementById('pdp-main-img');
    var zoomWrap = document.getElementById('pdp-zoom-wrap');
    if (zoomWrap) {
      zoomWrap.addEventListener('click', function () {
        zoomWrap.classList.toggle('is-zoomed');
      });
    }

    root.querySelectorAll('.pdp-thumb-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        root.querySelectorAll('.pdp-thumb-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        if (mainImg) mainImg.src = btn.getAttribute('data-img');
        if (zoomWrap) zoomWrap.classList.remove('is-zoomed');
      });
    });

    /* Variants & Quantity */
    root.querySelectorAll('.js-pdp-color').forEach(function (btn) {
      btn.addEventListener('click', function () {
        root.querySelectorAll('.js-pdp-color').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        selectedColor = btn.getAttribute('data-color');
        document.getElementById('pdp-selected-color').textContent = selectedColor;
      });
    });

    root.querySelectorAll('.js-pdp-size').forEach(function (btn) {
      btn.addEventListener('click', function () {
        root.querySelectorAll('.js-pdp-size').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        selectedSize = btn.getAttribute('data-size');
        document.getElementById('pdp-selected-size').textContent = selectedSize;
      });
    });

    var addBtn = document.getElementById('pdp-add-to-bag');
    var qtyEl = document.getElementById('pdp-qty-val');
    function updateQtyDisplay() {
      if (qtyEl) qtyEl.textContent = String(quantity);
      if (addBtn && product.inStock) {
        addBtn.textContent = 'Add to Bag — ' + formatMoney(product.price * quantity);
      }
    }

    var decBtn = document.getElementById('pdp-qty-dec');
    var incBtn = document.getElementById('pdp-qty-inc');
    if (decBtn) decBtn.addEventListener('click', function () { quantity = Math.max(1, quantity - 1); updateQtyDisplay(); });
    if (incBtn) incBtn.addEventListener('click', function () { quantity = Math.min(20, quantity + 1); updateQtyDisplay(); });

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        window.VFCart.addToCart(product.id, { color: selectedColor, size: selectedSize, quantity: quantity });
      });
    }

    var buyBtn = document.getElementById('pdp-buy-now');
    if (buyBtn) {
      buyBtn.addEventListener('click', function () {
        window.VFCart.addToCart(product.id, { color: selectedColor, size: selectedSize, quantity: quantity, openDrawer: false });
        window.location.href = 'cart.html#checkout';
      });
    }

    /* Information Tabs */
    var tabPanels = document.getElementById('pdp-tab-panels');
    if (tabPanels) {
      var specsTable =
        '<table class="spec-table">' +
          product.specs.map(function (s) {
            return '<tr><th>' + escapeHtml(s.label) + '</th><td>' + escapeHtml(s.value) + '</td></tr>';
          }).join('') +
        '</table>';

      var featuresHtml =
        '<p style="color:var(--text-secondary);margin-bottom:1rem;"><strong>Materials:</strong> ' + escapeHtml(product.materials) + '</p>' +
        '<ul style="display:flex;flex-direction:column;gap:0.45rem;color:var(--text-secondary);">' +
          product.features.map(function (f) { return '<li>&bull; ' + escapeHtml(f) + '</li>'; }).join('') +
        '</ul>';

      var shippingHtml =
        '<p style="color:var(--text-secondary);margin-bottom:0.85rem;"><strong>Delivery:</strong> ' + escapeHtml(product.shippingInfo) + '</p>' +
        '<p style="color:var(--text-secondary);"><strong>Return Policy:</strong> ' + escapeHtml(product.returnPolicy) + '</p>';

      function showTab(tabName) {
        document.querySelectorAll('.js-pdp-tab').forEach(function (t) {
          t.classList.toggle('is-active', t.getAttribute('data-tab') === tabName);
        });
        if (tabName === 'specs') tabPanels.innerHTML = specsTable;
        else if (tabName === 'materials') tabPanels.innerHTML = featuresHtml;
        else tabPanels.innerHTML = shippingHtml;
      }

      document.querySelectorAll('.js-pdp-tab').forEach(function (t) {
        t.addEventListener('click', function () {
          showTab(t.getAttribute('data-tab'));
        });
      });

      showTab('specs');
    }

    /* Reviews Section */
    function renderReviews() {
      var listEl = document.getElementById('pdp-reviews-list');
      if (!listEl) return;
      var reviews = window.VFCart.getReviews(product.id);
      if (!reviews.length) {
        listEl.innerHTML = '<p style="color:var(--text-muted);">No written reviews for this piece yet. Be the first to share your experience.</p>';
        return;
      }
      listEl.innerHTML = reviews.map(function (r) {
        return (
          '<article style="padding-block:1.25rem;border-bottom:1px solid var(--border-hairline);">' +
            '<div style="display:flex;justify-content:space-between;gap:1rem;margin-bottom:0.35rem;">' +
              '<strong>' + escapeHtml(r.title) + '</strong>' +
              '<span style="font-size:0.82rem;color:var(--text-muted);">' + escapeHtml(r.date) + '</span>' +
            '</div>' +
            '<div style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:0.5rem;">' +
              '&#9733; ' + r.rating + '.0 · ' + escapeHtml(r.author) + ' (' + escapeHtml(r.location) + ')' +
            '</div>' +
            '<p style="color:var(--text-secondary);font-size:0.9rem;">' + escapeHtml(r.comment) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    renderReviews();

    var reviewForm = document.getElementById('pdp-review-form');
    if (reviewForm) {
      reviewForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var author = document.getElementById('rev-author').value.trim();
        var rating = document.getElementById('rev-rating').value;
        var title = document.getElementById('rev-title').value.trim();
        var comment = document.getElementById('rev-comment').value.trim();
        if (!author || !title || !comment) return;
        window.VFCart.addReview({
          productId: product.id,
          author: author,
          rating: rating,
          title: title,
          comment: comment
        });
        reviewForm.reset();
        renderReviews();
      });
    }

    /* Related Products */
    var relatedGrid = document.getElementById('pdp-related-grid');
    if (relatedGrid) {
      var related = window.VF_CATALOG.products.filter(function (p) {
        return p.id !== product.id && (p.category === product.category || p.brand === product.brand);
      });
      if (related.length < 4) {
        related = related.concat(window.VF_CATALOG.products.filter(function (p) {
          return p.id !== product.id && related.indexOf(p) === -1;
        }));
      }
      relatedGrid.innerHTML = related.slice(0, 4).map(window.VF_CATALOG.renderProductCardHtml).join('');
    }

    /* Recently Viewed */
    var recentGrid = document.getElementById('pdp-recent-grid');
    if (recentGrid) {
      var recentIds = window.VFCart.getRecentlyViewed().filter(function (id) { return id !== product.id; });
      var recentItems = recentIds.map(window.VF_CATALOG.getProductById).filter(Boolean).slice(0, 4);
      if (!recentItems.length) {
        recentItems = window.VF_CATALOG.products.filter(function (p) { return p.id !== product.id; }).slice(0, 4);
      }
      recentGrid.innerHTML = recentItems.map(window.VF_CATALOG.renderProductCardHtml).join('');
    }
  });
})();
