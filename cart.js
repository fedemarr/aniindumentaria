/**
 * ANI INDUMENTARIA — CART.JS
 * Carrito de compras
 */

var Cart = (function() {
  var STORAGE_KEY = 'ani_cart';
  var items       = [];
  var shippingCost = null;

  // ── Persistencia ──────────────────────────
  function load() {
    try {
      items = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch(e) { items = []; }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  // ── Totales ───────────────────────────────
  function getSubtotal() {
    return items.reduce(function(sum, i) { return sum + i.price * i.qty; }, 0);
  }

  function getTotal() {
    return getSubtotal() + (shippingCost || 0);
  }

  function getCount() {
    return items.reduce(function(sum, i) { return sum + i.qty; }, 0);
  }

  // ── Agregar ───────────────────────────────
  function add(product, qty) {
    qty = qty || 1;
    var key      = product.id + '_' + (product.selectedSize || '');
    var existing = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].key === key) { existing = items[i]; break; }
    }

    if (existing) {
      existing.qty += qty;
    } else {
      var img = null;
      if (product.images && product.images.length) {
        for (var j = 0; j < product.images.length; j++) {
          if (product.images[j]) { img = product.images[j]; break; }
        }
      }
      items.push({
        key:          key,
        id:           product.id,
        name:         product.name,
        price:        product.price,
        image:        img,
        selectedSize: product.selectedSize || 'Unico',
        qty:          qty,
        maxStock:     product.stock || 99,
      });
    }
    save();
    render();
    openCart();
    updateCountBadge();
  }

  // ── Actualizar cantidad ───────────────────
  function updateQty(key, delta) {
    var item = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].key === key) { item = items[i]; break; }
    }
    if (!item) return;
    item.qty = Math.max(1, Math.min(item.qty + delta, item.maxStock));
    save();
    render();
  }

  // ── Eliminar ──────────────────────────────
  function remove(key) {
    items = items.filter(function(i) { return i.key !== key; });
    save();
    render();
    updateCountBadge();
  }

  function clear() {
    items        = [];
    shippingCost = null;
    save();
    render();
    updateCountBadge();
  }

  // ── Envío ─────────────────────────────────
  function setShipping(zone) {
    if (!window.CONFIG || !window.CONFIG.shipping || !window.CONFIG.shipping[zone]) {
      shippingCost = null;
      return { text: '', price: null };
    }
    var cfg      = window.CONFIG.shipping[zone];
    shippingCost = cfg.price || 0;
    updateTotalsUI();
    return cfg;
  }

  // ── Renderizar ────────────────────────────
  function render() {
    var container = document.getElementById('cartItems');
    var emptyEl   = document.getElementById('cartEmpty');
    var footerEl  = document.getElementById('cartFooter');
    if (!container) return;

    if (items.length === 0) {
      if (emptyEl)  emptyEl.style.display  = 'flex';
      if (footerEl) footerEl.style.display = 'none';
      container.innerHTML = '';
      if (emptyEl) container.appendChild(emptyEl);
      updateCountBadge();
      return;
    }

    if (emptyEl)  emptyEl.style.display  = 'none';
    if (footerEl) footerEl.style.display = 'flex';

    var html = items.map(function(item) {
      var imgHtml = item.image
        ? '<img src="' + item.image + '" alt="' + item.name + '" />'
        : '<span>&#128247;</span>';
      return '<div class="cart-item" data-key="' + item.key + '">'
        + '<div class="cart-item-img">' + imgHtml + '</div>'
        + '<div class="cart-item-body">'
          + '<p class="cart-item-name">' + item.name + '</p>'
          + '<p class="cart-item-size">Talle: ' + item.selectedSize + '</p>'
          + '<div class="cart-item-controls">'
            + '<button class="qty-btn" onclick="Cart.updateQty(\'' + item.key + '\',-1)">-</button>'
            + '<span class="qty-num">' + item.qty + '</span>'
            + '<button class="qty-btn" onclick="Cart.updateQty(\'' + item.key + '\',1)">+</button>'
            + '<button class="cart-remove" onclick="Cart.remove(\'' + item.key + '\')" title="Eliminar">x</button>'
          + '</div>'
        + '</div>'
        + '<span class="cart-item-price">' + window.formatPrice(item.price * item.qty) + '</span>'
        + '</div>';
    }).join('');

    container.innerHTML = html + (emptyEl ? emptyEl.outerHTML : '');
    var newEmpty = document.getElementById('cartEmpty');
    if (newEmpty) newEmpty.style.display = 'none';

    updateTotalsUI();
    updateCountBadge();
  }

  function updateTotalsUI() {
    var sub = document.getElementById('cartSubtotal');
    var shi = document.getElementById('cartShipping');
    var tot = document.getElementById('cartTotal');
    if (sub) sub.textContent = window.formatPrice(getSubtotal());
    if (shi) shi.textContent = shippingCost !== null ? window.formatPrice(shippingCost) : '-';
    if (tot) tot.textContent = window.formatPrice(getTotal());
  }

  function updateCountBadge() {
    var count = getCount();
    document.querySelectorAll('#cartCount').forEach(function(el) {
      el.textContent    = count;
      el.style.display  = count === 0 ? 'none' : 'flex';
    });
  }

  // ── Abrir / cerrar ────────────────────────
  function openCart() {
    var sidebar = document.getElementById('cartSidebar');
    var overlay = document.getElementById('cartOverlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    var sidebar = document.getElementById('cartSidebar');
    var overlay = document.getElementById('cartOverlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ── WhatsApp ──────────────────────────────
  function buildWhatsAppMessage(customerName) {
    var lines = [
      'Nuevo pedido - Ani Indumentaria',
      '',
      'Cliente: ' + customerName,
      '',
      'Productos:',
    ];

    items.forEach(function(item) {
      lines.push('- ' + item.name);
      lines.push('  Talle: ' + item.selectedSize + ' | Cantidad: ' + item.qty + ' | Precio: ' + window.formatPrice(item.price * item.qty));
    });

    lines.push('');
    lines.push('Subtotal: ' + window.formatPrice(getSubtotal()));

    var zoneEl = document.getElementById('shippingZone');
    if (zoneEl && zoneEl.value && window.CONFIG && window.CONFIG.shipping && window.CONFIG.shipping[zoneEl.value]) {
      var sc = window.CONFIG.shipping[zoneEl.value];
      lines.push('Envio (' + sc.label + '): ' + (sc.price ? window.formatPrice(sc.price) : 'A coordinar'));
    }

    lines.push('Total: ' + window.formatPrice(getTotal()));
    lines.push('');
    lines.push('Por favor confirmar disponibilidad y datos de entrega.');

    return lines.join('\n');
  }

  function sendToWhatsApp(customerName) {
    var msg = buildWhatsAppMessage(customerName);
    var num = (window.CONFIG && window.CONFIG.whatsappNumber) || '5491100000000';
    var url = 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');

    // Registrar pedido en Supabase
    window.DB.createOrder({
      customer_name: customerName,
      items:         items,
      subtotal:      getSubtotal(),
      shipping:      shippingCost,
      total:         getTotal(),
      status:        'pending',
    });

    clear();
    closeCart();
  }

  // ── Inicializar eventos ───────────────────
  function initEvents() {
    // Abrir carrito
    document.querySelectorAll('#cartBtn').forEach(function(btn) {
      btn.addEventListener('click', openCart);
    });

    // Cerrar
    var closeBtn = document.getElementById('cartClose');
    var overlay  = document.getElementById('cartOverlay');
    if (closeBtn) closeBtn.addEventListener('click', closeCart);
    if (overlay)  overlay.addEventListener('click', closeCart);

    // Envío
    var shippingZone = document.getElementById('shippingZone');
    if (shippingZone) {
      shippingZone.addEventListener('change', function(e) {
        var val = e.target.value;
        var el  = document.getElementById('shippingResult');
        if (!val) {
          shippingCost = null;
          updateTotalsUI();
          if (el) el.textContent = '';
          return;
        }
        var cfg = setShipping(val);
        if (el) el.textContent = cfg.text || '';
      });
    }

    // Checkout
    var checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', function() {
        if (items.length === 0) return;
        var modal = document.getElementById('checkoutModal');
        if (modal) modal.style.display = 'flex';
      });
    }

    var modalClose = document.getElementById('modalClose');
    if (modalClose) {
      modalClose.addEventListener('click', function() {
        var modal = document.getElementById('checkoutModal');
        if (modal) modal.style.display = 'none';
      });
    }

    var checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
      checkoutModal.addEventListener('click', function(e) {
        if (e.target === checkoutModal) checkoutModal.style.display = 'none';
      });
    }

    var sendWA = document.getElementById('sendWhatsApp');
    if (sendWA) {
      sendWA.addEventListener('click', function() {
        var nameEl = document.getElementById('customerName');
        var name   = nameEl ? nameEl.value.trim() : '';
        if (!name) {
          if (nameEl) {
            nameEl.focus();
            nameEl.style.borderColor = '#e05';
            setTimeout(function() { nameEl.style.borderColor = ''; }, 1500);
          }
          return;
        }
        sendToWhatsApp(name);
        var modal = document.getElementById('checkoutModal');
        if (modal) modal.style.display = 'none';
      });
    }
  }

  // ── Init ──────────────────────────────────
  function init() {
    load();
    render();
    initEvents();
  }

  return {
    init:        init,
    add:         add,
    remove:      remove,
    updateQty:   updateQty,
    clear:       clear,
    openCart:    openCart,
    closeCart:   closeCart,
    sendToWhatsApp: sendToWhatsApp,
    getItems:    function() { return items; },
    getCount:    getCount,
    getSubtotal: getSubtotal,
    getTotal:    getTotal,
  };
})();

window.Cart = Cart;

// Toast
function showToast(message, type) {
  var container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  var toast = document.createElement('div');
  toast.className = 'toast ' + (type || 'success');
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(function() { toast.remove(); }, 3200);
}
window.showToast = showToast;

// Auto-inicializar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() { Cart.init(); });
} else {
  Cart.init();
}
