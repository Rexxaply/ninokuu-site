// Halaman "Buat password baru" dari tautan lupa password Supabase (#access_token=…&type=recovery).
// Token hanya disimpan di memori halaman, langsung dihapus dari alamat, dan dicabut setelah password disimpan.
// Server dipilih dari penerbit token (klaim "iss" di JWT); penerbit yang tidak ada di SERVERS selalu diarahkan ke entri pertama.
// Token tidak diverifikasi di sini, server tujuan yang menolaknya bila palsu. Menambah server = tambahkan juga di connect-src kedua halaman resetpassword.
import { $, cfg, takeParams, markError, hintIfNotOpened, openOnPc, ICON_OK } from "./common.js?v=becfc587";

const SERVERS = [
  { url: "https://ocersqyrztzegwzjvvoh.supabase.co", key: "sb_publishable_RsXtbJpTDEISJ-q6pKeXdg_oiYaVQa9" },
];
function pick(t) {
  try {
    const iss = JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).iss || "";
    return SERVERS.find((x) => iss.startsWith(x.url + "/")) || SERVERS[0];
  } catch { return SERVERS[0]; }
}

const q = takeParams();
const token = q.get("access_token");
const { url: SB, key: KEY } = token ? pick(token) : SERVERS[0];
const AGAIN = cfg.again; // tempat meminta tautan baru di aplikasi

function done(ok, title, msg) {
  $("f").hidden = true;
  if (ok) { $("badge").innerHTML = ICON_OK; $("badge").hidden = false; } else markError();
  $("ttl").textContent = title;
  $("msg").textContent = msg;
  $("open").hidden = false;
  if ($("web")) $("web").hidden = false;
  if (!ok && cfg.openErr) $("open").href = cfg.openErr;
  openOnPc($("open"), $("hint"), false);
}

const err = q.get("error_description") || q.get("error");
if (err || !token) {
  const expired = !token || /expired|invalid|otp/i.test((err || "") + " " + (q.get("error_code") || ""));
  done(false, expired ? "Tautan sudah tidak berlaku" : "Tautan bermasalah",
    expired ? `Tautan reset password ini sudah kedaluwarsa atau sudah pernah dipakai. Minta tautan baru dari aplikasi lewat ${AGAIN}`
      : "Terjadi masalah: " + String(err).replace(/\+/g, " "));
} else {
  $("f").hidden = false;
  $("pw").focus();
}

$("sh").addEventListener("change", (e) => { $("pw").type = $("pw2").type = e.target.checked ? "text" : "password"; });

$("f").addEventListener("submit", async (e) => {
  e.preventDefault();
  const pw = $("pw").value, pw2 = $("pw2").value, save = $("save");
  $("e").textContent = "";
  if (pw.length < 8) { $("e").textContent = "Password minimal 8 karakter."; return; }
  if (pw !== pw2) { $("e").textContent = "Kedua password tidak sama."; return; }
  save.disabled = true; save.textContent = "Menyimpan…";
  try {
    const r = await fetch(SB + "/auth/v1/user", {
      method: "PUT",
      headers: { apikey: KEY, Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    if (!r.ok) {
      let m = "";
      try { const j = await r.json(); m = j.msg || j.message || j.error_description || j.error || ""; } catch { /* bukan JSON */ }
      if (r.status === 401 || /expired|invalid/i.test(m)) { done(false, "Tautan sudah tidak berlaku", `Sesi reset password sudah berakhir. Minta tautan baru dari aplikasi lewat ${AGAIN}`); return; }
      if (/same|different from the old/i.test(m)) throw new Error("Password baru harus berbeda dari password lama.");
      if (/weak|least/i.test(m)) throw new Error("Password terlalu lemah. Pakai minimal 8 karakter, campur huruf dan angka.");
      throw new Error(m || "Gagal menyimpan (HTTP " + r.status + ").");
    }
    // token reset tidak dipakai lagi: cabut sesi di halaman ini (sesi di aplikasi tidak terpengaruh)
    fetch(SB + "/auth/v1/logout?scope=local", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + token } }).catch(() => {});
    done(true, "Password berhasil diganti", `Kembali ke ${cfg.app} lalu masuk dengan password barumu.`);
  } catch (x) {
    $("e").textContent = x.message || "Tidak ada koneksi internet. Coba lagi.";
    save.disabled = false; save.textContent = "Simpan password";
  }
});

hintIfNotOpened($("open"), $("hint"));
