const P = {
 car:'<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/>',
 ball:'<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 5h-5L8 10zM12 3v4M16 10l4-1M14.5 15l3 4M9.5 15l-3 4M8 10L4 9"/>',
 bot:'<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V5M9 13v1M15 13v1M9 17h6"/><circle cx="12" cy="4" r="1"/>',
 blocks:'<rect x="3" y="12" width="8" height="8" rx="1"/><rect x="13" y="12" width="8" height="8" rx="1"/><rect x="8" y="4" width="8" height="8" rx="1"/>',
 gun:'<path d="M3 9h13l3 2v3h-5l-1 4H8l1-4H3z"/>',
 balloon:'<ellipse cx="12" cy="9" rx="6" ry="7"/><path d="M12 16l-1 3h2zM12 19q-2 1 0 3"/>',
 mask:'<path d="M4 8c0-2 3-3 8-3s8 1 8 3v5c0 4-3 7-8 7s-8-3-8-7z"/><path d="M6 11h4v2H6zM14 11h4v2h-4zM9 17q3 2 6 0"/>',
 spray:'<rect x="7" y="10" width="9" height="11" rx="2"/><path d="M9 10V6h5v4M14 6h3M19 4l1-1M19 7h2M19 10l1 1"/>',
 scent:'<path d="M12 2v3M9 5h6l1 4H8z"/><rect x="6" y="9" width="12" height="12" rx="3"/><path d="M12 13q-2 3 0 5 2-2 0-5"/>',
 bear:'<circle cx="12" cy="13" r="7"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="15" r="2"/><path d="M9.5 11v.5M14.5 11v.5"/>',
 mirror:'<ellipse cx="12" cy="9" rx="6" ry="7"/><path d="M12 16v6M9 22h6M9 6q1-1.5 3-1.5"/>',
 watch:'<rect x="7" y="7" width="10" height="10" rx="3"/><path d="M9 7l1-4h4l1 4M9 17l1 4h4l1-4M12 10v2l1.5 1"/>',
 bracelet:'<ellipse cx="12" cy="12" rx="9" ry="6"/><ellipse cx="12" cy="12" rx="5" ry="2.5"/><circle cx="12" cy="18" r="1"/>',
 case:'<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="10.5" cy="6" r="1.5"/>',
 charger:'<path d="M9 2v4M15 2v4M7 6h10v5a5 5 0 0 1-10 0zM12 16v3q0 3 4 3"/>',
 scooter:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17h5l3-7h3M14 10l-1-5h3M9 17l2-5h3"/>',
 gel:'<path d="M12 3q6 7 6 11a6 6 0 0 1-12 0q0-4 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
 tag:'<path d="M3 12V3h9l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 perfume:'<rect x="9" y="3" width="6" height="3" rx="1"/><path d="M10 6v3h4V6M12 13v4"/><rect x="5" y="9" width="14" height="12" rx="4"/>',
 headphones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
 fan:'<circle cx="12" cy="10" r="1.5"/><path d="M12 8.5C11 3 15 3 15 6s-2 2.5-3 2.5zM13.4 10.7C19 11 18 15 15.5 14s-1.5-2.5-2.1-3.3zM10.6 10.7C6 14 3 11 5.5 9.5s4 .3 5.1 1.2z"/><path d="M12 16v4M8 21h8"/>',
 speaker:'<rect x="6" y="2" width="12" height="20" rx="3"/><circle cx="12" cy="15" r="3.5"/><circle cx="12" cy="7" r="1"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14h4M3 14l1-6M21 14l-1-6"/>',
 backpack:'<path d="M8 6a4 4 0 0 1 8 0M6 8h12a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM9 14h6v4H9z"/>',
 shoe:'<path d="M3 17v-5l5-1 3 3h5c3 0 5 1 5 3v1H3zM3 20h18M8 11V8"/>',
 hat:'<path d="M4 15a8 8 0 0 1 16 0zM4 15h18l-2 2H4zM12 7V5"/>',
 bottle:'<path d="M10 2h4v3l2 3v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8l2-3zM8 12h8"/>',
 keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
 mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 3v6"/>',
 gamepad:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5M15 11h.01M18 14h.01"/>',
 lamp:'<path d="M7 3h10l3 8H4zM12 11v8M8 21h8"/>',
 book:'<path d="M3 5h8a1 1 0 0 1 1 1v14a2 2 0 0 0-2-2H3zM21 5h-8a1 1 0 0 0-1 1v14a2 2 0 0 1 2-2h7z"/>',
 phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 tv:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
 gift:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9C9 9 8 4 11 4c2 0 1 5 1 5zM12 9c3 0 4-5 1-5-2 0-1 5-1 5z"/>',
 ring:'<circle cx="12" cy="15" r="6"/><path d="M9 6l3-3 3 3-3 3z"/>',
 pen:'<path d="M4 20l1-4L17 4l3 3L8 19zM14 7l3 3"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
 shop:'<path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/>',
 laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
 card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
 wallet:'<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l2-3h12M16 14h2"/>',
 on:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 off:'<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>',
 truck:'<path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="6" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',
 check:'<path d="M4 12l5 5L20 6"/>', bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'
};
const ico = (n, s = 24) => `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };

// الأصوات (تتولّد بالكود بدون ملفات)
let AC, muted = ls("ss_mute") === "1";
function tone(f, d = .1, t = "square", v = .05, w = 0) {
  if (muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), s = AC.currentTime + w;
    o.type = t; o.frequency.value = f; o.connect(g); g.connect(AC.destination);
    g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + d); o.start(s); o.stop(s + d);
  } catch (e) {}
}
const sfx = {
  click: () => tone(520, .06),
  add: () => { tone(660, .08); tone(880, .1, "square", .05, .08); },
  ok: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .16, "triangle", .08, i * .1)),
  err: () => tone(150, .3, "sawtooth"),
  coin: () => { tone(988, .07); tone(1319, .2, "square", .05, .07); }
};
document.addEventListener("click", e => { if (e.target.closest("button")) sfx.click(); });

// Supabase
const sb = supabase.createClient(CONFIG.url, CONFIG.key);
let ME = null, UID = null;
const getBal = () => (ME ? ME.balance_cents : 0);
const fmt = c => "$" + (c / 100).toFixed(2);
function renderBal() { const e = document.getElementById("bal"); if (e) e.textContent = fmt(getBal()); }
function setMe(p) { if (p) { ME = p; renderBal(); } }
function toast(m, bad) {
  const t = document.getElementById("toast"); t.textContent = m; t.classList.add("show");
  if (bad) sfx.err(); clearTimeout(toast.i); toast.i = setTimeout(() => t.classList.remove("show"), 2800);
}
function modal(html) {
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = `<div class="box">${html}</div>`; document.body.appendChild(m); return m;
}
async function rpc(fn, args) { const r = await sb.rpc(fn, args); if (r.error) { toast(r.error.message, 1); return null; } return r.data; }
async function session() {
  let { data } = await sb.auth.getSession();
  if (!data.session) {
    const r = await sb.auth.signInAnonymously();
    if (r.error) { toast("فعّل Anonymous Sign-ins من إعدادات Supabase", 1); return null; }
    data = r.data;
  }
  UID = data.session.user.id; return data.session;
}
function askName() {
  return new Promise(res => {
    const m = modal(`<h2>مرحبا بيك في DzShop</h2><p>شنو اسمك؟</p><input id="nm" maxlength="20" autocomplete="off"><button class="go" id="okn">يلا ندخل</button>`);
    m.querySelector("#okn").onclick = async () => {
      const v = m.querySelector("#nm").value.trim(); if (!v) return toast("اكتب اسمك أول", 1);
      const r = await rpc("ensure_profile", { p_name: v }); if (r) { setMe(r); m.remove(); sfx.ok(); res(); }
    };
  });
}
function redeemUI() {
  const m = modal(`<h2>شحن بطاقة</h2><p>اكتب رمز البطاقة اللي أعطاك إياها أخوك</p><input id="cd" dir="ltr" maxlength="12" autocomplete="off"><button class="go" id="rd">اشحن</button><button id="cx">إلغاء</button>`);
  m.querySelector("#cx").onclick = () => m.remove();
  m.querySelector("#rd").onclick = async () => {
    const r = await rpc("redeem_card", { p_code: m.querySelector("#cd").value }); if (!r) return;
    const b = getBal(); setMe(r); m.remove(); sfx.ok(); toast(`انضاف ${fmt(getBal() - b)} لرصيدك`);
  };
}
async function topbar(a) {
  document.getElementById("top").innerHTML = `
   <a class="brand" href="index.html">${ico("shop", 26)}${CONFIG.shopName}</a>
   <nav><a href="index.html" class="${a == "shop" ? "on" : ""}">${ico("shop", 20)}المحل</a>
        <a href="work.html" class="${a == "work" ? "on" : ""}">${ico("laptop", 20)}اشتغل</a>
        <a href="sell.html" class="${a == "sell" ? "on" : ""}">${ico("tag", 20)}بيع</a>
        <a href="missions.html" class="${a == "missions" ? "on" : ""}">${ico("ball", 20)}التحديات</a>
        <a href="my.html" class="${a == "my" ? "on" : ""}">${ico("truck", 20)}طلباتي</a></nav>
   <div class="right"><button class="wallet" id="wl" aria-label="شحن بطاقة">${ico("wallet", 20)}<b id="bal">$0.00</b>${ico("card", 18)}</button>
   <button id="ac" class="round" aria-label="حسابي">${ico("user", 20)}</button>
   <button id="sn" class="round" aria-label="الصوت">${ico(muted ? "off" : "on", 20)}</button></div>`;
  document.getElementById("wl").onclick = redeemUI;
  document.getElementById("ac").onclick = accountUI;
  document.getElementById("sn").onclick = e => { muted = !muted; ls("ss_mute", muted ? "1" : "0"); e.currentTarget.innerHTML = ico(muted ? "off" : "on", 20); };
  if (!(await session())) return;
  const { data } = await sb.from("profiles").select("*").eq("id", UID).maybeSingle();
  if (data) setMe(data); else await askName();
  document.querySelectorAll(".who").forEach(e => e.textContent = ME ? ME.name : "");
}

async function accountUI() {
  const { data: { user } } = await sb.auth.getUser(), anon = !user || user.is_anonymous;
  const m = modal(anon ? `<h2>حسابي</h2><p>اربط حسابك بإيميل عشان ترجع رصيدك وطلباتك من أي جهاز.</p>
   <input id="a-e" type="email" dir="ltr" placeholder="الإيميل"><input id="a-p" type="password" dir="ltr" placeholder="باسورد (6 أحرف أو أكثر)">
   <button class="go" id="a-l">اربط حسابي</button><p style="margin-top:14px">عندك حساب مربوط من قبل؟</p><button id="a-s">سجّل دخول</button> <button id="a-x">إغلاق</button>`
   : `<h2>حسابي</h2><p dir="ltr">${user.email}</p><button id="a-o">تسجيل خروج</button> <button id="a-x">إغلاق</button>`);
  const g = s => m.querySelector(s); g("#a-x").onclick = () => m.remove();
  if (!anon) { g("#a-o").onclick = async () => { await sb.auth.signOut(); location.reload(); }; return; }
  g("#a-l").onclick = async () => {
    const r = await sb.auth.updateUser({ email: g("#a-e").value.trim(), password: g("#a-p").value });
    if (r.error) return toast(r.error.message, 1); sfx.ok(); toast("وصلك إيميل تأكيد، اضغط الرابط لإكمال الربط"); m.remove();
  };
  g("#a-s").onclick = async () => {
    const r = await sb.auth.signInWithPassword({ email: g("#a-e").value.trim(), password: g("#a-p").value });
    if (r.error) return toast("بيانات الدخول غلط", 1); location.reload();
  };
}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
