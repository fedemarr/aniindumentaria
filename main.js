/**
 * ANI INDUMENTARIA — MAIN.JS
 */

document.addEventListener('DOMContentLoaded', function() {

  // ── Header scroll ─────────────────────────────────────
  var header = document.getElementById('header');
  window.addEventListener('scroll', function(){ header && header.classList.toggle('scrolled', window.scrollY > 50); }, { passive:true });

  // ── Hamburger ─────────────────────────────────────────
  document.getElementById('hamburgerBtn') && document.getElementById('hamburgerBtn').addEventListener('click', function(){
    document.getElementById('mainNav')    && document.getElementById('mainNav').classList.toggle('open');
    document.getElementById('navOverlay') && document.getElementById('navOverlay').classList.toggle('active');
  });
  document.getElementById('navOverlay') && document.getElementById('navOverlay').addEventListener('click', function(){
    document.getElementById('mainNav')    && document.getElementById('mainNav').classList.remove('open');
    document.getElementById('navOverlay') && document.getElementById('navOverlay').classList.remove('active');
    document.body.style.overflow = '';
  });

  // ── Búsqueda ──────────────────────────────────────────
  var searchToggle = document.querySelector('.search-toggle');
  var searchBar    = document.getElementById('searchBar');
  var searchInput  = document.getElementById('searchInput');
  var searchClose  = document.getElementById('searchClose');
  searchToggle && searchToggle.addEventListener('click', function(){ searchBar && searchBar.classList.toggle('open'); if (searchBar && searchBar.classList.contains('open') && searchInput) searchInput.focus(); });
  searchClose  && searchClose.addEventListener('click',  function(){ searchBar && searchBar.classList.remove('open'); if (searchInput) searchInput.value = ''; });
  searchInput  && searchInput.addEventListener('keydown', function(e){
    if (e.key === 'Enter') { var t = e.target.value.trim(); if (t) window.location.href = 'tienda.html?q=' + encodeURIComponent(t); }
  });

  // ── Reveal on scroll ──────────────────────────────────
  var revealObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });

  function observeAll() {
    document.querySelectorAll('.reveal').forEach(function(el){ revealObserver.observe(el); });
  }

  // ── Cargar categorías ─────────────────────────────────
  var catGrid = document.getElementById('categoriesGrid');
  if (catGrid) {
    window.DB.getCategories().then(function(cats){
      if (!cats || !cats.length) return;
      catGrid.innerHTML = cats.map(function(cat){
        return '<div class="category-card reveal" onclick="window.location.href=\'tienda.html?cat='+cat.slug+'\'">'
          + '<div class="category-img" style="background:linear-gradient(135deg,#f8e8e8,#e8d5d5)">'
          + '<span class="category-emoji">'+(cat.emoji||'👗')+'</span></div>'
          + '<h3>'+cat.name+'</h3></div>';
      }).join('');
      observeAll();
    }).catch(function(e){ console.warn('Categorías:', e); });
  }

  // ── Cargar productos destacados ───────────────────────
  var featuredGrid = document.getElementById('featuredGrid');
  if (featuredGrid) {
    window.DB.getProducts({ featured:true, limit:4, sort:'newest' }).then(function(result){
      var products = Array.isArray(result) ? result : (result && result.data ? result.data : []);
      if (products && products.length) {
        featuredGrid.innerHTML = products.map(function(p){ return window.createProductCard(p); }).join('');
      } else {
        featuredGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#999;padding:2rem">No hay productos destacados aún.</p>';
      }
      observeAll();
    }).catch(function(e){
      console.warn('Destacados:', e);
      featuredGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#999;padding:2rem">Error al cargar productos.</p>';
    });
  }

  // ── Animaciones iniciales ─────────────────────────────
  observeAll();
  document.querySelectorAll('.why-card, .testimonial-card, .value-item').forEach(function(el, i){
    el.style.animationDelay = (i * 0.1) + 's';
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

});
