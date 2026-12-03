const CONFIG = {
  shopName: "DzShop",
  cats: ["إلكترونيات", "أزياء", "إكسسوارات", "ألعاب", "أغراض"],   // أقسام المحل
  url: "https://rcywmypdqgqkfrsnmqfz.supabase.co",
  key: "sb_publishable_AxZfJ9KJezfnQ7Or3Bgm7g_rUKjUGAD"   // المفتاح العام (publishable) آمن بالموقع. لا تحط secret key أبداً
};
/* ===== خطوات التشغيل =====
1) Supabase ← Authentication ← Users ← Add user (إيميلك وباسوردك، مع Auto Confirm) = دخولك لـ admin.html
2) Authentication ← Sign In / Providers ← فعّل Allow anonymous sign-ins
3) افتح ملف supabase.sql، غيّر YOU@MAIL.COM لإيميلك بالسطر الأول، ثم الصقه بـ SQL Editor ← Run
4) ارفع الملفات للمستودع. المنتجات والإدارة كلها من admin.html */
