// Parallax ringan: elemen ber-data-depth bergeser saat halaman di-scroll (bulatan latar lebih lambat dari isi).
// Mati bila pengguna memilih "kurangi gerakan".
const els = [...document.querySelectorAll("[data-depth]")];
const mq = matchMedia("(prefers-reduced-motion: reduce)");
let raf = 0;

function paint() {
  raf = 0;
  const y = mq.matches ? 0 : scrollY;
  for (const el of els) el.style.transform = `translate3d(0, ${(y * Number(el.dataset.depth)).toFixed(1)}px, 0)`;
}
function queue() { if (!raf) raf = requestAnimationFrame(paint); }

if (els.length) {
  addEventListener("scroll", queue, { passive: true });
  mq.addEventListener("change", queue);
  paint();
}
