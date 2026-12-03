-- شغّل هذا الملف مرة وحدة بعد supabase.sql (SQL Editor ← Run)
alter table products add column if not exists category text, add column if not exists description text, add column if not exists img text, add column if not exists sold int not null default 0;
alter table orders add column if not exists note text, add column if not exists coupon text, add column if not exists rating int check (rating between 1 and 5);
create table if not exists settings(id int primary key default 1 check(id=1), open boolean not null default true);
insert into settings values(1,true) on conflict do nothing;
create table if not exists coupons(code text primary key, percent int not null check(percent between 1 and 90), active boolean not null default true, uses int not null default 0);
create table if not exists wishlist(user_id uuid references auth.users on delete cascade, product_id bigint references products(id) on delete cascade, primary key(user_id,product_id));
alter table settings enable row level security; alter table coupons enable row level security; alter table wishlist enable row level security;
create policy st_r on settings for select using (true);
create policy st_w on settings for all using (is_owner()) with check (is_owner());
create policy cp_w on coupons for all using (is_owner()) with check (is_owner());
create policy wl_r on wishlist for select using (user_id = auth.uid() or is_owner());
create policy wl_i on wishlist for insert with check (user_id = auth.uid());
create policy wl_d on wishlist for delete using (user_id = auth.uid());
grant select on settings to anon, authenticated; grant update on settings to authenticated;
grant select, insert, update, delete on coupons to authenticated;
grant select, insert, delete on wishlist to authenticated;

-- أقسام للمنتجات الموجودة
update products set category='إلكترونيات' where icon in ('headphones','speaker','keyboard','mouse','gamepad','camera','charger','phone','case','fan','lamp','tv','spray');
update products set category='أزياء' where icon in ('shoe','hat','backpack','glasses','perfume','scent');
update products set category='إكسسوارات' where icon in ('watch','bracelet','ring','mirror');
update products set category='ألعاب' where icon in ('car','ball','bot','blocks','gun','balloon','bear','mask','scooter');
update products set category='أغراض' where category is null;

-- الطلب الجديد: كوبون + ملاحظة توصيل + قفل المحل + عداد المبيعات
drop function if exists public.place_order(jsonb);
create or replace function public.place_order(p_items jsonb, p_coupon text default null, p_note text default null) returns jsonb language plpgsql security definer set search_path=public as $$
declare it jsonb; pr products; q int; tot numeric := 0; lines jsonb := '[]'; p profiles; pct int := 0; cp text := upper(trim(coalesce(p_coupon,'')));
begin
 if not coalesce((select open from settings where id=1), true) then raise exception 'المحل مسكّر حالياً'; end if;
 select * into p from profiles where id = auth.uid() for update;
 if not found then raise exception 'سجّل اسمك أول'; end if;
 for it in select * from jsonb_array_elements(p_items) loop
  q := (it->>'q')::int; if q < 1 or q > 20 then raise exception 'كمية غلط'; end if;
  select * into pr from products where id = (it->>'id')::bigint for update;
  if not found or (pr.stock is not null and pr.stock < q) then raise exception 'المنتج غير متوفر'; end if;
  tot := tot + pr.price*q; lines := lines || jsonb_build_object('n',pr.name,'q',q,'p',pr.price);
  update products set sold = sold + q, stock = case when stock is null then null else stock - q end where id = pr.id;
 end loop;
 if jsonb_array_length(lines) = 0 then raise exception 'السلة فاضية'; end if;
 if cp <> '' then
  select percent into pct from coupons where code = cp and active;
  if not found then raise exception 'الكوبون غلط'; end if;
  update coupons set uses = uses + 1 where code = cp;
  tot := round(tot*(100-pct)/100, 2);
 else cp := null; end if;
 if round(tot*100) > p.balance_cents then raise exception 'رصيدك ما يكفي'; end if;
 update profiles set balance_cents = balance_cents - round(tot*100) where id = p.id;
 insert into orders(user_id,name,items,total,note,coupon) values(p.id, p.name, lines, tot, left(p_note,100), cp);
 return me_json(p.id);
end $$;

create or replace function public.check_coupon(p_code text) returns int language sql security definer set search_path=public as
$$ select coalesce((select percent from coupons where code = upper(trim(p_code)) and active), 0) $$;

create or replace function public.rate_order(p_id bigint, p_stars int) returns boolean language plpgsql security definer set search_path=public as $$
begin
 update orders set rating = p_stars where id = p_id and user_id = auth.uid() and status = 'done' and rating is null and p_stars between 1 and 5;
 if not found then raise exception 'ما تقدر تقيّم هالطلب'; end if;
 return true;
end $$;

revoke execute on function public.place_order(jsonb,text,text), public.check_coupon(text), public.rate_order(bigint,int) from public, anon;
grant execute on function public.place_order(jsonb,text,text), public.check_coupon(text), public.rate_order(bigint,int) to authenticated;

-- صور المنتجات (Storage)
insert into storage.buckets(id,name,public) values('products','products',true) on conflict do nothing;
create policy "owner upload" on storage.objects for insert to authenticated with check (bucket_id='products' and public.is_owner());
create policy "owner delete" on storage.objects for delete to authenticated using (bucket_id='products' and public.is_owner());
