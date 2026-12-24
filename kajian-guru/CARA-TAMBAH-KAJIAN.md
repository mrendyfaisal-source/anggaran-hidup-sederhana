# Cara Tambah Kajian Berikutnya

Tampilan tidak perlu diubah.

1. Render halaman PDF asli menjadi gambar urut.
2. Buat berkas data baru, misalnya `data/hadits-3.js`, berisi `window.KAJIAN_PAGES["hadits-3"]=[...gambar halaman urut...]`.
3. Tambahkan satu entri di `data/kajian.json` pada daftar `kajian`: `id`, `nomor`, `judul`, `halaman`, dan `berkasData`, dan bila ada `intisari` berisi `judul`, `pembuka`, `poin`, `amal`, serta `latin` berisi `judul`, `teks` (daftar paragraf transliterasi), dan `sumber` riwayat persis PDF. Urutan tampil: intisari, Latin beserta sumber, lalu halaman PDF asli.
4. Publish berkas data baru dan `data/kajian.json`, lalu verifikasi live.

Urutan daftar mengikuti urutan entri di `data/kajian.json`. Tanda selesai tersimpan lokal per `id` di iPhone.
