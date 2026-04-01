# 🌸 Ani Indumentaria — Ecommerce Completo

Tienda online completa para ropa femenina, construida con HTML + CSS + JavaScript + Supabase.

---

## 📁 Estructura de archivos

```
ani-indumentaria/
│
├── index.html          → Home / página principal
├── tienda.html         → Catálogo de productos con filtros
├── producto.html       → Detalle individual de producto
├── nosotras.html       → Quiénes somos
│
├── styles.css          → Estilos globales de la tienda
├── config.js           → ⚙️ CONFIGURACIÓN (editar primero)
├── supabase-client.js  → Capa de datos (Supabase + demo)
├── cart.js             → Lógica del carrito de compras
├── main.js             → Lógica de la home
├── tienda.js           → Lógica del catálogo
├── producto.js         → Lógica del detalle de producto
│
├── database.sql        → SQL para crear tablas en Supabase
│
└── admin/
    ├── index.html      → Login del panel admin
    ├── dashboard.html  → Dashboard con estadísticas
    ├── productos.html  → Gestión de productos (CRUD)
    ├── pedidos.html    → Listado y gestión de pedidos
    ├── categorias.html → Gestión de categorías
    ├── admin.css       → Estilos del panel admin
    └── admin.js        → Lógica compartida del admin
```

---

## ⚡ Inicio rápido (modo demo)

El sitio funciona **sin Supabase** en modo demo con productos de ejemplo.

1. Abrí `index.html` en tu navegador
2. ¡Listo! Podés navegar la tienda completa con datos de prueba
3. Para el admin: abrí `admin/index.html` y usá:
   - Email: `admin@aniindumentaria.com`
   - Password: `admin123`

---

## 🗄️ Conectar con Supabase (producción)

### Paso 1 — Crear proyecto en Supabase

1. Entrá a [supabase.com](https://supabase.com) y creá una cuenta gratuita
2. Creá un nuevo proyecto
3. Anotá tu **Project URL** y **anon public key** (Settings > API)

### Paso 2 — Crear las tablas

1. En tu proyecto Supabase, andá a **SQL Editor**
2. Pegá y ejecutá todo el contenido de `database.sql`
3. Verificá que se crearon las tablas en **Table Editor**

### Paso 3 — Crear usuario administrador

1. En Supabase, andá a **Authentication > Users**
2. Hacé click en **Add User**
3. Ingresá el email y password del admin
4. Guardá bien esas credenciales

### Paso 4 — Configurar el proyecto

Abrí `config.js` y editá estas líneas:

```javascript
const CONFIG = {
  // 📱 WhatsApp del negocio (código de país + número, sin espacios ni +)
  whatsappNumber: '5491100000000',   // ← CAMBIAR

  // 🗄️ Supabase
  supabaseUrl: 'https://TU_PROYECTO.supabase.co',    // ← CAMBIAR
  supabaseKey: 'TU_ANON_PUBLIC_KEY',                  // ← CAMBIAR

  // 🚚 Envíos
  shipping: {
    norte: {
      label: 'Zona Norte GBA',
      price: 3000,                   // ← CAMBIAR precio de envío
    },
    otro: {
      label: 'Otras zonas',
      price: 'coordinar',
    }
  },

  // 🏪 Negocio
  storeName: 'Ani Indumentaria',
  instagram: '@aniindumentaria',    // ← CAMBIAR
};
```

### Paso 5 — Subir imágenes (Storage)

El bucket `product-images` se crea automáticamente con el SQL.

Desde el panel admin (`admin/productos.html`) podés:
- Subir imágenes al crear/editar un producto
- Las imágenes se guardan automáticamente en Supabase Storage

---

## 🌐 Publicar el sitio

### Opción A — Netlify (recomendado, gratis)

1. Creá cuenta en [netlify.com](https://netlify.com)
2. Arrastrá la carpeta `ani-indumentaria` al panel de Netlify
3. Listo, te da una URL pública

### Opción B — Vercel

1. Subí la carpeta a GitHub
2. Importá el repo en [vercel.com](https://vercel.com)
3. Deploy automático

### Opción C — Hosting tradicional (FTP)

1. Subí todos los archivos via FTP a la raíz o subcarpeta de tu hosting
2. Asegurate de que el servidor sirva `index.html` por defecto

---

## 🎨 Personalizar diseño

### Colores (styles.css, línea 1-20)

```css
:root {
  --nude: #c4956a;        /* Color principal dorado */
  --rose: #d4a0a0;        /* Rosa suave acento */
  --cream: #f5ede4;       /* Fondo cálido */
  --black: #1a1614;       /* Negro principal */
}
```

### Tipografías

El sitio usa **Cormorant Garamond** (display) + **Jost** (cuerpo) de Google Fonts.
Para cambiarlas, editá el `@import` en `styles.css` y actualizá `--font-display` y `--font-body`.

### Logo

Actualmente el logo es el texto "Ani" en serif. Para usar un logo imagen:
- Buscá `.logo-text` en `index.html` y reemplazá el texto por `<img src="tu-logo.png" alt="Ani Indumentaria">`

---

## 📦 Agregar productos (desde el admin)

1. Abrí `admin/index.html` y logueate
2. Andá a **Productos > Nuevo producto**
3. Completá todos los campos:
   - Nombre, categoría, precio
   - Talles disponibles (hacé click en cada talle)
   - Stock
   - Imágenes (podés arrastrar y soltar)
   - Marcá "Destacado" para que aparezca en la home

---

## 🔧 Personalizar el mensaje de WhatsApp

En `cart.js`, función `buildWhatsAppMessage()`, podés editar el texto del mensaje que recibe la dueña cuando un cliente confirma el pedido.

---

## 📋 Funcionalidades incluidas

### Tienda
- ✅ Home completa con hero, categorías, destacados, testimonios, footer
- ✅ Catálogo con filtros (categoría, talle, precio, stock)
- ✅ Buscador de productos
- ✅ Página de detalle con galería de imágenes
- ✅ Selector de talles con validación
- ✅ Carrito de compras con localStorage
- ✅ Cálculo de envío por zona
- ✅ Checkout por WhatsApp con mensaje pre-armado
- ✅ Página "Quiénes somos"
- ✅ Diseño responsive (mobile, tablet, desktop)
- ✅ Animaciones suaves

### Panel Admin
- ✅ Login seguro con Supabase Auth
- ✅ Dashboard con estadísticas (ventas, stock, pedidos)
- ✅ CRUD completo de productos
- ✅ Upload de imágenes a Supabase Storage
- ✅ Selector visual de talles
- ✅ Tags de colores
- ✅ Toggle disponible / destacado / nuevo
- ✅ Gestión de pedidos con cambio de estado
- ✅ Exportar pedidos a CSV
- ✅ Gestión de categorías
- ✅ Sidebar colapsable

---

## ❓ Preguntas frecuentes

**¿Funciona sin internet?**
En modo demo sí. Con Supabase necesitás conexión a internet.

**¿Puedo cambiar el número de WhatsApp?**
Sí, editá `whatsappNumber` en `config.js`.

**¿Cómo cambio el precio de envío?**
Editá `shipping.norte.price` en `config.js`.

**¿Puedo tener dominio propio?**
Sí, en Netlify o Vercel podés conectar tu dominio personalizado.

**¿Es seguro el panel admin?**
El login usa Supabase Auth. Las políticas RLS de Supabase protegen la base de datos para que solo usuarios autenticados puedan modificar datos.

---

## 📞 Variables de configuración rápida

| Variable | Archivo | Descripción |
|---|---|---|
| `whatsappNumber` | config.js | Número de WhatsApp del negocio |
| `supabaseUrl` | config.js | URL del proyecto Supabase |
| `supabaseKey` | config.js | API Key pública de Supabase |
| `shipping.norte.price` | config.js | Precio de envío Zona Norte |
| `storeName` | config.js | Nombre de la tienda |
| `instagram` | config.js | Usuario de Instagram |
| `--nude` | styles.css | Color principal |
| `--rose` | styles.css | Color acento rosa |

---

*Ani Indumentaria — Ecommerce construido con ❤️*
