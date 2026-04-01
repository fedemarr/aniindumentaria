-- ============================================================
-- PRODUCTOS ANI INDUMENTARIA
-- Pegar en Supabase → SQL Editor → New query → Run
-- ============================================================

-- 1. CATEGORÍAS
INSERT INTO categories (name, slug, emoji) VALUES
  ('Pantalones', 'pantalones', '👖'),
  ('Remeras',    'remeras',    '👕'),
  ('Sweaters',   'sweaters',   '🧶'),
  ('Blazers',    'blazers',    '🧥'),
  ('Calzas',     'calzas',     '🩱'),
  ('Joggings',   'joggings',   '🏃'),
  ('Camperas',   'camperas',   '🧤')
ON CONFLICT (slug) DO NOTHING;

-- 2. PRODUCTOS
-- (Usamos subconsultas para obtener el id de cada categoría)

-- ── PANTALONES ──────────────────────────────────────────────
INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Pantalón Neo Led',
  'Pantalón Neo Led. Talles del 30 al 60.',
  28000,
  (SELECT id FROM categories WHERE slug = 'pantalones'),
  ARRAY['30','32','34','36','38','40','42','44','46','48','50','52','54','56','58','60'],
  ARRAY['Azul','Negro'],
  20, true, true, false
);

INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Pantalón Chupin',
  'Pantalón Chupin. Talles del 30 al 60.',
  25000,
  (SELECT id FROM categories WHERE slug = 'pantalones'),
  ARRAY['30','32','34','36','38','40','42','44','46','48','50','52','54','56','58','60'],
  ARRAY['Azul','Negro'],
  20, true, true, false
);

INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Pantalón Oxford',
  'Pantalón Oxford. Talles del 30 al 60.',
  28000,
  (SELECT id FROM categories WHERE slug = 'pantalones'),
  ARRAY['30','32','34','36','38','40','42','44','46','48','50','52','54','56','58','60'],
  ARRAY['Azul','Negro'],
  20, true, false, false
);

-- ── REMERAS ─────────────────────────────────────────────────
INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Remera Básica Escote V',
  'Remera básica con escote en V. Ideal para el día a día.',
  18000,
  (SELECT id FROM categories WHERE slug = 'remeras'),
  ARRAY['S','M','L','XL','XXL'],
  ARRAY['Blanco','Negro','Marrón','Chocolate'],
  30, true, true, false
);

INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Remera Básica Escote Camisero',
  'Remera básica con escote camisero. Versátil y cómoda.',
  18000,
  (SELECT id FROM categories WHERE slug = 'remeras'),
  ARRAY['S','M','L','XL','XXL'],
  ARRAY['Blanco','Negro','Marrón','Chocolate'],
  30, true, false, false
);

-- ── SWEATERS ────────────────────────────────────────────────
INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Sweater Bremer',
  'Sweater de bremer abrigado y suave. Disponible en talles S al XXL.',
  28000,
  (SELECT id FROM categories WHERE slug = 'sweaters'),
  ARRAY['S','M','L','XL','XXL'],
  ARRAY['Negro','Bordo','Azul','Chocolate','Gris'],
  25, true, true, true
);

INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Buzo Corderoy',
  'Buzo de corderoy abrigado. Talles S al XXL.',
  28000,
  (SELECT id FROM categories WHERE slug = 'sweaters'),
  ARRAY['S','M','L','XL','XXL'],
  ARRAY['Negro','Bordo','Azul','Chocolate','Gris'],
  20, true, false, true
);

-- ── BLAZERS ─────────────────────────────────────────────────
INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Blazer Crep',
  'Blazer de crep, elegante y cómodo. Talles del 1 al 6.',
  28000,
  (SELECT id FROM categories WHERE slug = 'blazers'),
  ARRAY['1','2','3','4','5','6'],
  ARRAY['Negro','Marrón','Azul'],
  15, true, true, true
);

-- ── CALZAS ──────────────────────────────────────────────────
INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Calza Chupin',
  'Calza chupin cómoda y ajustada.',
  25000,
  (SELECT id FROM categories WHERE slug = 'calzas'),
  ARRAY['S','M','L','XL','XXL'],
  ARRAY['Negro'],
  25, true, false, false
);

INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Calza Oxford',
  'Calza oxford resistente y cómoda.',
  25000,
  (SELECT id FROM categories WHERE slug = 'calzas'),
  ARRAY['S','M','L','XL','XXL'],
  ARRAY['Negro'],
  25, true, false, false
);

-- ── JOGGINGS ────────────────────────────────────────────────
INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Pantalón Jogging Darlón',
  'Pantalón jogging de darlón, cómodo y abrigado. Talles del 1 al 10.',
  25000,
  (SELECT id FROM categories WHERE slug = 'joggings'),
  ARRAY['1','2','3','4','5','6','7','8','9','10'],
  ARRAY['Negro','Gris','Verde'],
  30, true, true, false
);

-- ── CAMPERAS ────────────────────────────────────────────────
INSERT INTO products (name, description, price, category_id, sizes, colors, stock, available, featured, is_new)
VALUES (
  'Campera Darlón',
  'Campera de darlón abrigada. Talles del 1 al 10.',
  35000,
  (SELECT id FROM categories WHERE slug = 'camperas'),
  ARRAY['1','2','3','4','5','6','7','8','9','10'],
  ARRAY['Negro','Gris','Verde'],
  20, true, true, true
);

-- ============================================================
-- FIN — verificar con:
-- SELECT name, price FROM products ORDER BY created_at;
-- ============================================================
