// Pengendali ponsel demo: tab, perpindahan layar, pembaca dengan gulir otomatis, dan toast.
import * as S from "./screens.js";
import { byId, LIBRARY } from "./data.js";
import { page } from "./pages.js";
import { icon } from "./icons.js";
import { reduceMotion } from "../util.js";

const TABS = [["home", "Beranda"], ["search", "Cari"], ["fav", "Koleksi"], ["more", "Lainnya"]];
const TYPE_QUERY = "Langit";

export function initDemo(phone) {
  const screen = phone.querySelector("#screen");
  const tabbar = phone.querySelector("#tabbar");
  const state = { tab: "home", view: "home", favTab: "Koleksi", library: LIBRARY.map((l) => ({ ...l })), exp: 64, saver: true, filter: "Semua", q: "" };
  const listeners = new Set();
  let viewEl = null, auto = null, speed = 2, typing = null, lastRead = 1;

  tabbar.innerHTML = TABS.map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${k === "home"}">${icon(k, 20)}<span>${n}</span></button>`).join("");

  function emit() { listeners.forEach((f) => f(state.view)); }

  function mount(html, cls = "") {
    stopAuto(); clearInterval(typing);
    const v = document.createElement("div");
    v.className = "view " + cls;
    v.innerHTML = html;
    if (viewEl) {
      const old = viewEl;
      old.classList.add("out");
      setTimeout(() => old.remove(), 260);
    }
    screen.appendChild(v);
    viewEl = v;
    return v;
  }

  function setTabs(active) {
    tabbar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === active)));
  }

  function show(name, opts = {}) {
    if (name === state.view && !opts.force) return;
    if (name === "reader") return openReader(opts.id || lastRead);
    state.view = name; state.tab = name;
    tabbar.classList.remove("hidden");
    setTabs(name);
    if (name === "home") mount(S.home());
    if (name === "search") { mount(S.search()); startTyping(); }
    if (name === "fav") mount(S.fav(state));
    if (name === "more") mount(S.more(state));
    emit();
  }

  // pencarian: ketik otomatis sebagai contoh, hasil tersaring per huruf
  function startTyping() {
    state.q = ""; state.filter = "Semua";
    if (reduceMotion()) { state.q = TYPE_QUERY; refreshResults(); return; }
    let i = 0;
    setTimeout(() => {
      typing = setInterval(() => {
        i++; state.q = TYPE_QUERY.slice(0, i); refreshResults();
        if (i >= TYPE_QUERY.length) clearInterval(typing);
      }, 160);
    }, 500);
  }
  function refreshResults() {
    const q = viewEl.querySelector("#q"), r = viewEl.querySelector("#results");
    if (q) q.textContent = state.q || "";
    if (r) r.innerHTML = S.results(state.filter, state.q);
  }

  function openReader(id) {
    const c = byId(id) || byId(1);
    lastRead = c.id;
    state.view = "reader";
    tabbar.classList.add("hidden");
    const tint = ["#E25454", "#F2B33D", "#6FD0FF", "#C49BFF", "#5DD39E"][c.id % 5];
    const pages = [0, 1, 2, 3, 4, 5].map((i) => page(c.id * 3 + i, tint));
    const v = mount(S.reader(c, c.ch, pages), "reader");
    const box = v.querySelector("#rpages"), prog = v.querySelector("#rprog");
    box.addEventListener("scroll", () => {
      const p = box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight);
      prog.style.width = (p * 100).toFixed(1) + "%";
    }, { passive: true });
    // gulir otomatis langsung menyala sebentar setelah masuk, supaya fiturnya terlihat
    if (!reduceMotion()) setTimeout(() => { if (viewEl === v && !auto) toggleAuto(); }, 900);
    emit();
  }

  function toggleAuto() {
    const box = viewEl?.querySelector("#rpages"), btn = viewEl?.querySelector("#auto");
    if (!box) return;
    if (auto) { stopAuto(); return; }
    let last = performance.now(), acc = box.scrollTop;
    const step = (t) => {
      const dt = Math.min(64, t - last); last = t;
      acc += dt * 0.028 * speed;
      box.scrollTop = acc;
      if (box.scrollTop + box.clientHeight >= box.scrollHeight - 1) { stopAuto(); toast("Akhir chapter"); return; }
      auto = requestAnimationFrame(step);
    };
    auto = requestAnimationFrame(step);
    btn.classList.add("on");
    btn.innerHTML = `${icon("pause", 14)}<span>Jeda</span>`;
    viewEl.classList.add("hide-hint");
  }
  function stopAuto() {
    if (auto) cancelAnimationFrame(auto);
    auto = null;
    const btn = viewEl?.querySelector("#auto");
    if (btn) { btn.classList.remove("on"); btn.innerHTML = `${icon("play", 14)}<span>Gulir otomatis</span>`; }
  }

  function toast(msg) {
    phone.querySelectorAll(".toast").forEach((t) => t.remove());
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    phone.appendChild(t);
    setTimeout(() => { t.classList.add("go"); setTimeout(() => t.remove(), 300); }, 1600);
  }

  // semua ketukan di dalam ponsel
  phone.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tab]");
    if (tab) { show(tab.dataset.tab); return; }
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    if (act === "read") openReader(el.dataset.id);
    else if (act === "back") show(state.tab, { force: true });
    else if (act === "auto") toggleAuto();
    else if (act === "speed") { speed = Number(el.dataset.v); el.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === el))); }
    else if (act === "tapread") { if (auto) stopAuto(); else viewEl.classList.toggle("hide"); }
    else if (act === "toast") toast(el.dataset.msg);
    else if (act === "filter") {
      state.filter = el.dataset.v;
      el.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === el)));
      refreshResults();
    } else if (act === "favtab") { state.favTab = el.dataset.v; viewEl.innerHTML = S.fav(state); }
    else if (act === "bell") {
      const l = state.library.find((x) => x.id === Number(el.dataset.id));
      l.bell = !l.bell;
      el.classList.toggle("on", l.bell); el.setAttribute("aria-pressed", String(l.bell));
      toast(l.bell ? "Lonceng dipasang: kamu dapat kabar chapter baru" : "Lonceng dilepas");
    } else if (act === "exp") {
      state.exp = state.exp >= 96 ? 12 : state.exp + 8;
      viewEl.querySelector("#ring").style.setProperty("--p", state.exp);
      toast("+20 EXP");
    } else if (act === "saver") {
      state.saver = !state.saver;
      el.querySelector(".sw").classList.toggle("on", state.saver);
      el.setAttribute("aria-pressed", String(state.saver));
      toast(state.saver ? "Hemat kuota aktif" : "Hemat kuota mati");
    }
  });

  show("home", { force: true });

  return {
    show: (name) => show(name),
    onChange: (f) => listeners.add(f),
    get view() { return state.view; },
  };
}
