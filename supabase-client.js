/**
 * ANI INDUMENTARIA — SUPABASE-CLIENT.JS
 * Capa de datos. Funciona en modo DEMO sin Supabase.
 */

(function () {

  // ── Imágenes demo (Unsplash, libres) ──────────────────
  var DEMO_IMG = {
    vestido1:  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
    vestido2:  'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
    blusa1:    'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80',
    blusa2:    'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&q=80',
    pantalon1: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4e23?w=600&q=80',
    pantalon2: 'https://images.unsplash.com/photo-1609803384069-19f3e5a70ef2?w=600&q=80',
    conjunto:  'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=80',
    bolso:     'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
  };

  var DEMO_CATEGORIES = [
    { id: 1, name: 'Vestidos',   slug: 'vestidos',   emoji: '👗' },
    { id: 2, name: 'Blusas',     slug: 'blusas',     emoji: '👚' },
    { id: 3, name: 'Pantalones', slug: 'pantalones', emoji: '👖' },
    { id: 4, name: 'Accesorios', slug: 'accesorios', emoji: '👜' },
  ];

  var DEMO_PRODUCTS = [
    { id:1, name:'Vestido Midi Lino Beige',    category_id:1, category:{id:1,name:'Vestidos',slug:'vestidos'},     price:28500, original_price:35000, description:'Vestido midi de lino premium. Corte recto, manga corta, cierre invisible en espalda. Fresco y elegante.',          sizes:['XS','S','M','L','XL'],         stock:8,  available:true,  featured:true,  is_new:true,  images:[DEMO_IMG.vestido1],  measures:'Largo: 110cm | Busto (M): 90cm | Cintura (M): 76cm', colors:['Beige'],          created_at:'2024-11-10T10:00:00Z' },
    { id:2, name:'Blusa Satin Toffee',          category_id:2, category:{id:2,name:'Blusas',slug:'blusas'},         price:18900, original_price:null,  description:'Blusa satinada de caída perfecta. Escote en V, mangas largas con puño.',                                          sizes:['S','M','L','XL'],               stock:5,  available:true,  featured:true,  is_new:false, images:[DEMO_IMG.blusa1],    measures:'Largo: 65cm | Busto (M): 92cm',                      colors:['Toffee','Crema'], created_at:'2024-10-20T10:00:00Z' },
    { id:3, name:'Pantalón Wide Leg Cream',     category_id:3, category:{id:3,name:'Pantalones',slug:'pantalones'}, price:22000, original_price:27000, description:'Wide leg de tela fluida, cintura alta con elástico. Cómodo y muy versátil.',                                      sizes:['XS','S','M','L','XL','XXL'],   stock:12, available:true,  featured:true,  is_new:false, images:[DEMO_IMG.pantalon1], measures:'Largo: 100cm | Tiro: 30cm | Cintura (M): 72cm',       colors:['Crema','Negro'],  created_at:'2024-10-15T10:00:00Z' },
    { id:4, name:'Vestido Camisero Nude',        category_id:1, category:{id:1,name:'Vestidos',slug:'vestidos'},     price:31000, original_price:null,  description:'Camisero midi, cuello camisa, botonera al frente, cinturón del mismo material.',                                  sizes:['XS','S','M','L'],               stock:3,  available:true,  featured:false, is_new:true,  images:[DEMO_IMG.vestido2],  measures:'Largo: 105cm | Busto (M): 94cm',                     colors:['Nude'],           created_at:'2024-11-05T10:00:00Z' },
    { id:5, name:'Blusa Off-Shoulder Rosa',      category_id:2, category:{id:2,name:'Blusas',slug:'blusas'},         price:15500, original_price:null,  description:'Off-shoulder con elástico en escote. Liviana y romántica.',                                                      sizes:['S','M','L','XL'],               stock:0,  available:false, featured:false, is_new:false, images:[DEMO_IMG.blusa2],    measures:'Largo: 55cm',                                        colors:['Rosa'],           created_at:'2024-09-10T10:00:00Z' },
    { id:6, name:'Pantalón Palazzo Negro',       category_id:3, category:{id:3,name:'Pantalones',slug:'pantalones'}, price:24500, original_price:null,  description:'Palazzo negro de tela fluida. Cintura alta, amplio vuelo. Infaltable.',                                          sizes:['XS','S','M','L','XL','XXL'],   stock:9,  available:true,  featured:true,  is_new:false, images:[DEMO_IMG.pantalon2], measures:'Largo: 100cm | Tiro: 28cm',                           colors:['Negro'],          created_at:'2024-10-01T10:00:00Z' },
    { id:7, name:'Set Top + Short Lino',         category_id:1, category:{id:1,name:'Vestidos',slug:'vestidos'},     price:26000, original_price:32000, description:'Set coordinado de top y short en lino. Perfecto para la playa o un paseo casual.',                              sizes:['XS','S','M','L'],               stock:6,  available:true,  featured:true,  is_new:true,  images:[DEMO_IMG.conjunto],  measures:'Top: 42cm | Short tiro: 24cm',                       colors:['Blanco','Beige'], created_at:'2024-11-08T10:00:00Z' },
    { id:8, name:'Bolso Canasto Natural',        category_id:4, category:{id:4,name:'Accesorios',slug:'accesorios'}, price:12000, original_price:null,  description:'Bolso canasto tejido a mano. Asa de madera y cuero. Tamaño mediano.',                                           sizes:['Único'],                        stock:4,  available:true,  featured:false, is_new:false, images:[DEMO_IMG.bolso],     measures:'35x30x12cm',                                         colors:['Natural'],        created_at:'2024-09-20T10:00:00Z' },
  ];

  var DEMO_ORDERS = [
    { id:'demo-001', customer_name:'Laura Gómez',    items:[{name:'Vestido Midi Lino Beige',size:'M',quantity:1,price:28500,image:DEMO_IMG.vestido1}],                                                                                      subtotal:28500, shipping:3000, total:31500, status:'delivered', created_at:'2024-11-12T14:30:00Z' },
    { id:'demo-002', customer_name:'Sofía Martínez', items:[{name:'Blusa Satin Toffee',size:'S',quantity:1,price:18900,image:DEMO_IMG.blusa1},{name:'Pantalón Palazzo Negro',size:'S',quantity:1,price:24500,image:DEMO_IMG.pantalon2}],    subtotal:43400, shipping:0,    total:43400, status:'shipped',   created_at:'2024-11-13T10:00:00Z' },
    { id:'demo-003', customer_name:'Valentina Ruiz', items:[{name:'Set Top + Short Lino',size:'L',quantity:1,price:26000,image:DEMO_IMG.conjunto}],                                                                                         subtotal:26000, shipping:3000, total:29000, status:'confirmed', created_at:'2024-11-14T09:15:00Z' },
    { id:'demo-004', customer_name:'Camila Torres',  items:[{name:'Bolso Canasto Natural',size:'Único',quantity:2,price:12000,image:DEMO_IMG.bolso}],                                                                                       subtotal:24000, shipping:0,    total:24000, status:'pending',   created_at:'2024-11-14T16:45:00Z' },
    { id:'demo-005', customer_name:'Florencia Díaz', items:[{name:'Pantalón Wide Leg Cream',size:'M',quantity:1,price:22000,image:DEMO_IMG.pantalon1}],                                                                                     subtotal:22000, shipping:3000, total:25000, status:'pending',   created_at:'2024-11-15T11:20:00Z' },
  ];

  // ── Inicializar Supabase (solo si está configurado Y el CDN cargó) ──
  var _supabase = null;
  var _ready    = false;

  try {
    var cfg = window.CONFIG || {};
    var hasConfig = cfg.supabaseUrl && !cfg.supabaseUrl.includes('TU_PROYECTO');
    var hasCDN    = window.supabase && typeof window.supabase.createClient === 'function';
    if (hasConfig && hasCDN) {
      _supabase = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey);
      _ready    = true;
      console.log('%c✅ Supabase conectado', 'background:#4caf50;color:#fff;padding:2px 6px;border-radius:3px');
    } else {
      console.log('%c📦 Modo DEMO activo', 'background:#c4956a;color:#fff;padding:2px 6px;border-radius:3px');
    }
  } catch (e) {
    console.warn('Supabase init error, usando demo:', e.message);
  }

  // ── Filtro local de productos demo ────────────────────
  function filterDemo(opts) {
    opts = opts || {};
    var p = DEMO_PRODUCTS.slice();
    if (opts.categorySlug) p = p.filter(function(x){ return x.category && x.category.slug === opts.categorySlug; });
    if (opts.size)         p = p.filter(function(x){ return x.sizes.indexOf(opts.size) !== -1; });
    if (opts.minPrice)     p = p.filter(function(x){ return x.price >= opts.minPrice; });
    if (opts.maxPrice)     p = p.filter(function(x){ return x.price <= opts.maxPrice; });
    if (opts.inStock)      p = p.filter(function(x){ return x.stock > 0; });
    if (opts.featured)     p = p.filter(function(x){ return x.featured; });
    if (opts.sort === 'price_asc')  p.sort(function(a,b){ return a.price - b.price; });
    else if (opts.sort === 'price_desc') p.sort(function(a,b){ return b.price - a.price; });
    else p.sort(function(a,b){ return new Date(b.created_at) - new Date(a.created_at); });
    if (opts.limit) p = p.slice(0, opts.limit);
    return p;
  }

  // ── DB — API pública ──────────────────────────────────
  window.DB = {

    getProducts: async function(opts) {
      if (!_ready) return { data: filterDemo(opts || {}), error: null };
      opts = opts || {};
      var q = _supabase.from('products').select('*, category:categories(id,name,slug)').eq('available', true);
      if (opts.categorySlug) {
        var cat = await _supabase.from('categories').select('id').eq('slug', opts.categorySlug).single();
        if (cat.data) q = q.eq('category_id', cat.data.id);
      }
      if (opts.inStock)  q = q.gt('stock', 0);
      if (opts.minPrice) q = q.gte('price', opts.minPrice);
      if (opts.maxPrice) q = q.lte('price', opts.maxPrice);
      if (opts.featured) q = q.eq('featured', true);
      if (opts.sort === 'price_asc')  q = q.order('price', {ascending:true});
      else if (opts.sort === 'price_desc') q = q.order('price', {ascending:false});
      else q = q.order('created_at', {ascending:false});
      if (opts.limit) q = q.limit(opts.limit);
      var res = await q;
      return { data: res.data || [], error: res.error };
    },

    getProduct: async function(id) {
      if (!_ready) {
        var p = DEMO_PRODUCTS.filter(function(x){ return x.id === parseInt(id); })[0] || null;
        return { data: p, error: p ? null : 'Not found' };
      }
      var res = await _supabase.from('products').select('*, category:categories(id,name,slug)').eq('id', id).single();
      return { data: res.data, error: res.error };
    },

    searchProducts: async function(term) {
      var t = (term || '').toLowerCase();
      if (!_ready) {
        return { data: DEMO_PRODUCTS.filter(function(p){
          return p.name.toLowerCase().indexOf(t) !== -1 ||
                 (p.description||'').toLowerCase().indexOf(t) !== -1 ||
                 (p.category&&p.category.name||'').toLowerCase().indexOf(t) !== -1;
        }), error: null };
      }
      var res = await _supabase.from('products').select('*, category:categories(id,name,slug)').ilike('name','%'+term+'%').eq('available',true).limit(20);
      return { data: res.data || [], error: res.error };
    },

    // Devuelve array directo (sin wrapper)
    getCategories: async function() {
      if (!_ready) return DEMO_CATEGORIES.slice();
      var res = await _supabase.from('categories').select('*').order('name');
      return res.data || [];
    },

    createOrder: async function(orderData) {
      if (!_ready) { console.log('Demo order:', orderData); return { data: { id: 'demo-'+Date.now() }, error: null }; }
      var res = await _supabase.from('orders').insert([orderData]).select().single();
      return { data: res.data, error: res.error };
    },

    // Devuelve array directo
    getOrders: async function() {
      if (!_ready) return DEMO_ORDERS.slice();
      var res = await _supabase.from('orders').select('*').order('created_at',{ascending:false}).limit(100);
      return res.data || [];
    },

    decrementStock: async function(productId, qty) {
      if (!_ready) return { error: null };
      return await _supabase.rpc('decrement_stock', { product_id: productId, qty: qty });
    },

    createProduct: async function(data) {
      if (!_ready) {
        var p = Object.assign({ id: Date.now(), created_at: new Date().toISOString() }, data);
        DEMO_PRODUCTS.unshift(p);
        return { data: p, error: null };
      }
      var res = await _supabase.from('products').insert([data]).select().single();
      return { data: res.data, error: res.error };
    },

    updateProduct: async function(id, data) {
      if (!_ready) {
        for (var i=0; i<DEMO_PRODUCTS.length; i++) {
          if (DEMO_PRODUCTS[i].id == id) { Object.assign(DEMO_PRODUCTS[i], data); return { data: DEMO_PRODUCTS[i], error: null }; }
        }
        return { data: null, error: 'Not found' };
      }
      var res = await _supabase.from('products').update(data).eq('id',id).select().single();
      return { data: res.data, error: res.error };
    },

    deleteProduct: async function(id) {
      if (!_ready) {
        for (var i=0; i<DEMO_PRODUCTS.length; i++) {
          if (DEMO_PRODUCTS[i].id == id) { DEMO_PRODUCTS.splice(i,1); break; }
        }
        return { error: null };
      }
      return await _supabase.from('products').delete().eq('id',id);
    },

    getDashboardStats: async function() {
      if (!_ready) {
        var rev = DEMO_ORDERS.filter(function(o){ return o.status !== 'cancelled'; }).reduce(function(s,o){ return s+o.total; }, 0);
        return {
          totalProducts:    DEMO_PRODUCTS.length,
          activeProducts:   DEMO_PRODUCTS.filter(function(p){ return p.available; }).length,
          totalOrders:      DEMO_ORDERS.length,
          pendingOrders:    DEMO_ORDERS.filter(function(o){ return o.status==='pending'; }).length,
          totalRevenue:     rev,
          monthlyRevenue:   rev,
          lowStockProducts: DEMO_PRODUCTS.filter(function(p){ return p.stock > 0 && p.stock <= 5; }),
          outOfStock:       DEMO_PRODUCTS.filter(function(p){ return p.stock === 0; }),
          recentOrders:     DEMO_ORDERS.slice(0,5),
          topProducts:      DEMO_PRODUCTS.filter(function(p){ return p.featured; }).slice(0,5),
        };
      }
      var ord  = await _supabase.from('orders').select('total,created_at,status,customer_name').order('created_at',{ascending:false});
      var prod = await _supabase.from('products').select('id,name,price,stock,available,featured,total_sold').order('total_sold',{ascending:false});
      var allOrd  = ord.data  || [];
      var allProd = prod.data || [];
      var monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      return {
        totalProducts:    allProd.length,
        activeProducts:   allProd.filter(function(p){ return p.available; }).length,
        totalOrders:      allOrd.length,
        pendingOrders:    allOrd.filter(function(o){ return o.status==='pending'; }).length,
        totalRevenue:     allOrd.filter(function(o){ return o.status!=='cancelled'; }).reduce(function(s,o){ return s+(o.total||0); },0),
        monthlyRevenue:   allOrd.filter(function(o){ return o.status!=='cancelled' && new Date(o.created_at)>=monthStart; }).reduce(function(s,o){ return s+(o.total||0); },0),
        lowStockProducts: allProd.filter(function(p){ return p.stock>0 && p.stock<=5; }),
        outOfStock:       allProd.filter(function(p){ return p.stock===0; }),
        recentOrders:     allOrd.slice(0,5),
        topProducts:      allProd.slice(0,5),
      };
    },

    uploadProductImage: async function(file) {
      if (!_ready) {
        return new Promise(function(resolve){
          var r = new FileReader();
          r.onload = function(e){ resolve(e.target.result); };
          r.readAsDataURL(file);
        });
      }
      var ext  = file.name.split('.').pop();
      var path = 'products/' + Date.now() + '.' + ext;
      var up   = await _supabase.storage.from('product-images').upload(path, file, {upsert:true});
      if (up.error) throw up.error;
      return _supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl;
    },

    signIn: async function(email, password) {
      if (!_ready) {
        if (email === 'admin@aniindumentaria.com' && password === 'admin123') {
          localStorage.setItem('admin_demo','true');
          return { data: { user: { email: email } }, error: null };
        }
        return { data: null, error: { message: 'Credenciales incorrectas' } };
      }
      return await _supabase.auth.signInWithPassword({ email: email, password: password });
    },

    signOut: async function() {
      localStorage.removeItem('admin_demo');
      if (_ready) await _supabase.auth.signOut();
    },

    getSession: async function() {
      if (!_ready) {
        return localStorage.getItem('admin_demo') ? { user: { email: 'admin@aniindumentaria.com' } } : null;
      }
      var res = await _supabase.auth.getSession();
      return (res.data && res.data.session) ? res.data.session : null;
    },
  };

  // ── Helpers globales ─────────────────────────────────

  window.formatPrice = function(n) {
    if (n == null || isNaN(n)) return '$0';
    return '$' + Math.round(n).toLocaleString('es-AR');
  };

  window.createProductCard = function(product) {
    var img         = product.images && product.images.filter(Boolean)[0];
    var hasDiscount = product.original_price && product.original_price > product.price;
    var isOut       = !product.available || product.stock === 0;
    var isLow       = product.stock > 0 && product.stock <= 3;
    var catName     = product.category ? product.category.name : '';
    var sizes       = (product.sizes || []).filter(function(s){ return s !== 'Único'; }).slice(0,5);

    return '<div class="product-card reveal" data-id="'+product.id+'" onclick="goToProduct('+product.id+')">'
      + '<div class="product-img-wrap">'
      + (img ? '<img src="'+img+'" alt="'+product.name+'" loading="lazy" />' : '<div class="product-img-placeholder"><span>👗</span><p>'+product.name+'</p></div>')
      + '<div class="product-badges">'
      + (product.is_new     ? '<span class="badge badge-new">Nuevo</span>'     : '')
      + (hasDiscount        ? '<span class="badge badge-sale">Oferta</span>'   : '')
      + (isOut              ? '<span class="badge badge-out">Sin stock</span>' : '')
      + (isLow && !isOut    ? '<span class="badge badge-low">Últimos!</span>'  : '')
      + '</div>'
      + (!isOut
        ? '<div class="product-actions">'
          + '<button class="btn-cart" onclick="event.stopPropagation();quickAddToCart('+product.id+')">Agregar al carrito</button>'
          + '<button class="btn-cart-icon" onclick="event.stopPropagation();goToProduct('+product.id+')" title="Ver detalle">'
          + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
          + '</button></div>'
        : '')
      + '</div>'
      + '<div class="product-info">'
      + '<p class="product-category">'+catName+'</p>'
      + '<h3 class="product-name">'+product.name+'</h3>'
      + '<div class="product-sizes">'+sizes.map(function(s){ return '<span class="size-dot">'+s+'</span>'; }).join('')+'</div>'
      + '<div class="product-price">'
      + '<span class="price-current">'+window.formatPrice(product.price)+'</span>'
      + (hasDiscount ? '<span class="price-original">'+window.formatPrice(product.original_price)+'</span>' : '')
      + '</div>'
      + '</div></div>';
  };

  window.goToProduct = function(id) {
    window.location.href = 'producto.html?id=' + id;
  };

  window.quickAddToCart = async function(productId) {
    try {
      var res     = await window.DB.getProduct(productId);
      var product = res.data || res;
      if (!product || !product.id) return;
      if (product.sizes && product.sizes.length > 1 && product.sizes.indexOf('Único') === -1) {
        window.goToProduct(productId);
        return;
      }
      var size = (product.sizes && product.sizes[0]) || 'Único';
      window.Cart.add(Object.assign({}, product, { selectedSize: size }));
      if (typeof window.showToast === 'function') window.showToast('✓ ' + product.name + ' agregado', 'success');
    } catch(e) {
      console.error('quickAddToCart error:', e);
    }
  };

})();
