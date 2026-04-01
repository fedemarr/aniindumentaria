/**
 * ANI INDUMENTARIA — TIENDA.JS
 */

document.addEventListener('DOMContentLoaded', function() {

  var allProducts   = [];
  var filtered      = [];
  var page          = 1;
  var perPage       = (window.CONFIG && window.CONFIG.productsPerPage) || 12;
  var activeFilters = { category:'', size:'', minPrice:'', maxPrice:'', inStock:false, sort:'newest', query:'' };

  // ── Header y nav ──────────────────────────────────────
  var header = document.getElementById('header');
  window.addEventListener('scroll', function(){ header && header.classList.toggle('scrolled', window.scrollY > 50); }, { passive:true });
  document.getElementById('hamburgerBtn') && document.getElementById('hamburgerBtn').addEventListener('click', function(){
    document.getElementById('mainNav')   && document.getElementById('mainNav').classList.toggle('open');
    document.getElementById('navOverlay')&& document.getElementById('navOverlay').classList.toggle('active');
  });
  document.getElementById('navOverlay') && document.getElementById('navOverlay').addEventListener('click', function(){
    document.getElementById('mainNav')    && document.getElementById('mainNav').classList.remove('open');
    document.getElementById('shopFilters')&& document.getElementById('shopFilters').classList.remove('open');
    document.getElementById('navOverlay') && document.getElementById('navOverlay').classList.remove('active');
  });
  var searchToggle = document.querySelector('.search-toggle');
  var searchBar    = document.getElementById('searchBar');
  searchToggle && searchToggle.addEventListener('click', function(){ searchBar && searchBar.classList.toggle('open'); });
  document.getElementById('searchClose') && document.getElementById('searchClose').addEventListener('click', function(){ searchBar && searchBar.classList.remove('open'); });
  document.getElementById('searchInput') && document.getElementById('searchInput').addEventListener('keydown', function(e){
    if (e.key === 'Enter') { activeFilters.query = e.target.value.trim(); loadProducts(); searchBar && searchBar.classList.remove('open'); }
  });

  // ── Leer URL params ───────────────────────────────────
  var urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('cat')) activeFilters.category = urlParams.get('cat');
  if (urlParams.get('q'))   activeFilters.query    = urlParams.get('q');

  // ── Arrancar ──────────────────────────────────────────
  loadCategoriesAndProducts();

  async function loadCategoriesAndProducts() {
    // Cargar categorías
    try {
      var cats = await window.DB.getCategories();
      var filterCatEl = document.getElementById('filterCategories');
      if (filterCatEl && cats && cats.length) {
        var html = '<label class="filter-label"><input type="radio" name="cat" value="' + (activeFilters.category ? '' : '') + '" ' + (!activeFilters.category ? 'checked' : '') + '> Todas</label>';
        cats.forEach(function(cat){
          html += '<label class="filter-label"><input type="radio" name="cat" value="' + cat.slug + '" ' + (activeFilters.category === cat.slug ? 'checked' : '') + '> ' + (cat.emoji||'') + ' ' + cat.name + '</label>';
        });
        filterCatEl.innerHTML = html;

        // Eventos de categoría
        filterCatEl.addEventListener('change', function(e){
          if (e.target.name === 'cat') activeFilters.category = e.target.value;
        });
      }
    } catch(e) {
      console.warn('Error cargando categorías:', e);
    }

    // Cargar productos
    await loadProducts();
  }

  async function loadProducts() {
    var grid = document.getElementById('productsGrid');
    if (!grid) return;

    // Mostrar skeleton
    var skeletons = '';
    for (var i=0; i<6; i++) skeletons += '<div class="product-skeleton"></div>';
    grid.innerHTML = skeletons;

    try {
      var opts = { sort: activeFilters.sort };
      if (activeFilters.category) opts.categorySlug = activeFilters.category;
      if (activeFilters.size)     opts.size         = activeFilters.size;
      if (activeFilters.minPrice) opts.minPrice     = Number(activeFilters.minPrice);
      if (activeFilters.maxPrice) opts.maxPrice     = Number(activeFilters.maxPrice);
      if (activeFilters.inStock)  opts.inStock      = true;

      var result;
      if (activeFilters.query) {
        result = await window.DB.searchProducts(activeFilters.query);
      } else {
        result = await window.DB.getProducts(opts);
      }

      // Aceptar tanto { data: [...] } como array directo
      var data = Array.isArray(result) ? result : (result && result.data ? result.data : []);
      allProducts = data || [];

      // Filtro local por búsqueda
      if (activeFilters.query) {
        var q = activeFilters.query.toLowerCase();
        allProducts = allProducts.filter(function(p){
          return p.name.toLowerCase().indexOf(q) !== -1 ||
                 (p.description||'').toLowerCase().indexOf(q) !== -1;
        });
      }
    } catch(e) {
      console.error('Error cargando productos:', e);
      allProducts = [];
    }

    filtered = allProducts;
    page     = 1;
    renderProducts();
  }

  function renderProducts() {
    var grid     = document.getElementById('productsGrid');
    var countEl  = document.getElementById('resultsCount');
    var noRes    = document.getElementById('noResults');
    var loadMore = document.getElementById('loadMoreWrap');
    if (!grid) return;

    var pageItems = filtered.slice(0, page * perPage);

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (noRes)    noRes.style.display    = 'flex';
      if (loadMore) loadMore.style.display = 'none';
      if (countEl)  countEl.textContent    = '0 productos encontrados';
      return;
    }

    if (noRes)   noRes.style.display   = 'none';
    if (countEl) countEl.textContent   = filtered.length + ' producto' + (filtered.length !== 1 ? 's' : '');

    grid.innerHTML = pageItems.map(function(p){ return window.createProductCard(p); }).join('');

    // Animación reveal
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.05 });
    grid.querySelectorAll('.reveal').forEach(function(el){ observer.observe(el); });

    if (loadMore) loadMore.style.display = (page * perPage < filtered.length) ? 'block' : 'none';
  }

  // ── Eventos filtros ───────────────────────────────────

  document.getElementById('filterSizes') && document.getElementById('filterSizes').addEventListener('click', function(e){
    var btn = e.target.closest('.size-chip');
    if (!btn) return;
    document.querySelectorAll('.size-chip').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    activeFilters.size = btn.dataset.size || '';
  });

  document.getElementById('minPrice')   && document.getElementById('minPrice').addEventListener('change',   function(e){ activeFilters.minPrice = e.target.value; });
  document.getElementById('maxPrice')   && document.getElementById('maxPrice').addEventListener('change',   function(e){ activeFilters.maxPrice = e.target.value; });
  document.getElementById('inStockOnly')&& document.getElementById('inStockOnly').addEventListener('change',function(e){ activeFilters.inStock  = e.target.checked; });

  document.getElementById('applyFilters') && document.getElementById('applyFilters').addEventListener('click', function(){
    loadProducts();
    document.getElementById('shopFilters') && document.getElementById('shopFilters').classList.remove('open');
  });

  document.getElementById('sortSelect') && document.getElementById('sortSelect').addEventListener('change', function(e){
    activeFilters.sort = e.target.value;
    loadProducts();
  });

  document.getElementById('loadMoreBtn') && document.getElementById('loadMoreBtn').addEventListener('click', function(){
    page++;
    renderProducts();
  });

  document.getElementById('filterMobileBtn') && document.getElementById('filterMobileBtn').addEventListener('click', function(){
    document.getElementById('shopFilters') && document.getElementById('shopFilters').classList.toggle('open');
    document.getElementById('navOverlay')  && document.getElementById('navOverlay').classList.toggle('active');
  });

  // Limpiar filtros
  ['clearFilters','clearFilters2'].forEach(function(id){
    var btn = document.getElementById(id);
    btn && btn.addEventListener('click', function(){
      activeFilters = { category:'', size:'', minPrice:'', maxPrice:'', inStock:false, sort:'newest', query:'' };
      var firstCat = document.querySelector('[name="cat"][value=""]');
      if (firstCat) firstCat.checked = true;
      var firstSize = document.querySelector('.size-chip');
      if (firstSize) { document.querySelectorAll('.size-chip').forEach(function(b){ b.classList.remove('active'); }); firstSize.classList.add('active'); }
      var minEl = document.getElementById('minPrice');   if (minEl) minEl.value = '';
      var maxEl = document.getElementById('maxPrice');   if (maxEl) maxEl.value = '';
      var stEl  = document.getElementById('inStockOnly');if (stEl)  stEl.checked = false;
      loadProducts();
    });
  });

});
