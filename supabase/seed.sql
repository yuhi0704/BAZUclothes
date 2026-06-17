-- BAZUclothes Y2K シードデータ
-- schema.sql を実行したあとに、Supabase の SQL Editor で実行する。
-- swatch カラムが無い場合は schema 側に追加（下のALTER参照）。

-- products に swatch カラムを追加（未追加の場合のみ）
alter table products add column if not exists swatch text;

-- 出品者
insert into sellers (id, handle, name, tiktok, bio) values
  ('11111111-1111-1111-1111-111111111111', 'y2k_aoi', 'AOI', 'https://www.tiktok.com/@y2k_aoi', '2000年代のリアルY2K古着。原宿・下北で買付け。'),
  ('22222222-2222-2222-2222-222222222222', 'rin_archive', 'RIN', 'https://www.tiktok.com/@rin_archive', 'ローライズ・メッシュ・キラキラ。甘辛ミックス。'),
  ('33333333-3333-3333-3333-333333333333', 'kotaro.vtg', 'KOTARO', 'https://www.tiktok.com/@kotaro.vtg', 'メンズY2K / バギー / スポーツミックス。')
on conflict (id) do nothing;

-- 商品
insert into products (id, seller_id, title, brand, price_jpy, size, condition, category, description, swatch, status) values
  ('aaaaaaa1-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 'メッシュ レイヤード トップス', 'no brand', 4800, 'M', 'good', 'tops', '透け感のあるメッシュ素材。2000年代らしいレイヤードスタイルに。', '#d9d2c7', 'active'),
  ('aaaaaaa1-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 'ローライズ フレア デニム', 'vintage', 7600, 'W26', 'good', 'bottoms', 'ウエスト低め、裾フレア。リアルY2Kシルエット。', '#9fb2c7', 'active'),
  ('aaaaaaa1-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'ベビーフォト プリント ベロアジップ', 'vintage', 6200, 'S', 'like-new', 'outer', 'ベロア素材のジップアップ。発色良好。', '#c8b6d6', 'active'),
  ('aaaaaaa1-0000-0000-0000-000000000004', '11111111-1111-1111-1111-111111111111', '厚底 スニーカー', 'no brand', 5400, '24.0', 'good', 'shoes', 'プラットフォームソール。コーデの主役に。', '#e3e3e3', 'active'),
  ('aaaaaaa1-0000-0000-0000-000000000005', '11111111-1111-1111-1111-111111111111', 'ミニ ハンドバッグ', 'vintage', 3900, 'F', 'good', 'bag', '手のひらサイズ。Y2Kの定番アクセント。', '#cfc2a8', 'active'),
  ('aaaaaaa1-0000-0000-0000-000000000006', '33333333-3333-3333-3333-333333333333', 'バギー カーゴ パンツ', 'vintage', 8200, 'L', 'good', 'bottoms', 'ワイドシルエットのカーゴ。メンズY2Kに。', '#b9b3a3', 'active'),
  ('aaaaaaa1-0000-0000-0000-000000000007', '33333333-3333-3333-3333-333333333333', 'ロゴ プリント Tシャツ', 'vintage', 3200, 'XL', 'used', 'tops', 'ビッグシルエット。プリントに味あり。', '#cdd1cf', 'active'),
  ('aaaaaaa1-0000-0000-0000-000000000008', '22222222-2222-2222-2222-222222222222', 'サングラス (スモール)', 'no brand', 2400, 'F', 'like-new', 'accessory', '細フレームのスモールサングラス。', '#bdbdbd', 'active')
on conflict (id) do nothing;

-- ルック
insert into looks (id, seller_id, title, tiktok_url, note) values
  ('bbbbbbb1-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', '甘辛ミックス ローライズ', 'https://www.tiktok.com/@rin_archive', 'TikTokでバズった3点セット。'),
  ('bbbbbbb1-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'ベロア × 厚底', 'https://www.tiktok.com/@y2k_aoi', '全身でまとめ買いできるコーデ。'),
  ('bbbbbbb1-0000-0000-0000-000000000003', '33333333-3333-3333-3333-333333333333', 'メンズ バギー スポーツミックス', 'https://www.tiktok.com/@kotaro.vtg', 'ゆるシルエットのメンズコーデ。')
on conflict (id) do nothing;

-- ルックの構成商品
insert into look_items (look_id, product_id) values
  ('bbbbbbb1-0000-0000-0000-000000000001', 'aaaaaaa1-0000-0000-0000-000000000001'),
  ('bbbbbbb1-0000-0000-0000-000000000001', 'aaaaaaa1-0000-0000-0000-000000000002'),
  ('bbbbbbb1-0000-0000-0000-000000000001', 'aaaaaaa1-0000-0000-0000-000000000008'),
  ('bbbbbbb1-0000-0000-0000-000000000002', 'aaaaaaa1-0000-0000-0000-000000000003'),
  ('bbbbbbb1-0000-0000-0000-000000000002', 'aaaaaaa1-0000-0000-0000-000000000004'),
  ('bbbbbbb1-0000-0000-0000-000000000002', 'aaaaaaa1-0000-0000-0000-000000000005'),
  ('bbbbbbb1-0000-0000-0000-000000000003', 'aaaaaaa1-0000-0000-0000-000000000007'),
  ('bbbbbbb1-0000-0000-0000-000000000003', 'aaaaaaa1-0000-0000-0000-000000000006')
on conflict (look_id, product_id) do nothing;

-- 公開読み取りのRLS（最小例）。本番では用途に応じて調整すること。
alter table sellers enable row level security;
alter table products enable row level security;
alter table looks enable row level security;
alter table look_items enable row level security;

drop policy if exists "public read sellers" on sellers;
drop policy if exists "public read products" on products;
drop policy if exists "public read looks" on looks;
drop policy if exists "public read look_items" on look_items;

create policy "public read sellers" on sellers for select using (true);
create policy "public read products" on products for select using (true);
create policy "public read looks" on looks for select using (true);
create policy "public read look_items" on look_items for select using (true);
