// Halaman "Email berhasil diverifikasi". Token dari Supabase tidak dipakai di sini, hanya dihapus dari alamat.
import { $, cfg, takeParams, markError, hintIfNotOpened, openOnPc } from "./common.js?v=becfc587";

const q = takeParams();
const err = q.get("error_description") || q.get("error");
if (err) {
  markError();
  const expired = /expired|invalid|otp/i.test(err + " " + (q.get("error_code") || ""));
  $("ttl").textContent = expired ? "Tautan sudah tidak berlaku" : "Verifikasi gagal";
  $("msg").textContent = expired
    ? `Tautan verifikasi ini sudah kedaluwarsa atau sudah pernah dipakai. Bila akunmu belum aktif, daftar ulang dari ${cfg.app} untuk menerima email baru.`
    : "Terjadi masalah saat memverifikasi email: " + err.replace(/\+/g, " ");
}
hintIfNotOpened($("open"), $("hint"));
openOnPc($("open"), $("hint"), !err);
