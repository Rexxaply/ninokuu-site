// Data contoh untuk demo. Semua judul fiktif, dibuat untuk situs ini.
export const COMICS = [
  { id: 1, t: "Langit Kedua", type: "Manhwa", ch: 118, ago: "5 mnt", art: 0, src: "#E0242B" },
  { id: 2, t: "Pedang Senja", type: "Manhua", ch: 402, ago: "12 mnt", art: 1, src: "#F2B33D" },
  { id: 3, t: "Akademi Bintang Jatuh", type: "Manga", ch: 76, ago: "40 mnt", art: 2, src: "#5DD39E" },
  { id: 4, t: "Kota Tanpa Malam", type: "Manhwa", ch: 59, ago: "1 jam", art: 3, src: "#6FD0FF" },
  { id: 5, t: "Dapur Kecil di Ujung Gang", type: "Manga", ch: 33, ago: "2 jam", art: 4, src: "#C49BFF" },
  { id: 6, t: "Raja Arena Terakhir", type: "Manhua", ch: 251, ago: "3 jam", art: 5, src: "#F2B33D" },
  { id: 7, t: "Bayangan di Balik Kabut", type: "Manhwa", ch: 87, ago: "4 jam", art: 6, src: "#E0242B" },
  { id: 8, t: "Kultivator Tingkat Nol", type: "Manhua", ch: 640, ago: "5 jam", art: 7, src: "#5DD39E" },
  { id: 9, t: "Detektif Kelas Tiga", type: "Manga", ch: 142, ago: "6 jam", art: 8, src: "#6FD0FF" },
  { id: 10, t: "Pelari Atap Kota", type: "Manhwa", ch: 24, ago: "8 jam", art: 9, src: "#C49BFF" },
  { id: 11, t: "Jalan Pulang Naga Merah", type: "Manhua", ch: 318, ago: "9 jam", art: 10, src: "#E0242B" },
  { id: 12, t: "Sekolah Penyihir Gagal", type: "Manga", ch: 55, ago: "11 jam", art: 11, src: "#F2B33D" },
];

export const byId = (id) => COMICS.find((c) => c.id === Number(id));
// koleksi awal di demo (beberapa sudah ada chapter baru)
export const LIBRARY = [
  { id: 1, fresh: true, bell: true }, { id: 4, fresh: true, bell: true }, { id: 7, fresh: false, bell: false },
  { id: 2, fresh: true, bell: false }, { id: 9, fresh: false, bell: true }, { id: 12, fresh: false, bell: false },
];
export const HISTORY = [
  { id: 4, ch: 58, page: "Hal. 31" }, { id: 1, ch: 117, page: "Selesai" }, { id: 3, ch: 75, page: "Hal. 12" }, { id: 8, ch: 639, page: "Hal. 5" },
];
