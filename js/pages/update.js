// Halaman pembaruan: versi, ukuran, tanggal, dan catatan rilis dari GitHub (tag apk-terbaru).
// Tanpa GitHub halaman tetap berfungsi; bila rilisnya belum ada (404), tombol unduh dinonaktifkan.
import { $, cfg, esc, hintIfNotOpened } from "./common.js";

const REPO = cfg.repo, APP = cfg.app;
const PREFIX = `https://github.com/${REPO}/releases/download/`;

// satu ketukan = satu unduhan
const btn = $("dl"), txt = $("dlt");
btn.addEventListener("click", (e) => {
  if (btn.classList.contains("busy") || btn.getAttribute("aria-disabled") === "true") { e.preventDefault(); return; }
  btn.classList.add("busy"); txt.textContent = "Unduhan dimulai…";
  setTimeout(() => { btn.classList.remove("busy"); txt.textContent = "Unduh lagi"; }, 8000);
});

function notYet() {
  $("tag").textContent = "Segera hadir";
  $("ver").textContent = APP + " belum dirilis";
  $("sub").textContent = "Belum ada versi yang bisa diunduh. Pantau ninokuu.site untuk kabar peluncurannya.";
  btn.classList.add("disabled"); btn.classList.remove("primary");
  btn.setAttribute("aria-disabled", "true"); btn.removeAttribute("href");
  txt.textContent = "Belum tersedia";
}

// catatan rilis → poin. Baris berbentuk daftar ("- …") dipakai utuh; baris pesan commit "vX.Y.Z: a, b (c), d"
// dipecah di koma yang tidak berada di dalam kurung.
const VER = /^(Dev )?v\d+(\.\d+)+(-\w+)?( dari cabang \w+)?\s*[:\-–]\s*/i;
function notesOf(body) {
  const lines = String(body || "").split(/\r?\n/).map((x) => x.trim())
    .filter((x) => x && !/^(Co-Authored-By|Claude-Session|Dibangun otomatis|Unduh |Pembaruan bisa)/i.test(x));
  const pts = [];
  for (const l of lines.slice(0, 8)) {
    if (!VER.test(l)) { pts.push(l.replace(/^[-•*]\s*/, "")); continue; }
    let depth = 0, cur = "";
    for (const ch of l.replace(VER, "")) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && depth === 0) { pts.push(cur); cur = ""; } else cur += ch; }
    pts.push(cur);
  }
  return pts.map((x) => x.trim()).filter(Boolean).slice(0, 10).map((x) => x[0].toUpperCase() + x.slice(1));
}

fetch(`https://api.github.com/repos/${REPO}/releases/tags/apk-terbaru`, { headers: { Accept: "application/vnd.github+json" } })
  .then((r) => { if (r.status === 404) { notYet(); return null; } return r.ok ? r.json() : null; })
  .then((j) => {
    if (!j) return;
    const v = (String(j.name || "").match(/v(\d+(?:\.\d+)+)/) || [])[1];
    if (v) $("ver").textContent = `${APP} v${v}`;
    const a = (j.assets || []).find((x) => /\.apk$/i.test(x.name) && String(x.browser_download_url).startsWith(PREFIX));
    if (!a) return; // bukan dari repo resmi: abaikan
    const mb = (a.size / 1048576).toFixed(1).replace(".", ",") + " MB";
    const tgl = j.published_at ? new Date(j.published_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "";
    $("meta").textContent = [mb, tgl && "dirilis " + tgl].filter(Boolean).join(" · ");
    const pts = notesOf(j.body);
    if (pts.length) { $("notes").innerHTML = pts.map((x) => "<li>" + esc(x) + "</li>").join(""); $("newCard").hidden = false; }
  })
  .catch(() => {});

hintIfNotOpened($("open"), $("hint"));
