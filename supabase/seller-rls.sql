-- ログインユーザーが自分の出品者プロフィールを作成・更新できるRLS
-- Supabase SQL Editor で実行（Connect オンボーディング前に必要）

drop policy if exists "users insert own seller" on sellers;
drop policy if exists "users update own seller" on sellers;
drop policy if exists "users read own seller" on sellers;

create policy "users insert own seller" on sellers
  for insert
  with check (auth.uid() = user_id);

create policy "users update own seller" on sellers
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "users read own seller" on sellers
  for select
  using (auth.uid() = user_id);
