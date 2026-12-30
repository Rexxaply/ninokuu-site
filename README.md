# ninokuu.id

Situs NinoNime dari Ninokuu (GitHub Pages, domain ninokuu.id). NinoNime: nonton anime dan baca manga (Mode Baca Ninokuu) dalam satu aplikasi Android.

- `index.html` beranda; `privasi/`, `syarat/` dokumen.
- Halaman tautan dari aplikasi: `ninonime/{resetpassword,verified,update,download}/` dan versi Ninokuu lama `resetpassword/`, `verified/`, `update/`. `404.html` juga melayani tautan profil `/ninonime/u/<kode>`.
- `c/index.html` halaman tautan chapter komik `/c/<kode atau token>` (dialihkan `404.html` ke `/c/#...`). Sumbernya `docs/ninokuu-id/` di repo NinoNime; tokennya hanya dibuka di aplikasi.
- Tampilan: `css/site.css` (satu file). Parallax: `js/site.js`. Logika halaman: `js/pages/*.js` (membaca `data-*` di `<body>`).
- Tombol unduh menuju rilis `apk-terbaru` di Rexxaply/Rexxaply-NinoNime-Android (Ninokuu lama: Rexxaply/NinoKuu-Manga).
- `ninonime/app/` versi web NinoNime lama, tidak memakai berkas situs ini.
