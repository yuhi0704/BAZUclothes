-- BAZUclothes Phase 1 スキーマ（Supabase / PostgreSQL）
-- Supabase の SQL Editor に貼り付けて実行する。

-- 出品者（ユーザーと1:1）
create table if not exists sellers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,
  handle text unique not null,
  name text not null,
  tiktok text,
  bio text,
  -- Stripe Connect Express のアカウントID
  stripe_account_id text,
  charges_enabled boolean default false,
  created_at timestamptz default now()
);

-- 商品
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references sellers (id) on delete cascade,
  title text not null,
  brand text,
  price_jpy integer not null check (price_jpy >= 0),
  size text not null,
  condition text not null check (condition in ('new','like-new','good','used')),
  category text not null check (category in ('tops','bottoms','outer','shoes','bag','accessory')),
  description text,
  image_url text,
  -- 画像未設定時の色プレースホルダ
  swatch text,
  status text not null default 'active' check (status in ('active','sold','hidden')),
  created_at timestamptz default now()
);

-- ルック（コーデ丸ごと）
create table if not exists looks (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references sellers (id) on delete cascade,
  title text not null,
  tiktok_url text,
  note text,
  created_at timestamptz default now()
);

-- ルックに含まれる商品
create table if not exists look_items (
  look_id uuid references looks (id) on delete cascade,
  product_id uuid references products (id) on delete cascade,
  primary key (look_id, product_id)
);

-- 注文
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid references auth.users (id),
  subtotal_jpy integer not null,
  platform_fee_jpy integer not null,
  stripe_payment_intent text,
  status text not null default 'pending'
    check (status in ('pending','paid','shipped','completed','refunded','canceled')),
  -- 配送先（取引に必要。最小限で保持）
  ship_name text,
  ship_postal text,
  ship_address text,
  ship_phone text,
  tracking_number text,
  created_at timestamptz default now()
);

create table if not exists order_items (
  order_id uuid references orders (id) on delete cascade,
  product_id uuid references products (id),
  price_jpy integer not null,
  seller_id uuid references sellers (id),
  primary key (order_id, product_id)
);

-- RLS（行レベルセキュリティ）の基本方針メモ:
--   products / looks: 誰でも閲覧可、所有者のみ編集可
--   orders: 購入者と該当出品者と管理者のみ閲覧可
--   配送先住所は注文単位で該当出品者にのみ開示する
-- 本番では各テーブルで enable row level security; とポリシーを設定すること。
