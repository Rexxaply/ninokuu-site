// Halaman komik buatan (SVG) untuk pembaca demo: panel, screentone, garis kecepatan, balon kata kosong, siluet tokoh.
const LAYOUTS = [
  [[8, 8, 284, 150], [8, 166, 136, 170], [152, 166, 140, 170], [8, 344, 284, 128]],
  [[8, 8, 170, 200], [186, 8, 106, 200], [8, 216, 284, 256]],
  [[8, 8, 284, 110], [8, 126, 284, 110], [8, 244, 140, 228], [156, 244, 136, 228]],
];

function figure(x, y, s, fill) {
  // kepala + bahu sederhana
  return `<circle cx="${x}" cy="${y}" r="${14 * s}" fill="${fill}"/><path d="M${x - 30 * s} ${y + 60 * s} q${30 * s} -${52 * s} ${60 * s} 0Z" fill="${fill}"/>`;
}
function bubble(x, y, w, h) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fff" stroke="#111" stroke-width="2"/><path d="M${x - 6} ${y + h - 2} l-8 14 16 -12Z" fill="#fff" stroke="#111" stroke-width="2" stroke-linejoin="round"/>`
    + `<rect x="${x - w * 0.55}" y="${y - 5}" width="${w * 1.1}" height="3" rx="1.5" fill="#bbb"/><rect x="${x - w * 0.4}" y="${y + 2}" width="${w * 0.8}" height="3" rx="1.5" fill="#bbb"/>`;
}

function panel([x, y, w, h], i, seed, tint) {
  const id = `p${seed}_${i}`;
  const kind = (seed + i) % 4;
  let body = "";
  if (kind === 0) body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#tone${seed})"/>${figure(x + w * 0.35, y + h * 0.45, h / 160, "#1b1b1b")}${bubble(x + w * 0.72, y + h * 0.28, Math.min(46, w * 0.22), 18)}`;
  if (kind === 1) body = `${[...Array(16)].map((_, k) => `<path d="M${x + w / 2} ${y + h / 2} L${x + w / 2 + Math.cos(k / 16 * 6.283) * w} ${y + h / 2 + Math.sin(k / 16 * 6.283) * h}" stroke="#111" stroke-width="1.4" opacity=".55"/>`).join("")}<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${Math.min(w, h) * 0.22}" fill="${tint}"/>`;
  if (kind === 2) body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${tint}" opacity=".22"/><path d="M${x} ${y + h * 0.7} Q${x + w * 0.5} ${y + h * 0.45} ${x + w} ${y + h * 0.75} V${y + h} H${x}Z" fill="#111" opacity=".75"/>${bubble(x + w * 0.3, y + h * 0.25, Math.min(40, w * 0.25), 16)}`;
  if (kind === 3) body = `${figure(x + w * 0.3, y + h * 0.5, h / 200, "#222")}${figure(x + w * 0.7, y + h * 0.5, h / 210, "#444")}${bubble(x + w * 0.5, y + h * 0.2, Math.min(44, w * 0.2), 16)}`;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fafafa"/>${body}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#111" stroke-width="3"/>`;
}

export function page(seed, tint) {
  const L = LAYOUTS[seed % LAYOUTS.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 480"><defs><pattern id="tone${seed}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#9a9a9a"/></pattern></defs>
<rect width="300" height="480" fill="#fff"/>${L.map((r, i) => panel(r, i, seed, tint)).join("")}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
