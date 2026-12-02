// Daftar fitur di samping ponsel.
// Laptop: fitur yang sedang di tengah layar mengganti isi ponsel saat digulir (scrollytelling).
// Tablet & HP: kartu fitur diketuk → ponsel berganti layar dan digulir ke pandangan bila tertutup.
import { reduceMotion } from "../util.js";

export function initFeatures(list, phone) {
  const items = [...list.querySelectorAll(".feat")];
  const wide = window.matchMedia("(min-width: 961px)");
  let lockUntil = 0;

  const mark = (name) => items.forEach((it) => it.classList.toggle("on", it.dataset.screen === name));

  phone.onChange((view) => mark(view));
  mark(phone.view);

  items.forEach((it) => it.querySelector("button").addEventListener("click", () => {
    lockUntil = performance.now() + 900; // jangan langsung ditimpa pengamat gulir
    phone.show(it.dataset.screen);
    if (!wide.matches) {
      const ph = document.getElementById("phone");
      const r = ph.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight) {
        window.scrollTo({ top: window.scrollY + r.top - 90, behavior: reduceMotion() ? "auto" : "smooth" });
      }
    }
  }));

  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    if (!wide.matches || performance.now() < lockUntil) return;
    for (const en of entries) {
      if (en.isIntersecting) phone.show(en.target.dataset.screen);
    }
  }, { rootMargin: "-48% 0px -48% 0px" });
  items.forEach((it) => io.observe(it));
}
