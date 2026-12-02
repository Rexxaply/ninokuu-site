// Alat bersama halaman pendukung. Pengaturan tiap halaman dibaca dari atribut data-* di <body>.
export const $ = (id) => document.getElementById(id);
export const cfg = document.body.dataset;

export const ICON_OK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
export const ICON_X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Parameter dari Supabase (#access_token=… / #error=…). Langsung dihapus dari alamat supaya tidak tersimpan di riwayat. */
export function takeParams() {
  const q = new URLSearchParams(location.hash.slice(1) || location.search.slice(1));
  if (location.hash || location.search) history.replaceState(null, "", location.pathname);
  return q;
}

/** Tampilkan status gagal (badge silang, latar sedikit berubah). */
export function markError() {
  document.body.classList.add("err");
  const b = $("badge");
  if (b) { b.innerHTML = ICON_X; b.hidden = false; }
}

/** Bila aplikasi tidak terbuka dalam 1,5 detik setelah tombol diketuk, tampilkan petunjuk. */
export function hintIfNotOpened(link, hint) {
  if (!link || !hint) return;
  link.addEventListener("click", () => {
    const t = setTimeout(() => { hint.hidden = false; }, 1500);
    document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(t); }, { once: true });
  });
}
