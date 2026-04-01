-- ============================================================
-- DATABASE.SQL — Ani Indumentaria
-- Ejecutar en el SQL Editor de Supabase
-- ============================================================

-- ── 1. EXTENSIONES ──────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── 2. CATEGORÍAS ───────────────────────────────────────────
create table if not exists categories (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  slug        text not null unique,
  emoji       text,
  description text,
  created_at  timestamptz default now()
);

-- Datos iniciales
insert into categories (name, slug, emoji) values
  ('Vestidos',  'vestidos',  '👗'),
  ('Blusas',    'blusas',    '👚'),
  ('Pantalones','pantalones','👖'),
  ('Accesorios','accesorios','👜')
on conflict (slug) do nothing;

-- ── 3. PRODUCTOS ────────────────────────────────────────────
create table if not exists products (
  id             uuid primary key default uuid_generate_v4(),
  name           text        not null,
  slug           text        unique,
  description    text,
  price          numeric     not null check (price >= 0),
  original_price numeric     check (original_price >= 0),
  category_id    uuid        references categories(id) on delete set null,
  sizes          text[]      default '{}',
  images         text[]      default '{}',
  stock          integer     not null default 0 check (stock >= 0),
  available      boolean     not null default true,
  featured       boolean     not null default false,
  is_new         boolean     not null default false,
  colors         text[]      default '{}',
  measures       text,
  total_sold     integer     not null default 0,
  created_at     timestamptz default now(),
  updated_at     timestamptz default now()
);

-- Auto-actualizar updated_at
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_updated_at on products;
create trigger products_updated_at
  before update on products
  for each row execute function update_updated_at();

-- Auto-generar slug desde name
create or replace function generate_slug(input text)
returns text language plpgsql as $$
declare
  base_slug text;
  final_slug text;
  counter int := 0;
begin
  base_slug := lower(
    regexp_replace(
      translate(input,
        'áàäâéèëêíìïîóòöôúùüûñÁÀÄÂÉÈËÊÍÌÏÎÓÒÖÔÚÙÜÛÑ',
        'aaaaeeeeiiiioooouuuunAAAAEEEEIIIIOOOOUUUUN'
      ),
      '[^a-z0-9]+', '-', 'g'
    )
  );
  base_slug := trim(both '-' from base_slug);
  final_slug := base_slug;
  loop
    exit when not exists (select 1 from products where slug = final_slug);
    counter := counter + 1;
    final_slug := base_slug || '-' || counter;
  end loop;
  return final_slug;
end;
$$;

create or replace function set_product_slug()
returns trigger language plpgsql as $$
begin
  if new.slug is null or new.slug = '' then
    new.slug := generate_slug(new.name);
  end if;
  return new;
end;
$$;

drop trigger if exists products_slug on products;
create trigger products_slug
  before insert on products
  for each row execute function set_product_slug();

-- ── 4. PEDIDOS ──────────────────────────────────────────────
create table if not exists orders (
  id            uuid primary key default uuid_generate_v4(),
  customer_name text        not null,
  items         jsonb       not null default '[]',
  subtotal      numeric     not null default 0,
  shipping      numeric     default 0,
  total         numeric     not null default 0,
  status        text        not null default 'pending'
                  check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  notes         text,
  created_at    timestamptz default now()
);

-- ── 5. RPC: decrementar stock ────────────────────────────────
create or replace function decrement_stock(product_id uuid, qty integer)
returns void language plpgsql security definer as $$
begin
  update products
  set
    stock      = greatest(0, stock - qty),
    total_sold = total_sold + qty
  where id = product_id;
end;
$$;

-- ── 6. ROW LEVEL SECURITY ────────────────────────────────────
alter table categories enable row level security;
alter table products    enable row level security;
alter table orders      enable row level security;

-- Lectura pública de productos y categorías
create policy "Public read categories" on categories for select using (true);
create policy "Public read products"   on products   for select using (true);

-- Solo usuarios autenticados pueden modificar
create policy "Auth insert categories" on categories for insert with check (auth.role() = 'authenticated');
create policy "Auth update categories" on categories for update using (auth.role() = 'authenticated');
create policy "Auth delete categories" on categories for delete using (auth.role() = 'authenticated');

create policy "Auth insert products"   on products   for insert with check (auth.role() = 'authenticated');
create policy "Auth update products"   on products   for update using (auth.role() = 'authenticated');
create policy "Auth delete products"   on products   for delete using (auth.role() = 'authenticated');

-- Pedidos: cualquiera puede insertar (clientes), solo auth puede leer/modificar
create policy "Public insert orders" on orders for insert with check (true);
create policy "Auth read orders"     on orders for select using (auth.role() = 'authenticated');
create policy "Auth update orders"   on orders for update using (auth.role() = 'authenticated');

-- ── 7. STORAGE BUCKET ───────────────────────────────────────
-- Ejecutar desde la consola de Supabase Storage o con este SQL:
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Política: lectura pública de imágenes
create policy "Public read images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Política: solo auth puede subir imágenes
create policy "Auth upload images"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and auth.role() = 'authenticated');

create policy "Auth update images"
  on storage.objects for update
  using (bucket_id = 'product-images' and auth.role() = 'authenticated');

create policy "Auth delete images"
  on storage.objects for delete
  using (bucket_id = 'product-images' and auth.role() = 'authenticated');

-- ── 8. ÍNDICES ──────────────────────────────────────────────
create index if not exists idx_products_category   on products(category_id);
create index if not exists idx_products_available  on products(available);
create index if not exists idx_products_featured   on products(featured);
create index if not exists idx_products_slug       on products(slug);
create index if not exists idx_orders_status       on orders(status);
create index if not exists idx_orders_created_at   on orders(created_at);

-- ── 9. VISTA: estadísticas del dashboard ────────────────────
create or replace view dashboard_stats as
select
  (select count(*) from products)                                      as total_products,
  (select count(*) from products where available = true)               as active_products,
  (select count(*) from products where stock = 0)                      as out_of_stock,
  (select count(*) from products where stock > 0 and stock <= 5)      as low_stock,
  (select count(*) from orders)                                        as total_orders,
  (select count(*) from orders where status = 'pending')               as pending_orders,
  (select coalesce(sum(total),0) from orders where status != 'cancelled') as total_revenue,
  (select coalesce(sum(total),0) from orders
    where status != 'cancelled'
    and created_at >= date_trunc('month', now()))                      as monthly_revenue;

-- ── 10. DATOS DE EJEMPLO ────────────────────────────────────
-- (Opcional) Para tener productos de prueba en Supabase
-- Primero debés tener las categorías creadas (paso 2)
-- Reemplazá los UUIDs de category_id con los reales de tu DB

/*
insert into products (name, description, price, original_price, category_id, sizes, stock, available, featured, is_new, colors)
select
  'Vestido Lino Natural',
  'Vestido midi en lino natural, fresco y elegante. Ideal para el verano.',
  18500, 22000,
  (select id from categories where slug = 'vestidos'),
  array['XS','S','M','L','XL'],
  15, true, true, true,
  array['Natural','Blanco']
where exists (select 1 from categories where slug = 'vestidos');

insert into products (name, description, price, category_id, sizes, stock, available, featured)
select
  'Blusa Romántica Encaje',
  'Blusa con detalles de encaje en mangas y cuello. Versátil y delicada.',
  12900, null,
  (select id from categories where slug = 'blusas'),
  array['S','M','L'],
  20, true, true
where exists (select 1 from categories where slug = 'blusas');
*/

-- ============================================================
-- FIN DEL SCRIPT
-- ============================================================
-- PRÓXIMOS PASOS:
-- 1. Crear usuario admin en Supabase Auth > Users > New User
--    Email: admin@aniindumentaria.com | Password: (el que elijas)
-- 2. Configurar config.js con tu URL y API Key de Supabase
-- 3. Subir los archivos al hosting
-- ============================================================
