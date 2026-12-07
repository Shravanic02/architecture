(function () {
  'use strict';

  var PAGE_SIZE = 6;
  var state = {
    category: 'All',
    brands: [],
    maxPrice: 2500,
    minRating: 0,
    inStockOnly: false,
    search: '',
    sort: 'featured',
    page: 1
  };

  function readQueryParams() {
    var params = new URLSearchParams(window.location.search);
    var cat = params.get('category');
    var q = params.get('q');
    var sort = params.get('sort');
    if (cat) state.category = cat;
    if (q) state.search = q;
    if (sort) state.sort = sort;
  }

  function getFilteredProducts() {
    if (!window.VF_CATALOG) return [];
    var items = window.VF_CATALOG.products.filter(function (p) {
      if (state.category !== 'All' && p.category !== state.category) return false;
      if (state.brands.length && state.brands.indexOf(p.brand) === -1) return false;
      if (p.price > state.maxPrice) return false;
      if (p.rating < state.minRating) return false;
      if (state.inStockOnly && !p.inStock) return false;

      if (state.search.trim()) {
        var term = state.search.trim().toLowerCase();
        var hay = (p.name + ' ' + p.brand + ' ' + p.category + ' ' + p.shortDescription).toLowerCase();
        if (hay.indexOf(term) === -1) return false;
      }
      return true;
    });

    switch (state.sort) {
      case 'price_asc':
        items.sort(function (a, b) { return a.price - b.price; });
        break;
      case 'price_desc':
        items.sort(function (a, b) { return b.price - a.price; });
        break;
      case 'newest':
        items.sort(function (a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0); });
        break;
      case 'bestselling':
        items.sort(function (a, b) { return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0) || b.reviewCount - a.reviewCount; });
        break;
      default:
        break;
    }

    return items;
  }

  function renderShop() {
    var grid = document.getElementById('shop-products-grid');
    var countEl = document.getElementById('shop-result-count');
    var paginationEl = document.getElementById('shop-pagination');
    if (!grid || !window.VF_CATALOG) return;

    var filtered = getFilteredProducts();
    var totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (state.page > totalPages) state.page = 1;

    var start = (state.page - 1) * PAGE_SIZE;
    var paged = filtered.slice(start, start + PAGE_SIZE);

    if (countEl) {
      countEl.textContent =
        'Showing ' + (filtered.length ? start + 1 : 0) + '–' + (start + paged.length) + ' of ' + filtered.length + ' objects';
    }

    if (!paged.length) {
      grid.innerHTML =
        '<div style="grid-column:1 / -1;padding:3.5rem 1.5rem;text-align:center;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:2px;">' +
          '<h2 style="font-family:var(--font-serif);font-size:1.75rem;margin-bottom:0.5rem;">No objects match these filters</h2>' +
          '<p style="color:var(--text-secondary);margin-bottom:1.25rem;">Try clearing one or more filters or broadening your search term.</p>' +
          '<button type="button" id="empty-reset-filters" class="btn btn-primary">Reset All Filters</button>' +
        '</div>';
      var emptyBtn = document.getElementById('empty-reset-filters');
      if (emptyBtn) emptyBtn.addEventListener('click', resetFilters);
    } else {
      grid.innerHTML = paged.map(window.VF_CATALOG.renderProductCardHtml).join('');
    }

    if (paginationEl) {
      if (totalPages <= 1) {
        paginationEl.innerHTML = '';
      } else {
        var btns = '';
        for (var i = 1; i <= totalPages; i++) {
          btns += '<button type="button" class="page-btn' + (i === state.page ? ' is-active' : '') + '" data-page="' + i + '">' + i + '</button>';
        }
        paginationEl.innerHTML = btns;
        paginationEl.querySelectorAll('.page-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.page = Number(btn.getAttribute('data-page'));
            renderShop();
            window.scrollTo({ top: 180, behavior: 'smooth' });
          });
        });
      }
    }

    document.querySelectorAll('.js-shop-cat-tab').forEach(function (tab) {
      tab.classList.toggle('is-active', tab.getAttribute('data-category') === state.category);
    });
  }

  function resetFilters() {
    state.category = 'All';
    state.brands = [];
    state.maxPrice = 2500;
    state.minRating = 0;
    state.inStockOnly = false;
    state.search = '';
    state.sort = 'featured';
    state.page = 1;

    var searchInput = document.getElementById('shop-search-input');
    if (searchInput) searchInput.value = '';
    var priceInput = document.getElementById('shop-price-range');
    var priceVal = document.getElementById('shop-price-value');
    if (priceInput) priceInput.value = '2500';
    if (priceVal) priceVal.textContent = '$2,500';
    var sortSelect = document.getElementById('shop-sort-select');
    if (sortSelect) sortSelect.value = 'featured';
    document.querySelectorAll('.js-brand-check').forEach(function (cb) { cb.checked = false; });
    var stockCheck = document.getElementById('shop-instock-only');
    if (stockCheck) stockCheck.checked = false;
    var ratingRadios = document.querySelectorAll('input[name="shop-rating"]');
    ratingRadios.forEach(function (r) { r.checked = r.value === '0'; });

    renderShop();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('shop-products-grid') || !window.VF_CATALOG) return;
    readQueryParams();

    var tabsWrap = document.getElementById('shop-category-tabs');
    if (tabsWrap) {
      var cats = ['All'].concat(window.VF_CATALOG.categories.map(function (c) { return c.name; }));
      tabsWrap.innerHTML = cats.map(function (cat) {
        return '<button type="button" class="filter-tab-btn js-shop-cat-tab' + (cat === state.category ? ' is-active' : '') + '" data-category="' + cat + '">' + cat + '</button>';
      }).join('');

      tabsWrap.querySelectorAll('.js-shop-cat-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.category = btn.getAttribute('data-category');
          state.page = 1;
          renderShop();
        });
      });
    }

    var brandWrap = document.getElementById('shop-brand-filters');
    if (brandWrap) {
      brandWrap.innerHTML = window.VF_CATALOG.brands.map(function (b) {
        return (
          '<label class="filter-check-label">' +
            '<input type="checkbox" class="js-brand-check" value="' + b + '" />' +
            '<span>' + b + '</span>' +
          '</label>'
        );
      }).join('');

      brandWrap.querySelectorAll('.js-brand-check').forEach(function (cb) {
        cb.addEventListener('change', function () {
          state.brands = Array.from(brandWrap.querySelectorAll('.js-brand-check:checked')).map(function (el) { return el.value; });
          state.page = 1;
          renderShop();
        });
      });
    }

    var searchInput = document.getElementById('shop-search-input');
    if (searchInput) {
      searchInput.value = state.search;
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value;
        state.page = 1;
        renderShop();
      });
    }

    var priceInput = document.getElementById('shop-price-range');
    var priceVal = document.getElementById('shop-price-value');
    if (priceInput) {
      priceInput.addEventListener('input', function () {
        state.maxPrice = Number(priceInput.value);
        if (priceVal) priceVal.textContent = window.VF_CATALOG.formatMoney(state.maxPrice);
        state.page = 1;
        renderShop();
      });
    }

    document.querySelectorAll('input[name="shop-rating"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        state.minRating = Number(radio.value);
        state.page = 1;
        renderShop();
      });
    });

    var stockCheck = document.getElementById('shop-instock-only');
    if (stockCheck) {
      stockCheck.addEventListener('change', function () {
        state.inStockOnly = stockCheck.checked;
        state.page = 1;
        renderShop();
      });
    }

    var sortSelect = document.getElementById('shop-sort-select');
    if (sortSelect) {
      sortSelect.value = state.sort;
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        state.page = 1;
        renderShop();
      });
    }

    var clearBtn = document.getElementById('shop-clear-filters');
    if (clearBtn) clearBtn.addEventListener('click', resetFilters);

    renderShop();
  });
})();
