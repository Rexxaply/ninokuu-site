// Isi tiap layar demo (HTML). Interaksinya diikat di phone.js lewat atribut data-act.
import { COMICS, byId, LIBRARY, HISTORY } from "./data.js";
import { cover } from "./covers.js";
import { icon } from "./icons.js";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const img = (c, cls = "cover") => `<img class="${cls}" src="${cover(c)}" alt="" draggable="false">`;

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 18 ? "Selamat sore" : "Selamat malam";
}

export function home() {
  const resume = byId(HISTORY[0].id);
  const top = [...COMICS].sort((a, b) => (a.id * 7) % 12 - (b.id * 7) % 12).slice(0, 10);
  return `
  <div class="a-top">
    <div class="a-hello"><small>Halo, Pembaca</small>${greeting()}</div>
    <button class="a-icon" data-act="toast" data-msg="2 chapter baru dari koleksimu" aria-label="Notifikasi">${icon("bell", 19)}<span class="badge"></span></button>
  </div>
  <button class="resume" data-act="read" data-id="${resume.id}">
    ${img(resume)}
    <span style="flex:1;min-width:0"><span class="mu">Lanjut baca</span><b>${esc(resume.t)}</b><span class="mu">Ch. ${HISTORY[0].ch} · ${HISTORY[0].page}</span><span class="bar"><i style="width:62%"></i></span></span>
    <span class="go">${icon("play", 14)}</span>
  </button>
  <div class="a-h">Top 10 hari ini <span>Geser →</span></div>
  <div class="top10">${top.map((c, i) => `<button class="t-card ${i === 0 ? "r1" : ""}" data-act="read" data-id="${c.id}">${img(c)}<span class="rank">${i + 1}</span><p>${esc(c.t)}</p></button>`).join("")}</div>
  <div class="a-h">Rilis terbaru <span>Semua sumber</span></div>
  <div class="rows">${COMICS.slice(0, 7).map((c) => `<button class="row" data-act="read" data-id="${c.id}">${img(c)}<span style="min-width:0"><b>${esc(c.t)}</b><span class="mu"><span class="dot-s" style="background:${c.src}"></span>${c.type} · Ch. ${c.ch} · ${c.ago}</span></span>${c.id % 3 === 1 ? '<span class="new-t">BARU</span>' : ""}</button>`).join("")}</div>`;
}

export function search() {
  return `
  <div class="a-title">Cari</div>
  <div class="search">${icon("search", 17)}<span class="q" id="q"></span><span class="caret"></span></div>
  <div class="seg" role="group" aria-label="Jenis">${["Semua", "Manga", "Manhwa", "Manhua"].map((t, i) => `<button data-act="filter" data-v="${t}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>
  <div class="grid3" id="results">${results("Semua", "")}</div>`;
}

export function results(type, q) {
  const list = COMICS.filter((c) => (type === "Semua" || c.type === type) && c.t.toLowerCase().includes(q.toLowerCase()));
  if (!list.length) return `<p class="empty" style="grid-column:1/-1">Tidak ada hasil</p>`;
  return list.map((c, i) => `<button class="g-item" style="animation-delay:${i * 30}ms" data-act="read" data-id="${c.id}">${img(c)}<span class="type">${c.type}</span><p>${esc(c.t)}</p></button>`).join("");
}

export function fav(state) {
  const tab = state.favTab;
  const seg = `<div class="seg" role="group" aria-label="Koleksi atau riwayat">${["Koleksi", "Riwayat"].map((t) => `<button data-act="favtab" data-v="${t}" aria-pressed="${t === tab}">${t}</button>`).join("")}</div>`;
  if (tab === "Riwayat") {
    return `<div class="a-title">Koleksi</div>${seg}<div class="rows">${HISTORY.map((h) => { const c = byId(h.id); return `<button class="row" data-act="read" data-id="${c.id}">${img(c)}<span style="min-width:0"><b>${esc(c.t)}</b><span class="mu">${icon("clock", 12, 2)} Ch. ${h.ch} · ${h.page}</span></span></button>`; }).join("")}</div>`;
  }
  return `<div class="a-title">Koleksi</div>${seg}
  <div class="grid3">${state.library.map((l) => { const c = byId(l.id); return `<div class="g-item">
    <button class="g-open" data-act="read" data-id="${c.id}">${img(c)}<p>${esc(c.t)}</p></button>
    ${l.fresh ? '<span class="newb">NEW</span>' : ""}
    <button class="bell ${l.bell ? "on" : ""}" data-act="bell" data-id="${c.id}" aria-label="Lonceng chapter baru" aria-pressed="${l.bell}">${icon("bell", 14, 2.1)}</button>
  </div>`; }).join("")}</div>`;
}

export function reader(c, chapter, pages) {
  return `
  <div class="r-prog" id="rprog"></div>
  <div class="r-top">
    <button class="r-btn" data-act="back" aria-label="Kembali">${icon("back", 18, 2.2)}</button>
    <span style="min-width:0"><b>${esc(c.t)}</b><span class="mu">Chapter ${chapter}</span></span>
  </div>
  <div class="r-pages" id="rpages" data-act="tapread">${pages.map((p) => `<img src="${p}" alt="" draggable="false">`).join("")}</div>
  <div class="r-bot">
    <button class="r-btn" id="auto" data-act="auto">${icon("play", 14)}<span>Gulir otomatis</span></button>
    <div class="speed" role="group" aria-label="Kecepatan">${[1, 2, 3].map((s) => `<button data-act="speed" data-v="${s}" aria-pressed="${s === 2}">${s}x</button>`).join("")}</div>
  </div>`;
}

export function more(state) {
  return `
  <div class="a-title">Lainnya</div>
  <div class="me">
    <div class="ring" id="ring" style="--p:${state.exp}"><span><b>24</b>Level</span></div>
    <div style="min-width:0"><b style="font-size:15px">Pembaca</b><br><span class="rank-t">Penjelajah</span>
      <div class="streak">${icon("flame", 14, 2)} Streak 12 hari</div></div>
  </div>
  <div class="group">
    <button class="mrow" data-act="exp"><span class="ic">${icon("play", 15)}</span><span><b>Baca 1 chapter</b><span class="mu">Ketuk untuk menambah EXP</span></span></button>
    <button class="mrow" data-act="toast" data-msg="Rekap 7 hari: 86 chapter dibaca"><span class="ic">${icon("share", 17)}</span><span><b>Rekap bacaan</b><span class="mu">7 &amp; 30 hari · bagikan sebagai gambar</span></span></button>
    <button class="mrow" data-act="saver" aria-pressed="${state.saver}"><span class="ic">${icon("leaf", 17)}</span><span><b>Hemat kuota</b><span class="mu">Halaman lebih ringan saat membaca</span></span><span class="sw ${state.saver ? "on" : ""}"></span></button>
    <button class="mrow" data-act="toast" data-msg="Mode baca, gulir otomatis, tampilan"><span class="ic">${icon("sliders", 17)}</span><span><b>Pengaturan</b><span class="mu">Mode baca · gulir otomatis · tampilan</span></span></button>
  </div>`;
}
