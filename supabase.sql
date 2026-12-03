-- SuperShop: غيّر الإيميل بالسطر الجاي، بعدين الصق كل الملف بـ SQL Editor ← Run
create or replace function public.is_owner() returns boolean language sql stable as
$$ select coalesce(auth.jwt()->>'email','') = 'YOU@MAIL.COM' $$;

create table public.profiles(id uuid primary key references auth.users on delete cascade,
 name text not null, balance_cents int not null default 0, kb int not null default 0, bot int not null default 0,
 day date not null default current_date, day_cents int not null default 0, created_at timestamptz default now());
create table public.products(id bigint generated always as identity primary key, name text not null,
 price numeric(8,2) not null check(price>=0), icon text default 'tag', cond text check(cond in('new','used')),
 stock int, created_at timestamptz default now());
create table public.orders(id bigint generated always as identity primary key, user_id uuid references auth.users,
 name text, items jsonb not null, total numeric(8,2) not null,
 status text not null default 'new' check(status in('new','del','done')), created_at timestamptz default now());
create table public.cards(code text primary key, amount numeric(8,2) not null check(amount>0),
 used boolean default false, used_by uuid, created_at timestamptz default now());
create table public.offers(id bigint generated always as identity primary key, user_id uuid not null references auth.users,
 owner_name text, name text not null, cond text check(cond in('new','used')), price numeric(8,2) not null check(price>0), note text,
 status text not null default 'pending' check(status in('pending','accepted','rejected')),
 buy numeric(8,2), created_at timestamptz default now(), decided_at timestamptz);

alter table profiles enable row level security; alter table products enable row level security;
alter table orders enable row level security; alter table cards enable row level security; alter table offers enable row level security;

create policy pf_r on profiles for select using (id = auth.uid() or is_owner());
create policy pr_r on products for select using (is_owner() or stock is null or stock > 0);
create policy pr_w on products for all using (is_owner()) with check (is_owner());
create policy or_r on orders for select using (user_id = auth.uid() or is_owner());
create policy or_u on orders for update using (is_owner()) with check (is_owner());
create policy cd_w on cards for all using (is_owner()) with check (is_owner());
create policy of_r on offers for select using (user_id = auth.uid() or is_owner());
create policy of_i on offers for insert with check (user_id = auth.uid() and status = 'pending');
create policy of_u on offers for update using (is_owner()) with check (is_owner());

-- دالة داخلية ترجع بيانات المستخدم (ما تنفتح للمتصفح)
create or replace function me_json(u uuid) returns jsonb language sql security definer set search_path=public as
$$ select to_jsonb(p) || jsonb_build_object('cap',200) from profiles p where id = u $$;
revoke all on function me_json(uuid) from public, anon, authenticated;

create or replace function ensure_profile(p_name text) returns jsonb language plpgsql security definer set search_path=public as $$
begin
 if auth.uid() is null then raise exception 'سجّل دخول أول'; end if;
 p_name := left(trim(p_name), 20); if p_name = '' then raise exception 'اكتب اسمك'; end if;
 insert into profiles(id,name) values(auth.uid(), p_name) on conflict(id) do update set name = excluded.name;
 return me_json(auth.uid());
end $$;

create or replace function place_order(p_items jsonb) returns jsonb language plpgsql security definer set search_path=public as $$
declare it jsonb; pr products; q int; tot numeric := 0; lines jsonb := '[]'; p profiles;
begin
 select * into p from profiles where id = auth.uid() for update;
 if not found then raise exception 'سجّل اسمك أول'; end if;
 for it in select * from jsonb_array_elements(p_items) loop
  q := (it->>'q')::int; if q < 1 or q > 20 then raise exception 'كمية غلط'; end if;
  select * into pr from products where id = (it->>'id')::bigint for update;
  if not found or (pr.stock is not null and pr.stock < q) then raise exception 'المنتج غير متوفر'; end if;
  tot := tot + pr.price * q; lines := lines || jsonb_build_object('n', pr.name, 'q', q, 'p', pr.price);
  if pr.stock is not null then update products set stock = stock - q where id = pr.id; end if;
 end loop;
 if jsonb_array_length(lines) = 0 then raise exception 'السلة فاضية'; end if;
 if round(tot*100) > p.balance_cents then raise exception 'رصيدك ما يكفي'; end if;
 update profiles set balance_cents = balance_cents - round(tot*100) where id = p.id;
 insert into orders(user_id,name,items,total) values(p.id, p.name, lines, tot);
 return me_json(p.id);
end $$;

create or replace function redeem_card(p_code text) returns jsonb language plpgsql security definer set search_path=public as $$
declare c cards;
begin
 select * into c from cards where code = upper(trim(p_code)) for update;
 if not found or c.used then raise exception 'البطاقة غلط أو مستخدمة'; end if;
 update cards set used = true, used_by = auth.uid() where code = c.code;
 update profiles set balance_cents = balance_cents + round(c.amount*100) where id = auth.uid();
 return me_json(auth.uid());
end $$;

-- السقف اليومي لشغل البيسي = 200 سنت ($2). غيّر الرقم 200 هنا وبدالة me_json
create or replace function work_earn(p_taps int, p_secs int) returns jsonb language plpgsql security definer set search_path=public as $$
declare p profiles; g int; cap constant int := 200;
begin
 select * into p from profiles where id = auth.uid() for update;
 if not found then raise exception 'سجّل اسمك أول'; end if;
 if p.day <> current_date then p.day := current_date; p.day_cents := 0; end if;
 g := least(greatest(p_taps,0),60) * (1 + p.kb) + least(greatest(p_secs,0),10) * p.bot;
 g := greatest(least(g, cap - p.day_cents), 0);
 update profiles set day = p.day, day_cents = p.day_cents + g, balance_cents = balance_cents + g where id = p.id;
 return me_json(p.id);
end $$;

create or replace function buy_upgrade(p_kind text) returns jsonb language plpgsql security definer set search_path=public as $$
declare p profiles; cost int;
begin
 select * into p from profiles where id = auth.uid() for update;
 if not found then raise exception 'سجّل اسمك أول'; end if;
 if p_kind = 'kb' then cost := 25*(p.kb+1); elsif p_kind = 'bot' then cost := 50*(p.bot+1); else raise exception 'غلط'; end if;
 if p.balance_cents < cost then raise exception 'رصيدك ما يكفي'; end if;
 update profiles set balance_cents = balance_cents - cost, kb = kb + (p_kind='kb')::int, bot = bot + (p_kind='bot')::int where id = p.id;
 return me_json(p.id);
end $$;

create or replace function admin_accept_offer(p_id bigint, p_buy numeric, p_sell numeric) returns boolean language plpgsql security definer set search_path=public as $$
declare o offers;
begin
 if not is_owner() then raise exception 'للمالك فقط'; end if;
 select * into o from offers where id = p_id and status = 'pending' for update;
 if not found then raise exception 'العرض غير موجود'; end if;
 update offers set status = 'accepted', buy = p_buy, decided_at = now() where id = p_id;
 update profiles set balance_cents = balance_cents + round(p_buy*100) where id = o.user_id;
 insert into products(name,price,icon,cond,stock) values(o.name, p_sell, 'tag', o.cond, 1);
 return true;
end $$;

alter publication supabase_realtime add table public.orders, public.offers;

insert into products(name,price,icon) values
('قناع سلاحف النينجا',4,'mask'),('بخاخ منظف شاشات',2,'spray'),('ملطف جو',2.5,'scent'),('دبدوب',6,'bear'),
('مرأة',3,'mirror'),('ساعة',12,'watch'),('براصلي',2,'bracelet'),('كفر تلفون',3,'case'),('شاحن',7,'charger'),
('دراجة motoscooter',60,'scooter'),('جيلات للمكسورين',1.5,'gel'),('سيارة سباق',3.5,'car'),('كرة قدم',2.5,'ball'),('روبوت',8,'bot');

-- صلاحيات الوصول عبر الـ API (لازمة بالمشاريع الجديدة، الأمان الفعلي يجي من RLS فوق)
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant select, insert, update, delete on public.products to authenticated;
grant select on public.profiles to authenticated;
grant select, update on public.orders to authenticated;
grant select, insert, update, delete on public.cards to authenticated;
grant select, insert, update on public.offers to authenticated;
grant execute on function public.is_owner() to anon, authenticated;
revoke execute on function public.ensure_profile(text), public.place_order(jsonb), public.redeem_card(text),
  public.work_earn(int,int), public.buy_upgrade(text), public.admin_accept_offer(bigint,numeric,numeric) from public, anon;
grant execute on function public.ensure_profile(text), public.place_order(jsonb), public.redeem_card(text),
  public.work_earn(int,int), public.buy_upgrade(text), public.admin_accept_offer(bigint,numeric,numeric) to authenticated;

-- تعديل رصيد زبون من الإدارة
create or replace function public.admin_adjust_balance(p_user uuid, p_cents int) returns boolean language plpgsql security definer set search_path=public as $$
begin
 if not is_owner() then raise exception 'للمالك فقط'; end if;
 update profiles set balance_cents = greatest(balance_cents + p_cents, 0) where id = p_user;
 return found;
end $$;
revoke execute on function public.admin_adjust_balance(uuid,int) from public, anon;
grant execute on function public.admin_adjust_balance(uuid,int) to authenticated;
