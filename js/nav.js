// Navigasi tunggal: tiap tautan menggulung halus ke bagiannya (tanpa pindah halaman), penanda aktif mengikuti posisi gulir.
import { reduceMotion } from "./util.js";

const IDS = ["beranda", "demo", "download"];

export function initNav() {
  const nav = document.getElementById("nav");
  const links = [...nav.querySelectorAll(".links a")];
  const pill = nav.querySelector(".pill");
  let current = "";
  let pending = "", pendingTimer = 0; // perubahan dari gulir manual ditahan sebentar: bila kembali dalam sekejap (getaran), diabaikan
  let lockUntil = 0; // selama gulir otomatis berjalan, penanda tidak ikut singgah di bagian yang dilewati

  const offset = () => nav.offsetHeight + 24;

  function movePill(a) {
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  }

  function setActive(id) {
    if (id === current) return;
    clearTimeout(pendingTimer); pending = "";
    current = id;
    for (const a of links) {
      const on = a.dataset.go === id;
      a.setAttribute("aria-current", on ? "true" : "false");
      if (on) movePill(a);
    }
  }

  // gulir ke bagian; Beranda selalu ke paling atas
  function go(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = id === "beranda" ? 0 : el.getBoundingClientRect().top + window.scrollY - offset() + 8;
    lockUntil = performance.now() + 1400;
    window.scrollTo({ top, behavior: reduceMotion() ? "auto" : "smooth" });
    try { history.replaceState(null, "", "#" + id); } catch { /* bingkai pratinjau bisa menolak */ }
    setActive(id);
    if (id === "download") {
      // sorot kartu Ninokuu sesaat setelah tiba
      const card = document.querySelector(".app.live");
      setTimeout(() => { card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash"); }, reduceMotion() ? 0 : 650);
    }
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]");
    if (!a) return;
    e.preventDefault();
    go(a.dataset.go);
  });

  // bagian aktif = yang melewati garis 40% tinggi layar
  // sentuhan/roda dari pengguna langsung melepas kunci
  const release = () => { lockUntil = 0; };
  window.addEventListener("touchstart", release, { passive: true });
  window.addEventListener("wheel", release, { passive: true });
  window.addEventListener("scrollend", () => { lockUntil = 0; onScroll(); });
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      nav.classList.toggle("scrolled", window.scrollY > 8);
      if (performance.now() < lockUntil) return;
      const line = window.innerHeight * 0.4;
      let id = IDS[0];
      for (const s of IDS) {
        const el = document.getElementById(s);
        if (el && el.getBoundingClientRect().top <= line) id = s;
      }
      // di dasar halaman, Download selalu aktif
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) id = IDS[IDS.length - 1];
      if (id === current) { clearTimeout(pendingTimer); pending = ""; return; }
      if (id === pending) return;
      pending = id;
      clearTimeout(pendingTimer);
      pendingTimer = setTimeout(() => setActive(id), 140);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { const a = links.find((x) => x.dataset.go === current); if (a) movePill(a); onScroll(); });
  document.fonts?.ready.then(() => { const a = links.find((x) => x.dataset.go === current); if (a) movePill(a); });

  setActive(IDS[0]);
  movePill(links[0]);
  const start = location.hash.slice(1);
  if (IDS.includes(start) && start !== "beranda") setTimeout(() => go(start), 60);
  onScroll();
}
