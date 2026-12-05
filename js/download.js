// Tombol unduh (Ninokuu dan NinoNime): satu ketukan = satu unduhan; versi & ukuran diambil dari rilis GitHub "apk-terbaru".
// Bila GitHub tak terjangkau, halaman tetap berfungsi dengan teks bawaan.
const REPO = "Rexxaply/NinoKuu-Manga";
const REPO_NN = "Rexxaply/Rexxaply-NinoNime-Android";
const DL_PREFIX = `https://github.com/${REPO}/releases/download/`;

// info rilis NinoNime ke teks meta (hanya dari repo resmi); gagal = teks bawaan tetap
function metaNinonime() {
  fetch(`https://api.github.com/repos/${REPO_NN}/releases/tags/apk-terbaru`, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (!j) return;
      const v = (String(j.name || "").match(/v(\d+\.\d+\.\d+)/) || [])[1];
      const a = (j.assets || []).find((x) => /\.apk$/i.test(x.name) && String(x.browser_download_url).startsWith(`https://github.com/${REPO_NN}/releases/download/`));
      if (!a) return;
      const mb = (a.size / 1048576).toFixed(1).replace(".", ",") + " MB";
      const line = [v && "Versi " + v, mb].filter(Boolean).join(" · ");
      document.querySelectorAll("[data-meta-nn]").forEach((el) => { el.textContent = line; });
    })
    .catch(() => {});
}

export function initDownload() {
  const btn = document.getElementById("dl-btn");
  const txt = document.getElementById("dl-txt");
  btn.addEventListener("click", (e) => {
    if (btn.classList.contains("busy")) { e.preventDefault(); return; }
    btn.classList.add("busy");
    txt.textContent = "Unduhan dimulai…";
    setTimeout(() => { btn.classList.remove("busy"); txt.textContent = "Unduh lagi"; }, 8000);
  });

  const nn = document.getElementById("dl-btn-nn"), nnTxt = document.getElementById("dl-txt-nn");
  if (nn && nnTxt) nn.addEventListener("click", (e) => {
    if (nn.classList.contains("busy")) { e.preventDefault(); return; }
    nn.classList.add("busy");
    nnTxt.textContent = "Unduhan dimulai…";
    setTimeout(() => { nn.classList.remove("busy"); nnTxt.textContent = "Unduh lagi"; }, 8000);
  });
  metaNinonime();

  fetch(`https://api.github.com/repos/${REPO}/releases/tags/apk-terbaru`, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (!j) return;
      const v = (String(j.name || "").match(/v(\d+\.\d+\.\d+)/) || [])[1];
      const a = (j.assets || []).find((x) => /\.apk$/i.test(x.name) && String(x.browser_download_url).startsWith(DL_PREFIX));
      if (!a) return; // bukan dari repo resmi: abaikan
      const mb = (a.size / 1048576).toFixed(1).replace(".", ",") + " MB";
      const line = [v && "Versi " + v, mb].filter(Boolean).join(" · ");
      document.querySelectorAll("[data-meta]").forEach((el) => { el.textContent = line; });
      const d = String(a.digest || "").replace(/^sha256:/, "");
      if (/^[0-9a-f]{64}$/.test(d)) {
        const el = document.getElementById("sha");
        el.textContent = "SHA-256 ninokuu.apk: " + d.slice(0, 8) + "…" + d.slice(-8);
        el.hidden = false;
      }
    })
    .catch(() => {});
}
