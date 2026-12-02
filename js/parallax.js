// Parallax: lapisan [data-depth] bergeser lebih cepat/lambat dari halaman saat digulir,
// dan [data-tilt] ikut condong mengikuti kursor (hanya perangkat dengan mouse).
import { reduceMotion, finePointer, lerp } from "./util.js";

export function initParallax() {
  if (reduceMotion()) return;
  const layers = [...document.querySelectorAll("[data-depth]")].map((el) => ({
    el, depth: Math.abs(parseFloat(el.dataset.depth) || 0), depthM: el.dataset.depthM ? parseFloat(el.dataset.depthM) : null, tilt: parseFloat(el.dataset.tilt) || 0, inHero: !!el.closest(".hero"),
  }));
  const floaters = [...document.querySelectorAll("[data-depth-local]")].map((el) => ({ el, depth: parseFloat(el.dataset.depthLocal) || 0 }));
  const hero = document.querySelector(".hero");
  const art = document.querySelector(".hero-art");

  // posisi kursor dihaluskan supaya gerakannya lembut
  let smooth = 0.5;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (finePointer()) {
    window.addEventListener("pointermove", (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { mouse.tx = 0; mouse.ty = 0; });
  }

  function frame() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    mouse.x = lerp(mouse.x, mouse.tx, 0.08);
    mouse.y = lerp(mouse.y, mouse.ty, 0.08);
    const heroVisible = y < (hero?.offsetHeight || vh) * 1.6;
    const stacked = window.innerWidth <= 960;

    // layar sempit: gambar ada di bawah teks, jadi lapisan digeser menurut posisi gambar di layar
    // (turun saat baru muncul, naik saat keluar), bukan menurut jarak gulir total. Selisih kecepatan antar lapisan terlihat jelas,
    // tapi lapisan tidak pernah naik menutupi teks/tombol.
    let s = 0.5;
    if (stacked && art) {
      const r = art.getBoundingClientRect();
      s = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    }
    // dihaluskan seperti kursor di laptop: lapisan menyusul pelan, tidak kaku mengikuti jari
    smooth = lerp(smooth, s, 0.14);
    const k = 0.5 - smooth;
    let i = 0;
    for (const l of layers) {
      if (l.inHero && !heroVisible) continue;
      let tx, ty, rot = 0;
      if (stacked) {
        const dd = l.depthM ?? l.depth * 1.5;
        const dir = i++ % 2 ? 1 : -1; // lapisan bergantian ke kiri/kanan agar terasa berdimensi
        ty = k * 560 * dd;
        tx = k * 120 * dd * dir;
        rot = k * 14 * dd * dir;
      } else {
        ty = -y * l.depth + mouse.y * l.tilt * 0.6;
        tx = mouse.x * l.tilt;
      }
      l.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    }
    for (const f of floaters) {
      const r = f.el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const d = (r.top + r.height / 2 - vh / 2) * f.depth;
      f.el.style.transform = `translate3d(0, ${d.toFixed(2)}px, 0)`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
