-- 出品者が自分の商品を登録・更新できるRLS
-- Supabase SQL Editor で seller-rls.sql のあとに実行

alter table products enable row level security;

drop policy if exists "sellers insert own products" on products;
drop policy if exists "sellers update own products" on products;

create policy "sellers insert own products" on products
  for insert
  with check (
    seller_id in (select id from sellers where user_id = auth.uid())
  );

create policy "sellers update own products" on products
  for update
  using (
    seller_id in (select id from sellers where user_id = auth.uid())
  )
  with check (
    seller_id in (select id from sellers where user_id = auth.uid())
  );
