// Tema terang/gelap. Dimuat di <head> (bukan module) supaya tema terpasang sebelum halaman tergambar, tanpa kedip.
// Tanpa pilihan tersimpan, ikut tema sistem. Tombol #theme menyimpan pilihan di perangkat ini.
(function () {
  var KEY = "nk-theme", root = document.documentElement, mq = matchMedia("(prefers-color-scheme: dark)");
  function saved() { try { var t = localStorage.getItem(KEY); return t === "light" || t === "dark" ? t : null; } catch (e) { return null; } }
  function apply(t) {
    root.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#070B12" : "#F6FAFD");
    var b = document.getElementById("theme");
    if (b) { b.setAttribute("aria-pressed", t === "dark" ? "true" : "false"); }
  }
  apply(saved() || (mq.matches ? "dark" : "light"));
  mq.addEventListener("change", function (e) { if (!saved()) apply(e.matches ? "dark" : "light"); });
  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-theme"));
    var b = document.getElementById("theme");
    if (!b) return;
    b.addEventListener("click", function () {
      var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, t); } catch (e) { /* mode privat: pilihan berlaku sampai halaman ditutup */ }
      apply(t);
    });
  });
})();
