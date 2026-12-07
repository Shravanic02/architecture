(function () {
  'use strict';

  var KEYS = {
    CART: 'vf_cart_v1',
    WISHLIST: 'vf_wishlist_v1',
    PROMO: 'vf_promo_v1',
    RECENT: 'vf_recent_v1',
    REVIEWS: 'vf_reviews_v1',
    ORDERS: 'vf_orders_v1'
  };

  function readJson(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  }

  function getCart() {
    return readJson(KEYS.CART, []);
  }

  function saveCart(cart) {
    writeJson(KEYS.CART, cart);
    updateHeaderCounts();
    renderCartDrawer();
  }

  function getWishlist() {
    return readJson(KEYS.WISHLIST, ['vf-01', 'vf-03']);
  }

  function saveWishlist(ids) {
    writeJson(KEYS.WISHLIST, ids);
    updateHeaderCounts();
    syncWishlistButtons();
  }

  function isWishlisted(productId) {
    return getWishlist().indexOf(productId) !== -1;
  }

  function toggleWishlist(productId) {
    var ids = getWishlist();
    var idx = ids.indexOf(productId);
    var product = window.VF_CATALOG ? window.VF_CATALOG.getProductById(productId) : null;
    var label = product ? product.name : 'Item';

    if (idx !== -1) {
      ids.splice(idx, 1);
      saveWishlist(ids);
      showToast('Removed from Wishlist', label);
      return false;
    } else {
      ids.push(productId);
      saveWishlist(ids);
      showToast('Saved to Wishlist', label);
      return true;
    }
  }

  function addToCart(productId, options) {
    if (!window.VF_CATALOG) return;
    var product = window.VF_CATALOG.getProductById(productId);
    if (!product || !product.inStock) return;

    var opts = options || {};
    var color = opts.color || (product.colors[0] ? product.colors[0].name : 'Standard');
    var size = opts.size || (product.sizes[0] ? product.sizes[0] : 'Standard');
    var qty = Math.max(1, parseInt(opts.quantity || 1, 10));

    var cart = getCart();
    var existingIdx = cart.findIndex(function (item) {
      return item.productId === product.id && item.color === color && item.size === size;
    });

    if (existingIdx !== -1) {
      cart[existingIdx].quantity += qty;
    } else {
      cart.push({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0],
        color: color,
        size: size,
        quantity: qty
      });
    }

    saveCart(cart);
    showToast('Added to Bag', product.name + ' (' + color + ')');

    if (opts.openDrawer !== false) {
      openCartDrawer();
    }
  }

  function updateQuantity(index, delta) {
    var cart = getCart();
    if (!cart[index]) return;
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
    if (document.getElementById('cart-page-root')) {
      renderCartPage();
    }
  }

  function removeItem(index) {
    var cart = getCart();
    if (!cart[index]) return;
    var removed = cart.splice(index, 1)[0];
    saveCart(cart);
    showToast('Item Removed', removed.name);
    if (document.getElementById('cart-page-root')) {
      renderCartPage();
    }
  }

  function clearCart() {
    saveCart([]);
    writeJson(KEYS.PROMO, null);
  }

  function getAppliedCoupon() {
    var code = readJson(KEYS.PROMO, null);
    if (!code || !window.VF_CATALOG || !window.VF_CATALOG.promoCodes[code]) return null;
    return {
      code: code,
      rate: window.VF_CATALOG.promoCodes[code].rate,
      label: window.VF_CATALOG.promoCodes[code].label
    };
  }

  function applyCoupon(rawCode) {
    var normalized = String(rawCode || '').trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Please enter a coupon code.' };
    }
    var promos = window.VF_CATALOG ? window.VF_CATALOG.promoCodes : {};
    if (!promos[normalized]) {
      return { ok: false, message: 'Code not recognized. Try ATELIER10 or VELD15.' };
    }
    writeJson(KEYS.PROMO, normalized);
    showToast('Coupon Applied', promos[normalized].label);
    return { ok: true, message: promos[normalized].label + ' applied.' };
  }

  function removeCoupon() {
    writeJson(KEYS.PROMO, null);
    showToast('Coupon Removed', '');
  }

  function getTotals(shippingMethod) {
    var cart = getCart();
    var subtotal = cart.reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);
    var coupon = getAppliedCoupon();
    var discount = coupon ? Math.round(subtotal * coupon.rate) : 0;
    var afterDiscount = Math.max(0, subtotal - discount);

    var shipping = 0;
    if (cart.length > 0) {
      if (shippingMethod === 'express') {
        shipping = 24;
      } else if (shippingMethod === 'white_glove') {
        shipping = 45;
      } else {
        shipping = afterDiscount >= 150 ? 0 : 14;
      }
    }

    var total = afterDiscount + shipping;
    var count = cart.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);

    return {
      count: count,
      subtotal: subtotal,
      discount: discount,
      shipping: shipping,
      total: total,
      coupon: coupon
    };
  }

  function recordRecentlyViewed(productId) {
    var ids = readJson(KEYS.RECENT, []);
    ids = ids.filter(function (id) { return id !== productId; });
    ids.unshift(productId);
    writeJson(KEYS.RECENT, ids.slice(0, 6));
  }

  function getRecentlyViewed() {
    return readJson(KEYS.RECENT, []);
  }

  function getReviews(productId) {
    var stored = readJson(KEYS.REVIEWS, null);
    var base = stored || (window.VF_CATALOG ? window.VF_CATALOG.initialReviews : []);
    return base.filter(function (r) { return r.productId === productId; });
  }

  function addReview(reviewObj) {
    var stored = readJson(KEYS.REVIEWS, null);
    var list = stored || (window.VF_CATALOG ? window.VF_CATALOG.initialReviews.slice() : []);
    list.unshift({
      id: 'rev-' + Date.now(),
      productId: reviewObj.productId,
      author: reviewObj.author,
      location: reviewObj.location || 'Verified Client',
      rating: Number(reviewObj.rating) || 5,
      title: reviewObj.title,
      comment: reviewObj.comment,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })
    });
    writeJson(KEYS.REVIEWS, list);
    showToast('Review Published', 'Thank you for sharing your feedback.');
  }

  function getOrders() {
    return readJson(KEYS.ORDERS, []);
  }

  function placeDemoOrder(customerName, shippingMethod) {
    var totals = getTotals(shippingMethod);
    var cart = getCart();
    if (!cart.length) return null;

    var order = {
      orderNumber: 'VF-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      customerName: customerName || 'Studio Client',
      itemsCount: totals.count,
      total: totals.total,
      status: 'Demo Order Confirmed'
    };

    var orders = getOrders();
    orders.unshift(order);
    writeJson(KEYS.ORDERS, orders.slice(0, 10));
    clearCart();
    return order;
  }

  function updateHeaderCounts() {
    var totals = getTotals();
    var bagEls = document.querySelectorAll('.js-bag-count');
    bagEls.forEach(function (el) {
      el.textContent = String(totals.count);
    });
    var wishEls = document.querySelectorAll('.js-wishlist-count');
    var wishLen = getWishlist().length;
    wishEls.forEach(function (el) {
      el.textContent = String(wishLen);
    });
  }

  function syncWishlistButtons() {
    var wishlist = getWishlist();
    document.querySelectorAll('.js-wishlist-toggle').forEach(function (btn) {
      var id = btn.getAttribute('data-product-id');
      var saved = wishlist.indexOf(id) !== -1;
      btn.classList.toggle('is-active', saved);
      btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
      btn.setAttribute('aria-label', saved ? 'Remove from wishlist' : 'Save to wishlist');
      var svg = btn.querySelector('svg');
      if (svg) {
        svg.setAttribute('fill', saved ? 'currentColor' : 'none');
      }
    });
  }

  function showToast(title, description) {
    var region = document.getElementById('toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'toast-region';
      region.className = 'toast-region';
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }

    var escapeHtml = window.VF_CATALOG ? window.VF_CATALOG.escapeHtml : function (s) { return s; };
    var toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML =
      '<div>' +
        '<div style="font-weight:600;">' + escapeHtml(title) + '</div>' +
        (description ? '<div style="font-size:0.78rem;color:rgba(255,255,255,0.75);margin-top:2px;">' + escapeHtml(description) + '</div>' : '') +
      '</div>' +
      '<button type="button" aria-label="Dismiss notification" style="color:rgba(255,255,255,0.7);font-size:1rem;line-height:1;">&times;</button>';

    toast.querySelector('button').addEventListener('click', function () {
      toast.remove();
    });

    region.appendChild(toast);
    window.setTimeout(function () {
      if (toast.parentNode) toast.remove();
    }, 3400);
  }

  function openCartDrawer() {
    renderCartDrawer();
    var drawer = document.getElementById('cart-drawer');
    var backdrop = document.getElementById('global-backdrop');
    if (drawer && backdrop) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeAllOverlays() {
    document.querySelectorAll('.slide-drawer.is-open, .modal-dialog.is-open').forEach(function (el) {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    });
    var backdrop = document.getElementById('global-backdrop');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function renderCartDrawer() {
    var body = document.getElementById('cart-drawer-body');
    var footer = document.getElementById('cart-drawer-footer');
    if (!body || !footer || !window.VF_CATALOG) return;

    var cart = getCart();
    var totals = getTotals();
    var escapeHtml = window.VF_CATALOG.escapeHtml;
    var formatMoney = window.VF_CATALOG.formatMoney;

    if (!cart.length) {
      body.innerHTML =
        '<div style="text-align:center;padding:3rem 1rem;">' +
          '<p style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:0.5rem;">Your shopping bag is empty</p>' +
          '<p style="color:var(--text-muted);font-size:0.88rem;margin-bottom:1.5rem;">Explore sculptural lighting, stoneware ceramics, and tactile textiles.</p>' +
          '<a href="shop.html" class="btn btn-primary">Explore Collection</a>' +
        '</div>';
      footer.innerHTML = '';
      return;
    }

    var remaining = Math.max(0, 150 - totals.subtotal);
    var progressPct = Math.min(100, Math.round((totals.subtotal / 150) * 100));

    var progressHtml =
      '<div style="margin-bottom:1.25rem;padding-bottom:1rem;border-bottom:1px solid var(--border-hairline);">' +
        '<p style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.45rem;">' +
          (remaining === 0
            ? 'You unlocked <strong>complimentary express shipping</strong>.'
            : 'Add <strong>' + formatMoney(remaining) + '</strong> more for complimentary express shipping.') +
        '</p>' +
        '<div style="height:4px;background:var(--bg-subtle);border-radius:999px;overflow:hidden;">' +
          '<div style="height:100%;width:' + progressPct + '%;background:var(--accent-primary);transition:width 300ms ease;"></div>' +
        '</div>' +
      '</div>';

    var itemsHtml = cart.map(function (item, idx) {
      return (
        '<div style="display:grid;grid-template-columns:80px 1fr;gap:0.9rem;padding-block:0.9rem;border-bottom:1px solid var(--border-hairline);">' +
          '<a href="product-details.html?slug=' + encodeURIComponent(item.slug) + '" style="aspect-ratio:4/3;background:var(--bg-subtle);overflow:hidden;border-radius:2px;">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" style="width:100%;height:100%;object-fit:cover;" />' +
          '</a>' +
          '<div>' +
            '<div style="display:flex;justify-content:space-between;gap:0.5rem;">' +
              '<a href="product-details.html?slug=' + encodeURIComponent(item.slug) + '" style="font-size:0.9rem;font-weight:600;line-height:1.3;">' + escapeHtml(item.name) + '</a>' +
              '<button type="button" class="js-drawer-remove" data-index="' + idx + '" aria-label="Remove item" style="color:var(--text-muted);font-size:1.1rem;line-height:1;">&times;</button>' +
            '</div>' +
            '<div style="font-size:0.78rem;color:var(--text-muted);margin:0.2rem 0 0.65rem;">' + escapeHtml(item.color) + ' · ' + escapeHtml(item.size) + '</div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;">' +
              '<div class="qty-stepper" style="height:32px;">' +
                '<button type="button" class="js-drawer-qty" data-index="' + idx + '" data-delta="-1" aria-label="Decrease quantity" style="width:30px;">−</button>' +
                '<span class="tabular-nums" style="min-width:26px;font-size:0.82rem;">' + item.quantity + '</span>' +
                '<button type="button" class="js-drawer-qty" data-index="' + idx + '" data-delta="1" aria-label="Increase quantity" style="width:30px;">+</button>' +
              '</div>' +
              '<span class="tabular-nums" style="font-weight:600;font-size:0.9rem;">' + formatMoney(item.price * item.quantity) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    body.innerHTML = progressHtml + itemsHtml;

    footer.innerHTML =
      '<div style="display:flex;justify-content:space-between;margin-bottom:0.35rem;font-size:0.92rem;">' +
        '<span style="color:var(--text-secondary);">Subtotal</span>' +
        '<strong class="tabular-nums">' + formatMoney(totals.subtotal) + '</strong>' +
      '</div>' +
      '<p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:1rem;">Demo storefront: shipping & coupon codes calculated on Bag page.</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">' +
        '<a href="cart.html" class="btn btn-secondary">View Bag</a>' +
        '<a href="cart.html#checkout" class="btn btn-primary">Checkout</a>' +
      '</div>';

    body.querySelectorAll('.js-drawer-qty').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateQuantity(Number(btn.getAttribute('data-index')), Number(btn.getAttribute('data-delta')));
      });
    });

    body.querySelectorAll('.js-drawer-remove').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeItem(Number(btn.getAttribute('data-index')));
      });
    });
  }

  /* Cart Page (cart.html) Dedicated Renderer */
  var selectedShipping = 'standard';

  function renderCartPage() {
    var root = document.getElementById('cart-page-root');
    if (!root || !window.VF_CATALOG) return;

    var cart = getCart();
    var totals = getTotals(selectedShipping);
    var escapeHtml = window.VF_CATALOG.escapeHtml;
    var formatMoney = window.VF_CATALOG.formatMoney;

    if (!cart.length) {
      root.innerHTML =
        '<div style="text-align:center;padding:4rem 1.5rem;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:2px;">' +
          '<p class="eyebrow">Shopping Bag</p>' +
          '<h2 style="font-family:var(--font-serif);font-size:2.1rem;font-weight:500;margin-bottom:0.6rem;">Your bag is currently empty</h2>' +
          '<p style="color:var(--text-secondary);max-width:44ch;margin:0 auto 1.75rem;">Browse our curated collection of alabaster lighting, stoneware ceramics, solid European oak furniture, and textiles.</p>' +
          '<a href="shop.html" class="btn btn-primary">Continue Shopping</a>' +
        '</div>';
      renderRecommendedProducts();
      return;
    }

    var freeShipRemaining = Math.max(0, 150 - totals.subtotal);

    var itemsRows = cart.map(function (item, idx) {
      return (
        '<div class="cart-item-row">' +
          '<a href="product-details.html?slug=' + encodeURIComponent(item.slug) + '" class="cart-item-thumb">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" />' +
          '</a>' +
          '<div>' +
            '<div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:0.2rem;">' + escapeHtml(item.brand) + '</div>' +
            '<h3 style="font-size:1rem;font-weight:600;margin-bottom:0.25rem;"><a href="product-details.html?slug=' + encodeURIComponent(item.slug) + '">' + escapeHtml(item.name) + '</a></h3>' +
            '<div style="font-size:0.84rem;color:var(--text-secondary);">' + escapeHtml(item.color) + ' · ' + escapeHtml(item.size) + '</div>' +
            '<div style="font-size:0.84rem;color:var(--text-muted);margin-top:0.25rem;" class="tabular-nums">Unit price: ' + formatMoney(item.price) + '</div>' +
          '</div>' +
          '<div class="cart-item-actions" style="display:flex;align-items:center;gap:1.25rem;">' +
            '<div class="qty-stepper">' +
              '<button type="button" class="js-page-qty" data-index="' + idx + '" data-delta="-1" aria-label="Decrease quantity">−</button>' +
              '<span class="tabular-nums">' + item.quantity + '</span>' +
              '<button type="button" class="js-page-qty" data-index="' + idx + '" data-delta="1" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<div style="min-width:72px;text-align:right;font-weight:600;" class="tabular-nums">' + formatMoney(item.price * item.quantity) + '</div>' +
            '<button type="button" class="js-page-remove" data-index="' + idx + '" style="font-size:0.8rem;color:var(--text-muted);text-decoration:underline;">Remove</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var couponHtml = totals.coupon
      ? '<div style="display:flex;align-items:center;justify-content:space-between;padding:0.65rem 0.85rem;background:var(--bg-subtle);border:1px solid var(--border-hairline);margin-bottom:1rem;font-size:0.84rem;">' +
          '<span>Applied: <strong>' + escapeHtml(totals.coupon.label) + '</strong></span>' +
          '<button type="button" id="remove-coupon-btn" style="font-size:0.78rem;text-decoration:underline;color:var(--text-muted);">Remove</button>' +
        '</div>'
      : '<form id="coupon-form" style="display:flex;gap:0.5rem;margin-bottom:0.4rem;">' +
          '<label for="coupon-input" class="sr-only">Promo code</label>' +
          '<input id="coupon-input" type="text" class="input-field" placeholder="Promo code (try ATELIER10 or VELD15)" />' +
          '<button type="submit" class="btn btn-secondary">Apply</button>' +
        '</form>' +
        '<div id="coupon-feedback" class="form-feedback" aria-live="polite" style="margin-bottom:0.85rem;"></div>';

    root.innerHTML =
      '<div class="cart-layout">' +
        '<div>' +
          '<div style="padding:0.9rem 1.15rem;background:var(--bg-subtle);border:1px solid var(--border-hairline);margin-bottom:1.25rem;font-size:0.86rem;">' +
            (freeShipRemaining === 0
              ? 'Your order qualifies for <strong>complimentary standard express shipping</strong>.'
              : 'Add <strong>' + formatMoney(freeShipRemaining) + '</strong> more to qualify for complimentary express shipping.') +
          '</div>' +
          '<div style="background:var(--bg-surface);border:1px solid var(--border-hairline);padding-inline:1.5rem;border-radius:2px;">' +
            itemsRows +
          '</div>' +
          '<div style="margin-top:1.5rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">' +
            '<a href="shop.html" class="text-link">Continue Shopping</a>' +
            '<button type="button" id="clear-bag-btn" style="font-size:0.84rem;color:var(--text-muted);text-decoration:underline;">Clear Bag</button>' +
          '</div>' +
        '</div>' +
        '<aside class="summary-panel" id="checkout">' +
          '<h2 style="font-family:var(--font-serif);font-size:1.65rem;font-weight:500;margin-bottom:1.15rem;">Order Summary</h2>' +
          couponHtml +
          '<div style="margin-bottom:1rem;">' +
            '<label for="shipping-method-select" class="form-label" style="display:block;margin-bottom:0.4rem;">Shipping Estimate (Demo)</label>' +
            '<select id="shipping-method-select" class="input-field">' +
              '<option value="standard"' + (selectedShipping === 'standard' ? ' selected' : '') + '>Standard Express — ' + (totals.subtotal - totals.discount >= 150 ? 'Free' : '$14') + '</option>' +
              '<option value="express"' + (selectedShipping === 'express' ? ' selected' : '') + '>Priority Air Courier — $24</option>' +
              '<option value="white_glove"' + (selectedShipping === 'white_glove' ? ' selected' : '') + '>White-Glove Placement — $45</option>' +
            '</select>' +
          '</div>' +
          '<div class="summary-line"><span>Subtotal (' + totals.count + ' items)</span><span class="tabular-nums">' + formatMoney(totals.subtotal) + '</span></div>' +
          (totals.discount > 0
            ? '<div class="summary-line" style="color:var(--accent-success);"><span>Discount (' + escapeHtml(totals.coupon.code) + ')</span><span class="tabular-nums">−' + formatMoney(totals.discount) + '</span></div>'
            : '') +
          '<div class="summary-line"><span>Shipping Estimate</span><span class="tabular-nums">' + (totals.shipping === 0 ? 'Complimentary' : formatMoney(totals.shipping)) + '</span></div>' +
          '<div class="summary-total"><span>Total</span><span class="tabular-nums">' + formatMoney(totals.total) + '</span></div>' +
          '<div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border-hairline);">' +
            '<p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:0.9rem;">Demo Checkout: No real payment is processed in this static template.</p>' +
            '<form id="demo-checkout-form" style="display:flex;flex-direction:column;gap:0.75rem;">' +
              '<div>' +
                '<label for="checkout-name" class="form-label" style="display:block;margin-bottom:0.3rem;">Full Name</label>' +
                '<input id="checkout-name" type="text" class="input-field" placeholder="Clara Lindqvist" required />' +
              '</div>' +
              '<div>' +
                '<label for="checkout-email" class="form-label" style="display:block;margin-bottom:0.3rem;">Email for Order Confirmation</label>' +
                '<input id="checkout-email" type="email" class="input-field" placeholder="clara@example.com" required />' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-full">Proceed to Checkout (Demo)</button>' +
            '</form>' +
          '</div>' +
        '</aside>' +
      '</div>';

    root.querySelectorAll('.js-page-qty').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateQuantity(Number(btn.getAttribute('data-index')), Number(btn.getAttribute('data-delta')));
      });
    });

    root.querySelectorAll('.js-page-remove').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeItem(Number(btn.getAttribute('data-index')));
      });
    });

    var clearBtn = document.getElementById('clear-bag-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        clearCart();
        renderCartPage();
      });
    }

    var shipSelect = document.getElementById('shipping-method-select');
    if (shipSelect) {
      shipSelect.addEventListener('change', function () {
        selectedShipping = shipSelect.value;
        renderCartPage();
      });
    }

    var couponForm = document.getElementById('coupon-form');
    if (couponForm) {
      couponForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('coupon-input');
        var res = applyCoupon(input ? input.value : '');
        var fb = document.getElementById('coupon-feedback');
        if (res.ok) {
          renderCartPage();
        } else if (fb) {
          fb.textContent = res.message;
          fb.className = 'form-feedback is-error';
        }
      });
    }

    var removeCouponBtn = document.getElementById('remove-coupon-btn');
    if (removeCouponBtn) {
      removeCouponBtn.addEventListener('click', function () {
        removeCoupon();
        renderCartPage();
      });
    }

    var checkoutForm = document.getElementById('demo-checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = document.getElementById('checkout-name');
        var emailInput = document.getElementById('checkout-email');
        var customerName = nameInput ? nameInput.value.trim() : '';
        var customerEmail = emailInput ? emailInput.value.trim() : '';
        if (!customerName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
          showToast('Check Details', 'Please enter your full name and a valid email address.');
          return;
        }
        var order = placeDemoOrder(customerName, selectedShipping);
        if (order) {
          root.innerHTML =
            '<div style="max-width:640px;margin:0 auto;padding:3rem;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:2px;">' +
              '<p class="eyebrow" style="color:var(--accent-success);">Demo Order Confirmed</p>' +
              '<h2 style="font-family:var(--font-serif);font-size:2.35rem;font-weight:500;margin-bottom:0.75rem;">Thank you, ' + escapeHtml(order.customerName) + '</h2>' +
              '<p style="color:var(--text-secondary);margin-bottom:1.5rem;">Order <strong style="font-family:var(--font-mono);">' + escapeHtml(order.orderNumber) + '</strong> has been recorded as a static frontend demo. Confirmation summary sent to <strong>' + escapeHtml(customerEmail) + '</strong>.</p>' +
              '<div style="padding:1.25rem;background:var(--bg-subtle);border:1px solid var(--border-hairline);margin-bottom:1.75rem;font-size:0.9rem;">' +
                '<div style="display:flex;justify-content:space-between;margin-bottom:0.4rem;"><span>Order Reference</span><strong style="font-family:var(--font-mono);">' + escapeHtml(order.orderNumber) + '</strong></div>' +
                '<div style="display:flex;justify-content:space-between;margin-bottom:0.4rem;"><span>Items</span><span>' + order.itemsCount + '</span></div>' +
                '<div style="display:flex;justify-content:space-between;"><span>Demo Total</span><strong class="tabular-nums">' + formatMoney(order.total) + '</strong></div>' +
              '</div>' +
              '<div style="display:flex;gap:1rem;flex-wrap:wrap;">' +
                '<a href="shop.html" class="btn btn-primary">Continue Shopping</a>' +
                '<a href="index.html" class="btn btn-secondary">Return Home</a>' +
              '</div>' +
            '</div>';
        }
      });
    }

    renderRecommendedProducts();
  }

  function renderRecommendedProducts() {
    var grid = document.getElementById('cart-recommended-grid');
    if (!grid || !window.VF_CATALOG) return;
    var cartIds = getCart().map(function (c) { return c.productId; });
    var recs = window.VF_CATALOG.products.filter(function (p) {
      return cartIds.indexOf(p.id) === -1 && p.inStock;
    }).slice(0, 4);
    grid.innerHTML = recs.map(window.VF_CATALOG.renderProductCardHtml).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateHeaderCounts();
    renderCartDrawer();
    if (document.getElementById('cart-page-root')) {
      renderCartPage();
    }
  });

  window.VFCart = {
    getCart: getCart,
    addToCart: addToCart,
    updateQuantity: updateQuantity,
    removeItem: removeItem,
    clearCart: clearCart,
    getWishlist: getWishlist,
    toggleWishlist: toggleWishlist,
    isWishlisted: isWishlisted,
    applyCoupon: applyCoupon,
    removeCoupon: removeCoupon,
    getAppliedCoupon: getAppliedCoupon,
    getTotals: getTotals,
    recordRecentlyViewed: recordRecentlyViewed,
    getRecentlyViewed: getRecentlyViewed,
    getReviews: getReviews,
    addReview: addReview,
    getOrders: getOrders,
    placeDemoOrder: placeDemoOrder,
    updateHeaderCounts: updateHeaderCounts,
    syncWishlistButtons: syncWishlistButtons,
    openCartDrawer: openCartDrawer,
    closeAllOverlays: closeAllOverlays,
    showToast: showToast,
    renderCartPage: renderCartPage
  };
})();
