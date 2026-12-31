// Tautan bagikan profil NinoNime: https://ninokuu.id/ninonime/u/<kode>. Dilayani lewat 404.html (GitHub Pages tanpa rewrite).
// Android: buka aplikasi di profil itu; bila belum terpasang, Chrome membawa pengguna ke halaman unduh.
const m = location.pathname.match(/\/ninonime\/u\/([0-9a-f]{12})\/?$/i);
const FALLBACK = "https://ninokuu.id/ninonime/download";
const $ = (id) => document.getElementById(id);
const shared = location.pathname.match(/^\/([ci])\/([A-Za-z0-9_-]+)\/?$/);      // chapter komik: c/index.html; halaman Info: i/index.html
if (shared) location.replace("/" + shared[1] + "/#" + shared[2]);
else if (!m) {
  $("tag").textContent = "404";
  $("h").textContent = "Halaman tidak ditemukan";
  $("msg").textContent = "Alamat ini tidak ada di ninokuu.id.";
  $("open").href = "/";
  $("openT").textContent = "Ke beranda";
  $("dl").hidden = true;
  if ($("badge")) $("badge").hidden = true;
} else {
  const code = m[1].toLowerCase();
  const android = /android/i.test(navigator.userAgent);
  const intent = `intent://u/${code}#Intent;scheme=ninonime;package=com.ninonime.app;S.browser_fallback_url=${encodeURIComponent(FALLBACK)};end`;
  $("open").href = android ? intent : `ninonime://u/${code}`;
  if (android) location.href = intent;
  else $("msg").textContent = "Buka tautan ini dari HP Android yang punya aplikasi NinoNime.";
}
