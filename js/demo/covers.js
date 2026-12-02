// Sampul komik buatan (SVG) untuk judul fiktif di demo: gradasi + motif sederhana + judul.
const PAL = [
  ["#1B3A6B", "#F59E7B", "#FFE2B8"], ["#2A0F1D", "#C2410C", "#FCD34D"], ["#0F172A", "#4338CA", "#C4B5FD"],
  ["#020617", "#0E7490", "#F472B6"], ["#3B1F0E", "#D97706", "#FEF3C7"], ["#1C1917", "#B91C1C", "#FBBF24"],
  ["#111827", "#475569", "#E2E8F0"], ["#052E2B", "#0F766E", "#A7F3D0"], ["#172554", "#1D4ED8", "#FDE68A"],
  ["#1E1B4B", "#7C3AED", "#F9A8D4"], ["#2B0A0A", "#DC2626", "#FDBA74"], ["#1A1033", "#6D28D9", "#FDE047"],
];

const MOTIF = [
  (a) => `<circle cx="100" cy="150" r="58" fill="${a}" opacity=".9"/><path d="M0 190 Q60 160 100 182 T200 176 V300 H0Z" fill="#000" opacity=".35"/><path d="M20 120 h50 M120 96 h60" stroke="${a}" stroke-width="6" stroke-linecap="round" opacity=".5"/>`,
  (a) => `<path d="M40 250 L150 40" stroke="${a}" stroke-width="7" stroke-linecap="round"/><path d="M160 250 L50 40" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/><circle cx="100" cy="145" r="16" fill="${a}"/>`,
  (a) => `${[...Array(9)].map((_, i) => `<path d="M${20 + i * 21} ${20 + (i % 3) * 30} l-26 44" stroke="${a}" stroke-width="2.4" stroke-linecap="round" opacity="${0.4 + (i % 3) * 0.2}"/>`).join("")}<path d="M30 230 V170 l40 -30 40 30 V230 M110 230 V150 l30 -24 30 24 V230" fill="#000" opacity=".4"/>`,
  (a) => `${[18, 46, 70, 104, 128, 158].map((x, i) => `<rect x="${x}" y="${130 - (i % 3) * 30}" width="24" height="${170 + (i % 3) * 30}" fill="#000" opacity=".5"/><rect x="${x + 6}" y="${150 - (i % 3) * 30}" width="5" height="5" fill="${a}"/>`).join("")}<circle cx="150" cy="70" r="22" fill="${a}" opacity=".85"/>`,
  (a) => `<path d="M48 170 h104 a52 52 0 0 1 -104 0Z" fill="#fff" opacity=".92"/><path d="M78 150 q-10 -20 0 -40 M100 150 q-10 -24 0 -50 M122 150 q-10 -20 0 -40" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  (a) => `<ellipse cx="100" cy="200" rx="96" ry="40" fill="none" stroke="${a}" stroke-width="5"/><ellipse cx="100" cy="200" rx="60" ry="22" fill="#000" opacity=".35"/><path d="M100 60 L120 150 H80Z" fill="${a}"/>`,
  (a) => `${[0, 1, 2, 3].map((i) => `<path d="M-10 ${120 + i * 36} Q60 ${100 + i * 36} 110 ${124 + i * 36} T210 ${118 + i * 36}" stroke="${a}" stroke-width="10" fill="none" opacity="${0.18 + i * 0.12}" stroke-linecap="round"/>`).join("")}<circle cx="82" cy="104" r="5" fill="${a}"/><circle cx="118" cy="104" r="5" fill="${a}"/>`,
  (a) => `<path d="M0 230 L60 120 L100 190 L140 90 L200 210 V300 H0Z" fill="#000" opacity=".45"/><circle cx="140" cy="84" r="30" fill="none" stroke="${a}" stroke-width="4"/><circle cx="140" cy="84" r="46" fill="none" stroke="${a}" stroke-width="2" opacity=".5"/>`,
  (a) => `<circle cx="88" cy="120" r="44" fill="none" stroke="${a}" stroke-width="9"/><path d="M120 152 L168 200" stroke="${a}" stroke-width="12" stroke-linecap="round"/><circle cx="88" cy="120" r="30" fill="#fff" opacity=".12"/>`,
  (a) => `<path d="M0 210 H60 V180 H110 V200 H160 V170 H200 V300 H0Z" fill="#000" opacity=".5"/><path d="M60 140 l18 -22 14 10 20 -14" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="112" cy="98" r="9" fill="${a}"/>`,
  (a) => `<path d="M20 230 C40 120 160 210 150 110 S70 60 120 30" stroke="${a}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M120 30 l14 -8 -2 16Z" fill="${a}"/>`,
  (a) => `<path d="M100 50 L140 170 H60Z" fill="#000" opacity=".5"/><path d="M50 170 h100" stroke="#000" stroke-width="10" opacity=".5" stroke-linecap="round"/>${[[40, 70], [160, 60], [150, 120], [36, 130]].map(([x, y]) => `<path d="M${x} ${y - 7} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" fill="${a}"/>`).join("")}`,
];

// pecah judul jadi maks 3 baris pendek
function lines(t) {
  const words = t.split(" "), out = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 12 && cur) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out.slice(0, 3);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const cache = new Map();

export function cover(comic) {
  if (cache.has(comic.id)) return cache.get(comic.id);
  const [b1, b2, a] = PAL[comic.art % PAL.length];
  const ls = lines(comic.t);
  const y0 = 286 - ls.length * 24;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b2}"/><stop offset="1" stop-color="${b1}"/></linearGradient>
<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></linearGradient></defs>
<rect width="200" height="300" fill="url(#g)"/>${MOTIF[comic.art % MOTIF.length](a)}<rect width="200" height="300" fill="url(#s)"/>
${ls.map((l, i) => `<text x="14" y="${y0 + i * 24}" font-family="system-ui,Segoe UI,Roboto,sans-serif" font-weight="800" font-size="21" fill="#fff">${esc(l)}</text>`).join("")}
</svg>`;
  const uri = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  cache.set(comic.id, uri);
  return uri;
}
