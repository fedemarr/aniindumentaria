/**
 * ANI INDUMENTARIA — PRODUCTO.JS
 * Página de detalle de producto
 */

document.addEventListener('DOMContentLoaded', function() {

  // ── Header ────────────────────────────────
  var header = document.getElementById('header');
  window.addEventListener('scroll', function() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  var hamburger  = document.getElementById('hamburgerBtn');
  var mainNav    = document.getElementById('mainNav');
  var navOverlay = document.getElementById('navOverlay');

  if (hamburger) hamburger.addEventListener('click', function() {
    if (mainNav)    mainNav.classList.toggle('open');
    if (navOverlay) navOverlay.classList.toggle('active');
  });
  if (navOverlay) navOverlay.addEventListener('click', function() {
    if (mainNav)    mainNav.classList.remove('open');
    if (navOverlay) navOverlay.classList.remove('active');
  });

  // ── Obtener ID del producto desde la URL ──
  var urlParams   = new URLSearchParams(window.location.search);
  var productId   = urlParams.get('id');

  if (!productId) {
    window.location.href = 'tienda.html';
    return;
  }

  // ── Estado local ──────────────────────────
  var selectedSize = null;
  var quantity     = 1;
  var productData  = null;
  var images       = [];

  // ── Cargar producto ───────────────────────
  window.DB.getProduct(parseInt(productId)).then(function(result) {
    var product = result.data || result;

    if (!product || !product.id) {
      var det = document.getElementById('productDetail');
      if (det) det.innerHTML =
        '<div class="container" style="text-align:center;padding:5rem 0">'
        + '<span style="font-size:3rem">😔</span>'
        + '<h2 style="margin:1rem 0">Producto no encontrado</h2>'
        + '<a href="tienda.html" class="btn btn-primary">Ver todos los productos</a>'
        + '</div>';
      return;
    }

    productData = product;
    images      = (product.images || []).filter(Boolean);

    // Título y breadcrumb
    document.title = product.name + ' | Ani Indumentaria';
    var bc = document.getElementById('breadcrumbName');
    if (bc) bc.textContent = product.name;

    // Renderizar
    renderProduct(product);

    // Productos relacionados
    var catSlug = product.category ? product.category.slug : null;
    if (catSlug) {
      window.DB.getProducts({ categorySlug: catSlug, limit: 5, sort: 'newest' }).then(function(res) {
        var related = (res.data || res || []).filter(function(p) {
          return String(p.id) !== String(product.id);
        }).slice(0, 4);
        if (related.length) {
          var sec  = document.getElementById('relatedSection');
          var grid = document.getElementById('relatedGrid');
          if (sec)  sec.style.display  = 'block';
          if (grid) grid.innerHTML = related.map(function(p) {
            return window.createProductCard(p);
          }).join('');
        }
      }).catch(function() {});
    }

  }).catch(function(e) {
    console.error('Error cargando producto:', e);
  });

  // ── Renderizar producto ───────────────────
  function renderProduct(p) {
    var grid = document.getElementById('productDetailGrid');
    if (!grid) return;

    var hasImages   = images.length > 0;
    var hasDiscount = p.original_price && p.original_price > p.price;
    var isOut       = !p.available || p.stock === 0;
    var isLow       = p.stock > 0 && p.stock <= 3;
    var catName     = p.category ? p.category.name : '';
    var colors      = Array.isArray(p.colors) ? p.colors.join(', ') : (p.colors || '');

    // Galería
    var galleryHtml = '<div class="pd-gallery">';
    galleryHtml += '<div class="pd-main-img" id="mainImgWrap">';
    if (hasImages) {
      galleryHtml += '<img id="mainImg" src="' + images[0] + '" alt="' + p.name + '" />';
    } else {
      galleryHtml += '<div class="product-img-placeholder" style="height:100%;aspect-ratio:3/4"><span>👗</span><p>' + p.name + '</p></div>';
    }
    galleryHtml += '</div>';

    if (hasImages && images.length > 1) {
      galleryHtml += '<div class="pd-thumbs" id="pdThumbs">';
      images.forEach(function(img, i) {
        galleryHtml += '<div class="pd-thumb ' + (i === 0 ? 'active' : '') + '" data-index="' + i + '">'
          + '<img src="' + img + '" alt="' + p.name + ' ' + (i+1) + '" /></div>';
      });
      galleryHtml += '</div>';
    }
    galleryHtml += '</div>';

    // Info
    var infoHtml = '<div class="pd-info">';
    infoHtml += '<p class="pd-category">' + catName + '</p>';
    infoHtml += '<h1 class="pd-name">' + p.name + '</h1>';

    // Precio
    infoHtml += '<div class="pd-price">';
    infoHtml += '<span class="pd-price-current">' + window.formatPrice(p.price) + '</span>';
    if (hasDiscount) {
      infoHtml += '<span class="pd-price-original">' + window.formatPrice(p.original_price) + '</span>';
      infoHtml += '<span class="pd-price-badge">-' + Math.round((1 - p.price/p.original_price)*100) + '%</span>';
    }
    infoHtml += '</div>';

    // Stock
    if (isOut) {
      infoHtml += '<div class="pd-stock out">Sin stock disponible</div>';
    } else if (isLow) {
      infoHtml += '<div class="pd-stock low">Ultimas ' + p.stock + ' unidades</div>';
    } else {
      infoHtml += '<div class="pd-stock in">En stock (' + p.stock + ' disponibles)</div>';
    }

    // Talles
    if (p.sizes && p.sizes.length) {
      infoHtml += '<div class="pd-sizes-section">';
      infoHtml += '<span class="pd-label">Talle</span>';
      infoHtml += '<div class="pd-sizes" id="pdSizes">';
      p.sizes.forEach(function(s) {
        infoHtml += '<button class="pd-size-btn" data-size="' + s + '">' + s + '</button>';
      });
      infoHtml += '</div>';
      infoHtml += '<p class="pd-size-error" id="sizeError" style="color:#e05;font-size:.8rem;display:none;margin-top:4px">Por favor selecciona un talle</p>';
      infoHtml += '</div>';
    }

    // Colores
    if (colors) {
      infoHtml += '<div style="margin-bottom:1.5rem">';
      infoHtml += '<span class="pd-label">Color</span>';
      infoHtml += '<p style="font-size:.9rem;color:var(--color-text-muted)">' + colors + '</p>';
      infoHtml += '</div>';
    }

    // Cantidad
    infoHtml += '<div class="pd-quantity">';
    infoHtml += '<span class="pd-label">Cantidad</span>';
    infoHtml += '<div class="pd-qty-control">';
    infoHtml += '<button class="pd-qty-btn" id="qtyMinus">-</button>';
    infoHtml += '<span class="pd-qty-num" id="qtyDisplay">1</span>';
    infoHtml += '<button class="pd-qty-btn" id="qtyPlus">+</button>';
    infoHtml += '</div></div>';

    // Botones
    infoHtml += '<div class="pd-actions">';
    if (!isOut) {
      infoHtml += '<button class="btn btn-primary" id="addToCartBtn">';
      infoHtml += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="18"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>';
      infoHtml += 'Agregar al carrito</button>';
    }
    var waMsg = encodeURIComponent('Hola! Me interesa este producto: ' + p.name + ' — ' + window.location.href);
    var waNum = (window.CONFIG && window.CONFIG.whatsappNumber) || '5491100000000';
    infoHtml += '<a href="https://wa.me/' + waNum + '?text=' + waMsg + '" target="_blank" class="btn btn-whatsapp">';
    infoHtml += '<svg viewBox="0 0 24 24" fill="currentColor" width="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
    infoHtml += 'Consultar por WhatsApp</a>';
    infoHtml += '</div>';

    // Descripción
    if (p.description) {
      infoHtml += '<div class="pd-description"><span class="pd-label">Descripcion</span><p>' + p.description + '</p></div>';
    }

    // Medidas
    if (p.measures) {
      infoHtml += '<div class="pd-measures"><h4>Medidas</h4><p>' + p.measures + '</p></div>';
    }

    infoHtml += '</div>'; // cierre pd-info

    grid.innerHTML = galleryHtml + infoHtml;

    // ── Eventos (después de renderizar) ──────
    initEvents(p);
  }

  // ── Eventos ───────────────────────────────
  function initEvents(p) {

    // Thumbs galería
    var thumbsEl = document.getElementById('pdThumbs');
    if (thumbsEl) {
      thumbsEl.addEventListener('click', function(e) {
        var thumb = e.target.closest('.pd-thumb');
        if (!thumb) return;
        var idx     = parseInt(thumb.dataset.index);
        var mainImg = document.getElementById('mainImg');
        if (mainImg) mainImg.src = images[idx];
        document.querySelectorAll('.pd-thumb').forEach(function(t) { t.classList.remove('active'); });
        thumb.classList.add('active');
      });
    }

    // Selector de talles
    var sizesEl = document.getElementById('pdSizes');
    if (sizesEl) {
      sizesEl.addEventListener('click', function(e) {
        var btn = e.target.closest('.pd-size-btn');
        if (!btn) return;
        document.querySelectorAll('.pd-size-btn').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        selectedSize = btn.dataset.size;
        var errEl = document.getElementById('sizeError');
        if (errEl) errEl.style.display = 'none';
      });
    }

    // Cantidad
    var qtyMinus   = document.getElementById('qtyMinus');
    var qtyPlus    = document.getElementById('qtyPlus');
    var qtyDisplay = document.getElementById('qtyDisplay');

    if (qtyMinus) qtyMinus.addEventListener('click', function() {
      if (quantity > 1) {
        quantity--;
        if (qtyDisplay) qtyDisplay.textContent = quantity;
      }
    });

    if (qtyPlus) qtyPlus.addEventListener('click', function() {
      if (quantity < (p.stock || 99)) {
        quantity++;
        if (qtyDisplay) qtyDisplay.textContent = quantity;
      }
    });

    // Agregar al carrito
    var addBtn = document.getElementById('addToCartBtn');
    if (addBtn) {
      addBtn.addEventListener('click', function() {
        // Validar talle si el producto tiene talles
        if (p.sizes && p.sizes.length > 0 && !selectedSize) {
          var errEl = document.getElementById('sizeError');
          if (errEl) errEl.style.display = 'block';
          var sizesEl2 = document.getElementById('pdSizes');
          if (sizesEl2) sizesEl2.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }

        var productToAdd = {
          id:           p.id,
          name:         p.name,
          price:        p.price,
          images:       p.images,
          sizes:        p.sizes,
          stock:        p.stock,
          selectedSize: selectedSize || 'Unico',
        };

        window.Cart.add(productToAdd, quantity);

        if (typeof window.showToast === 'function') {
          window.showToast(p.name + ' agregado al carrito', 'success');
        }
      });
    }
  }

});
