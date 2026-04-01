/**
 * ANI INDUMENTARIA — CONFIG.JS
 * ► Editá solo este archivo para configurar la tienda
 *
 * PASOS:
 * 1. Pegá tu URL y KEY de Supabase (sección SUPABASE)
 * 2. Cambiá el número de WhatsApp
 * 3. Guardá el archivo — listo
 *
 * Mientras diga "TU_PROYECTO" la tienda corre en MODO DEMO.
 */

window.CONFIG = {

  // ── SUPABASE ─────────────────────────────────────────
  // Obtenelo en: supabase.com → tu proyecto → Settings → API
  supabaseUrl: 'https://lhcliiqkcmrupvrwvsph.supabase.co',
  supabaseKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxoY2xpaXFrY21ydXB2cnd2c3BoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ0ODIxMTgsImV4cCI6MjA5MDA1ODExOH0.c9CKLCjamZWRttWqtmb1lWGXGHBV3_4nSjga3tR7A0g',

  // ── WHATSAPP ─────────────────────────────────────────
  // Argentina: 549 + código de área + número (sin 0 ni 15)
  // Ejemplo: número 011-5555-1234 → 5491155551234
  whatsappNumber: '5491127056803',

  // ── NEGOCIO ──────────────────────────────────────────
  storeName:     'Ani Indumentaria',
  storeSlogan:   'Boutique Online',
  storeEmail:    'hola@aniindumentaria.com',
  instagramUser: 'ani.indumentaria',
  instagramUrl:  'https://instagram.com/ani.indumentaria',

  // ── ENVÍOS ───────────────────────────────────────────
  shipping: {
    norte: {
      label: 'Zona Norte GBA',
      price: 3000,
      text:  'Envío a Zona Norte: $3.000',
    },
    otro: {
      label: 'Resto del país',
      price: null,
      text:  'Envío a coordinar (te contactamos por WhatsApp)',
    },
  },

  // ── TIENDA ───────────────────────────────────────────
  productsPerPage: 12,
};
